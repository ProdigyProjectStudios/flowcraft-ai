import * as client from "openid-client";
import { Strategy, type VerifyFunction } from "openid-client/passport";

import passport from "passport";
import session from "express-session";
import type { Express, RequestHandler } from "express";
import memoize from "memoizee";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";

if (!process.env.REPLIT_DOMAINS) {
  throw new Error("Environment variable REPLIT_DOMAINS not provided");
}

const getOidcConfig = memoize(
  async () => {
    return await client.discovery(
      new URL(process.env.ISSUER_URL ?? "https://replit.com/oidc"),
      process.env.REPL_ID!
    );
  },
  { maxAge: 3600 * 1000 }
);

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  return session({
    secret: process.env.SESSION_SECRET!,
    store: sessionStore,
    resave: false,
    saveUninitialized: true, // Allow OAuth state to be saved  
    cookie: {
      httpOnly: true,
      secure: false, // Allow cookies over HTTP in development
      maxAge: sessionTtl,
      sameSite: 'lax', // Allow same-site requests
    },
    rolling: true, // Extend session on activity
  });
}

function updateUserSession(
  user: any,
  tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers
) {
  user.claims = tokens.claims();
  user.access_token = tokens.access_token;
  user.refresh_token = tokens.refresh_token;
  user.expires_at = user.claims?.exp;
}

async function upsertUser(
  claims: any,
) {
  await storage.upsertUser({
    id: claims["sub"],
    email: claims["email"],
    firstName: claims["first_name"],
    lastName: claims["last_name"],
    profileImageUrl: claims["profile_image_url"],
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());
  app.use(passport.initialize());
  app.use(passport.session());

  const config = await getOidcConfig();

  const verify: VerifyFunction = async (
    tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
    verified: passport.AuthenticateCallback
  ) => {
    try {
      const claims = tokens.claims();
      console.log('Verifying user with claims:', claims?.sub, claims?.email);
      
      const user = {};
      updateUserSession(user, tokens);
      await upsertUser(claims);
      
      console.log('User verification successful');
      verified(null, user);
    } catch (error) {
      console.error('Error in verification callback:', error);
      verified(error);
    }
  };

  const domains = process.env.REPLIT_DOMAINS!.split(",");
  
  // Add localhost for development
  if (process.env.NODE_ENV === "development") {
    domains.push("localhost:5000");
  }

  for (const domain of domains) {
    const protocol = domain.includes("localhost") ? "http" : "https";
    const strategy = new Strategy(
      {
        name: `replitauth:${domain}`,
        config,
        scope: "openid email profile offline_access",
        callbackURL: `${protocol}://${domain}/api/callback`,
      },
      verify,
    );
    passport.use(strategy);
  }

  passport.serializeUser((user: Express.User, cb) => cb(null, user));
  passport.deserializeUser((user: Express.User, cb) => cb(null, user));

  app.get("/api/login", (req, res, next) => {
    console.log('Session before login:', req.session);
    // Use the actual domain from REPLIT_DOMAINS, fallback to request hostname
    const replatDomains = process.env.REPLIT_DOMAINS!.split(",");
    const hostname = replatDomains[0] || req.hostname;
    console.log(`Login attempt with hostname: ${hostname}`);
    
    // Force session save before redirecting
    req.session.save((err) => {
      if (err) console.error('Session save error:', err);
      passport.authenticate(`replitauth:${hostname}`, {
        prompt: "login consent",
        scope: ["openid", "email", "profile", "offline_access"],
      })(req, res, next);
    });
  });

  app.get("/api/callback", (req, res, next) => {
    console.log('Session on callback:', req.session);
    // Use the actual domain from REPLIT_DOMAINS, fallback to request hostname
    const replatDomains = process.env.REPLIT_DOMAINS!.split(",");
    const hostname = replatDomains[0] || req.hostname;
    console.log(`Callback attempt with hostname: ${hostname}, query:`, req.query);
    
    passport.authenticate(`replitauth:${hostname}`, (err: any, user: any, info: any) => {
      if (err) {
        console.error('Passport authentication error:', err);
        return res.redirect('/api/login');
      }
      
      if (!user) {
        console.error('No user returned from passport:', info);
        return res.redirect('/api/login');
      }
      
      req.logIn(user, (loginErr) => {
        if (loginErr) {
          console.error('Login error:', loginErr);
          return res.redirect('/api/login');
        }
        
        console.log('User successfully authenticated and logged in:', user.claims?.sub);
        console.log('Session after login:', req.session);
        
        // Force session save to ensure user is persisted
        req.session.save((saveErr) => {
          if (saveErr) console.error('Session save error after login:', saveErr);
          return res.redirect('/');
        });
      });
    })(req, res, next);
  });

  app.get("/api/logout", (req, res) => {
    req.logout(() => {
      res.redirect(
        client.buildEndSessionUrl(config, {
          client_id: process.env.REPL_ID!,
          post_logout_redirect_uri: `${req.protocol}://${req.hostname}`,
        }).href
      );
    });
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const user = req.user as any;

  if (!req.isAuthenticated() || !user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now <= user.expires_at) {
    return next();
  }

  const refreshToken = user.refresh_token;
  if (!refreshToken) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    const config = await getOidcConfig();
    const tokenResponse = await client.refreshTokenGrant(config, refreshToken);
    updateUserSession(user, tokenResponse);
    return next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
};