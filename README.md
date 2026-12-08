# FlowCraft AI

**A full-stack AI workflow automation platform — visual DAG builder, multi-provider agent orchestration, server-side execution engine, and SaaS billing — built as a cohesive TypeScript codebase from the database schema to the React canvas.**

[Live demo](https://ai-workflow-master.digitalprodigy.dev) · [Architecture and limitations](docs/architecture.md) · [Workflow engine](server/services/workflowEngine.ts) · [AI dispatch](server/ai-services.ts) · [Screenshots](#screenshots) · [Local development](#local-development)

> **Scope of the demonstration:** The primary analytics view uses showcase figures, plan gating is incomplete, and the architecture notes describe an authentication bypass in the demo flow. Review [documented limitations](docs/architecture.md#demo-limitations) before considering deployment or entering real data. Provider access and billing depend on configuration.

---

## Overview

### What It Does

FlowCraft AI lets users design multi-step AI pipelines in a drag-and-drop canvas, then execute them server-side against real LLMs. Each pipeline is a directed acyclic graph: nodes are AI agents or data-transform steps, edges define data flow. The backend performs a topological sort, dispatches nodes in dependency order, passes outputs between nodes, and persists a full execution record.

### The Problem It Solves

Connecting multiple AI providers into a coherent automation requires orchestration logic, prompt management, provider abstraction, and execution state — none of which belongs in application business logic. FlowCraft provides that layer as a structured, visual platform.

### Who It Is For

- **Technical founders** evaluating AI automation architecture before building internal tooling
- **Agencies** that need to demonstrate or prototype AI-powered client workflows quickly
- **Hiring managers and engineers** assessing full-stack TypeScript, AI integration, and SaaS architecture patterns

### What the Codebase Demonstrates

A single cohesive TypeScript project spanning: React Flow canvas state management, server-side DAG execution with topological sort, a provider-agnostic AI dispatch layer (OpenAI, Anthropic, Google Gemini), Drizzle ORM with schema-driven Zod validation, Stripe payment intent and subscription scaffolding, session-based auth with Replit OIDC, a karma/badge gamification system, and a WebSocket layer for live execution updates.

> This is a portfolio and architecture demonstration project. See [docs/architecture.md](docs/architecture.md) for an honest account of what is fully implemented, what is partial, and what the known demo limitations are.

---

## Live Demo

**[https://ai-workflow-master.digitalprodigy.dev](https://ai-workflow-master.digitalprodigy.dev)**

Use the demo-tier login to explore the platform without creating an account.

---

## Key Features

- **Visual Workflow Builder** — Drag-and-drop canvas (React Flow) for composing multi-node AI pipelines with branching, conditions, and data transformers
- **Multi-Provider AI Orchestration** — Seven built-in agents across OpenAI GPT-4o, Anthropic Claude Sonnet 4, and Google Gemini 2.5 Pro/Flash; models are interchangeable per node
- **Custom Agent Studio** — Users define their own agents by selecting a provider, model, and prompt template; agents are stored per-user and reusable across workflows
- **Topological Workflow Execution Engine** — Server-side DAG execution with sequential node dispatch, inter-node result passing, credit deduction, and full execution history
- **Tiered Subscription Model** — Free, Starter, Pro, and Enterprise tiers managed via Stripe subscriptions and payment intents
- **Credits System** — Per-execution credit deduction tracked at the user level; enforced server-side before dispatch
- **Gamification Layer** — Karma points awarded for workflow creation and execution; badge eligibility system with unlock tracking
- **Analytics Dashboard** — Execution metrics, model usage breakdown, success/failure rates, and timeline charts (Recharts)
- **Template Library** — Pre-built, industry-specific workflow templates (HR, Finance, Marketing) for instant deployment
- **Persistent Execution Logs** — Full audit trail of inputs, outputs, status, tokens used, and execution time per run
- **Real-time WebSocket layer** — Live execution status updates pushed to the client during long-running workflows
- **Demo Mode** — Session-based auto-login with tier simulation for prospect evaluation without full auth

---

## Technical Architecture

### Frontend

React 18 SPA built with Vite. Routing via Wouter (lightweight, no context overhead). UI component system built on Shadcn UI (Radix UI primitives) with Tailwind CSS. Animations and page transitions via Framer Motion with hardware-accelerated transforms. Workflow canvas rendered with React Flow. Charts rendered with Recharts. Server state managed with TanStack Query (caching, background refetch, optimistic updates).

### Backend

Node.js with Express, written entirely in TypeScript and executed via `tsx` in development. REST API handles all data operations; a WebSocket server (`ws`) pushes live execution updates. Business logic is organized into service modules (`workflowEngine`, `karmaService`, `openai`). The server both serves the compiled frontend assets in production and proxies Vite HMR in development.

### Database

PostgreSQL hosted on [Neon](https://neon.tech) (serverless, connection pooling built-in). Schema and query layer managed with Drizzle ORM. Drizzle-Zod generates Zod validators directly from table definitions, keeping the schema as the single source of truth for both DB constraints and runtime validation.

**Tables:** `users`, `workflows`, `workflow_executions`, `workflow_templates`, `custom_agents`, `karma_points`, `badges`, `user_badges`, `sessions`

### Authentication

Primary auth via Replit OpenID Connect (`openid-client` + Passport.js). Sessions persisted to PostgreSQL via `connect-pg-simple`. A demo-mode path provides session-based tier simulation (Free → Enterprise) for unauthenticated evaluation flows.

### AI / Automation Systems

Three AI provider SDKs are integrated and abstracted behind a unified `executeAIAgent` interface in `server/ai-services.ts`:

| Agent | Provider | Model |
|---|---|---|
| Decision Agent | Anthropic | claude-sonnet-4-20250514 |
| Content Generator | Anthropic | claude-sonnet-4-20250514 |
| Data Processor | OpenAI | gpt-4o |
| Workflow Orchestrator | OpenAI | gpt-4o |
| Smart API Caller | OpenAI | gpt-4o |
| Gemini Analyzer | Google | gemini-2.5-pro |
| Gemini Creative | Google | gemini-2.5-flash |

Custom user-defined agents resolve to one of the above providers at runtime based on the stored `model` field.

### External Integrations

- **Stripe** — Subscription lifecycle (`create-subscription`, `get-or-create-subscription`) and one-off payment intents
- **Neon** — Serverless PostgreSQL with the `@neondatabase/serverless` WebSocket driver

### Deployment

Deployed on Replit with a managed Node.js runtime. Production build: Vite compiles the frontend; `esbuild` bundles the server as an ESM module. The same codebase runs in both environments via `NODE_ENV` branching.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TypeScript |
| Styling | Tailwind CSS, Shadcn UI, Radix UI |
| Animations | Framer Motion |
| Workflow Canvas | React Flow |
| Charts | Recharts |
| Routing | Wouter |
| Server State | TanStack Query |
| Backend | Node.js, Express, TypeScript |
| Real-time | WebSockets (`ws`) |
| ORM | Drizzle ORM + Drizzle-Zod |
| Database | PostgreSQL (Neon serverless) |
| Authentication | Replit OIDC, Passport.js |
| Session Store | connect-pg-simple |
| AI Providers | OpenAI, Anthropic, Google Gemini |
| Payments | Stripe |
| Runtime | Node.js 20, tsx (dev), esbuild (prod) |

---

## How It Works

1. **Authenticate** — Sign in via Replit OAuth or use a demo-tier session for immediate access.
2. **Build a Workflow** — Open the visual builder, drag AI agent nodes onto the canvas, connect them with directed edges to define data flow.
3. **Configure Nodes** — Set the agent type, input parameters, and prompt context for each node.
4. **Execute** — Trigger execution from the builder or API. The server performs a topological sort, dispatches nodes sequentially, and passes each node's output as input to the next.
5. **Monitor** — Track live status via WebSocket updates. View the full execution log (inputs, outputs, tokens, duration) in the Executions dashboard.
6. **Analyse** — The Analytics page aggregates execution history into model-usage charts, success rates, and credit consumption over time.
7. **Earn & Unlock** — Creating workflows and running executions accumulates karma points; milestones unlock badges surfaced in the Karma dashboard.

---

## Screenshots

**Landing page** — marketing entry point with demo and pricing routes

![Landing page](docs/screenshots/landing.png)

**Workflow Builder** — drag-and-drop canvas; agent nodes from the left panel connect into a DAG; settings and run controls on the right

![Workflow Builder](docs/screenshots/workflow-builder.png)

**Template Library** — eight pre-built workflow templates across Customer Service, Marketing Automation, Sales Acceleration, Business Intelligence, and Productivity categories

![Templates](docs/screenshots/templates.png)

**Custom Agent Studio** — per-user agents with provider badge (OpenAI / Anthropic / Gemini), prompt template, usage tracking, and test runner

![Custom Agents](docs/screenshots/custom-agents.png)

**Pricing and Plan Management** — four-tier comparison (Free / Starter / Professional / Enterprise) with live usage meters showing workflows, agents, and executions consumed

![Pricing](docs/screenshots/pricing.png)

**Karma and Badges** — gamification layer showing total karma points, badge unlock progress, and earned badge details (Legendary / Epic / Rare / Common tiers)

![Karma](docs/screenshots/karma.png)

---

## Local Development

### Prerequisites

- Node.js 20+
- A PostgreSQL database (Neon free tier works)
- API keys for the AI providers you want to use

### Install

```bash
git clone https://github.com/ProdigyProjectStudios/flowcraft-ai.git
cd flowcraft-ai
npm install
```

### Configure environment

```bash
cp .env.example .env
# Fill in the values in .env
```

### Push database schema

```bash
npm run db:push
```

### Start development server

```bash
npm run dev
```

The app runs on `http://localhost:5000`. The Vite dev server and Express backend are served from the same port.

### Production build

```bash
npm run build
npm run start
```

---

## Environment Variables

Copy `.env.example` to `.env` and supply the values. **Never commit `.env` to version control.**

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `SESSION_SECRET` | ✅ | Secret used to sign session cookies |
| `OPENAI_API_KEY` | ⚠️ | OpenAI API key (or use Replit-managed integration) |
| `ANTHROPIC_API_KEY` | ⚠️ | Anthropic API key |
| `GEMINI_API_KEY` | ⚠️ | Google Gemini API key |
| `GOOGLE_API_KEY` | ⚠️ | Alternative Google API key |
| `STRIPE_SECRET_KEY` | ⚠️ | Stripe secret key (required for billing) |
| `STRIPE_PRICE_ID` | ⚠️ | Stripe price ID for the default subscription plan |
| `REPL_ID` | Replit only | Set automatically on Replit |
| `REPLIT_DOMAINS` | Replit only | Set automatically on Replit |
| `ISSUER_URL` | Replit only | OIDC issuer; set automatically on Replit |
| `PORT` | Optional | Server port (defaults to 5000) |
| `NODE_ENV` | Optional | `development` or `production` |

> ⚠️ = required for the relevant feature to function; the app boots without them but those features will be unavailable.

---

## Project Structure

```
├── client/                  # React frontend
│   └── src/
│       ├── pages/           # Route-level views
│       ├── components/      # Shared UI components
│       │   ├── workflow/    # Canvas, palette, node types
│       │   └── layout/      # Navigation, shell
│       ├── hooks/           # Custom React hooks
│       └── lib/             # Query client, utilities
├── server/                  # Express backend
│   ├── index.ts             # Server entry point
│   ├── routes.ts            # All API route handlers
│   ├── ai-services.ts       # Multi-provider AI orchestration
│   ├── database-storage.ts  # Drizzle data access layer
│   ├── storage.ts           # Storage interface export
│   ├── replitAuth.ts        # OIDC authentication setup
│   └── services/
│       ├── workflowEngine.ts # DAG execution engine
│       ├── karmaService.ts   # Gamification logic
│       └── openai.ts         # OpenAI service helper
├── shared/
│   └── schema.ts            # Drizzle schema + Zod types (shared source of truth)
├── .env.example             # Environment variable template
├── drizzle.config.ts        # Drizzle Kit configuration
└── vite.config.ts           # Vite build configuration
```

---

## Technical Highlights

**Topological DAG execution** — `WorkflowEngine.getExecutionOrder` performs a recursive post-order DFS over the React Flow graph. Nodes execute in dependency order; each node's output is stored in a `nodeResults` map and injected as input to downstream nodes via `getNodeInput`. Multiple incoming edges are merged into a keyed `{ [sourceNodeId]: result }` object before dispatch.

**Provider-agnostic AI dispatch** — `executeAIAgent` in `server/ai-services.ts` routes by agent ID: built-in agents use a switch on a fixed ID set; custom agents (UUID format) are fetched from the database and their `model` field determines which SDK is called. The caller never references a provider directly. Adding a provider means adding one branch.

**Schema-first validation with Drizzle-Zod** — Table definitions in `shared/schema.ts` are the single source of truth. Drizzle-Zod generates Zod schemas from them at build time, giving identical validation constraints at the DB layer, API input layer, and TypeScript type layer with no duplication.

**Custom agent prompt templates** — User-defined agents store a `promptTemplate` string with an `{input}` placeholder. At execution time the engine substitutes the node's resolved input and dispatches to the selected provider. This lets non-engineers build specialised agents without code.

**React Flow canvas persistence** — The full `nodes` and `edges` arrays from the React Flow instance are serialised to `jsonb` columns on save and deserialised on load. The builder restores exact canvas state — node positions, types, configurations — from the database without a separate graph format.

**Credit enforcement at the execution boundary** — `executeWorkflow` reads `user.apiCredits` from the database before dispatching any LLM call. If credits are insufficient it throws before touching any provider API. Credits are deducted post-execution from the sum of per-node `creditsUsed` values.

**Karma event system** — Nine typed karma events (e.g. `WORKFLOW_CREATED` = 10pts, `CUSTOM_AGENT_CREATED` = 30pts, `FIRST_WORKFLOW` = 50pts) are emitted by route handlers and the workflow engine. `KarmaService.checkAndAwardBadges` runs after each event and queries badge eligibility against the user's cumulative point total.

**Interface-backed storage** — `DatabaseStorage` and `MemoryStorage` share an `IStorage` interface. The active implementation is selected by a single import in `server/storage.ts`. This separation makes the data layer independently testable without a live database.

**Idempotent Stripe subscription creation** — The subscription endpoint uses a get-or-create pattern: it checks for an existing `stripeSubscriptionId` on the user record before calling `stripe.subscriptions.create`, preventing duplicate charges on retries or double-submits.

**Hardware-accelerated layout** — `transform: translateZ(0)` is set on root layout containers to promote them to separate compositor layers, keeping Framer Motion page transitions and canvas drag operations off the main layout thread.

---

## Author

**Aaron Archer**  
AI-Native Full-Stack & Systems Engineer  
Portfolio: [https://digitalprodigy.dev](https://digitalprodigy.dev)

---

## Licence

Proprietary source code. Publicly available for portfolio evaluation and technical review only. Copying, redistribution, commercial use, and derivative works are prohibited without written permission. See [LICENSE](LICENSE).
