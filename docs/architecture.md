# FlowCraft AI — Technical Architecture

> This document describes only verified components. Claims are drawn directly from the source code.

---

## System Overview

FlowCraft AI is a full-stack TypeScript application. The frontend is a React SPA served by an Express backend. The backend also handles API requests, AI agent dispatch, workflow execution, session management, and Stripe billing. The database is PostgreSQL, managed via Drizzle ORM and hosted on Neon serverless.

---

## System Architecture Diagram

```mermaid
graph TD
    subgraph Client ["Browser (React SPA)"]
        UI[Pages & Components]
        RF[React Flow Canvas]
        TQ[TanStack Query]
    end

    subgraph Server ["Express Server (Node.js / TypeScript)"]
        API[REST API Routes]
        WS[WebSocket Server]
        Auth[Passport + OIDC Auth]
        WE[Workflow Engine]
        AS[AI Services Layer]
        KS[Karma Service]
        SS[Stripe Service]
    end

    subgraph DB ["PostgreSQL (Neon Serverless)"]
        Users[(users)]
        Workflows[(workflows)]
        Executions[(workflow_executions)]
        Templates[(workflow_templates)]
        Agents[(custom_agents)]
        Karma[(karma_points)]
        Badges[(badges / user_badges)]
        Sessions[(sessions)]
    end

    subgraph Providers ["External AI Providers"]
        OAI[OpenAI GPT-4o]
        ANT[Anthropic Claude Sonnet 4]
        GEM[Google Gemini 2.5]
    end

    UI -->|HTTP / fetch| API
    UI -->|WebSocket| WS
    RF -->|graph state| TQ
    TQ -->|cache + refetch| API

    API --> Auth
    API --> WE
    API --> KS
    API --> SS
    WE --> AS
    AS --> OAI
    AS --> ANT
    AS --> GEM

    API --> DB
    WE --> DB
    KS --> DB
    Auth --> Sessions
```

---

## Frontend

**Framework:** React 18, Vite, TypeScript  
**Routing:** Wouter — minimal, no React Router context overhead  
**State:** TanStack Query for all server state (caching, background refetch, mutations)  
**UI System:** Shadcn UI (Radix UI primitives) + Tailwind CSS  
**Animations:** Framer Motion; hardware-accelerated via `translateZ(0)` on root containers  
**Workflow Canvas:** React Flow (reactflow) — handles node/edge rendering, drag-drop, connection handles  
**Charts:** Recharts — used in the analytics dashboard  

**Key Pages:**

| Route | Component | Purpose |
|---|---|---|
| `/` | `Landing` | Marketing and entry point |
| `/dashboard` | `SimpleDashboard` | Stats, recent executions, quick actions |
| `/builder` | `WorkflowBuilder` | Drag-and-drop workflow canvas |
| `/workflows` | `Workflows` | Workflow list and management |
| `/templates` | `Templates` | Template library browser |
| `/custom-agents` | `CustomAgents` | Agent creation and management |
| `/analytics` | `FlippaAnalytics` | Platform-level metrics view |
| `/karma` | `Karma` | Karma points and badge tracker |
| `/demo` | `Demo` | Demo mode landing |
| `/pricing` | `Pricing` | Plan tier comparison |

---

## Backend / API Layer

**Framework:** Express 4, TypeScript, `tsx` (dev) / `esbuild` (prod bundle)  
**Transport:** REST API + WebSocket server (`ws`) running on the same HTTP server  
**Business logic modules:**
- `server/routes.ts` — all API route handlers (~1450 lines)
- `server/ai-services.ts` — AI provider dispatch
- `server/services/workflowEngine.ts` — DAG execution
- `server/services/karmaService.ts` — points and badge logic
- `server/database-storage.ts` — Drizzle data access layer

**Auth middleware (`isAuthenticated`):** Checks `req.session.user` (demo) or `req.isAuthenticated()` (Replit OIDC). In the current build, if neither is present the middleware auto-creates a Professional-tier demo session — see [Demo Limitations](#demo-limitations).

---

## Database

**Engine:** PostgreSQL  
**Host:** [Neon](https://neon.tech) serverless with WebSocket pooling (`@neondatabase/serverless`)  
**ORM:** Drizzle ORM — schema-first, SQL-like query builder  
**Validation:** Drizzle-Zod generates Zod schemas directly from table definitions; one source of truth for DB schema, API validation, and TypeScript types  
**Migrations:** `drizzle-kit push` (schema push, not file-based migrations)

### Schema

```
users
  id            text PK
  email         text
  plan          text (default: "free")
  apiCredits    integer
  karmaPoints   integer
  stripeCustomerId  text
  stripeSubscriptionId  text

workflows
  id            uuid PK
  userId        text FK→users
  name          text
  nodes         jsonb   -- React Flow node array
  edges         jsonb   -- React Flow edge array
  status        text
  createdAt     timestamp

workflow_executions
  id            uuid PK
  workflowId    uuid FK→workflows
  userId        text FK→users
  status        text (pending/running/completed/failed)
  input         jsonb
  output        jsonb
  executionTime integer (ms)
  creditsUsed   integer
  createdAt     timestamp

workflow_templates
  id            serial PK
  name          text
  nodes         jsonb
  edges         jsonb
  usageCount    integer

custom_agents
  id            uuid PK
  userId        text FK→users
  name          text
  model         text  (openai | anthropic | gemini)
  promptTemplate text  -- supports {input} placeholder
  config        jsonb
  isActive      boolean

karma_points
  id            serial PK
  userId        text FK→users
  points        integer
  reason        text

badges
  id            serial PK
  name          text
  requiredPoints integer
  category      text

user_badges
  id            serial PK
  userId        text FK→users
  badgeId       integer FK→badges

sessions
  sid           text PK  (connect-pg-simple)
```

---

## Authentication

**Primary path:** Replit OpenID Connect via `openid-client` + Passport.js  
**Session storage:** PostgreSQL via `connect-pg-simple`  
**Session config:** `httpOnly: true`, `sameSite: lax`, 24-hour maxAge  
**Demo path:** `POST /api/auth/demo-login/:tier` sets a session user directly without OAuth, supporting tiers: `free`, `starter`, `professional`, `enterprise`

> ⚠️ **Demo limitation:** The `isAuthenticated` middleware currently auto-provisions a Professional demo session for unauthenticated requests, making all API routes accessible without a real login. This is intentional for demo/portfolio purposes but would need to be hardened before a multi-tenant production deployment.

---

## Workflow Builder

Built on **React Flow** (`reactflow` v11). The canvas state — nodes, edges, viewport — lives in React component state and is serialised to JSON on save.

**Node types supported in the builder:**
- `start` / `end` — pipeline entry and exit points
- `ai_agent` / `aiAgent` — dispatches to a named or custom AI agent
- `ai-text-processor`, `ai-sentiment-analyzer`, `ai-summarizer`, `ai-content-generator` — specialised AI node types
- `text-filter` — string filtering
- `data-transformer` — reshapes data between nodes
- `condition` — branching logic

Nodes and edges are stored as `jsonb` columns in the `workflows` table, preserving the full React Flow graph definition.

---

## Workflow Persistence

Workflows are created, read, updated and deleted via:

```
GET    /api/workflows          list user's workflows
GET    /api/workflows/:id      fetch single workflow
POST   /api/workflows          create (awards karma)
PUT    /api/workflows/:id      update (nodes, edges, name)
DELETE /api/workflows/:id      delete
```

The `nodes` and `edges` columns store the raw React Flow graph as JSONB, allowing the builder to restore full canvas state from the database.

---

## Workflow Execution

### Execution Flow Diagram

```mermaid
sequenceDiagram
    participant C as Client
    participant API as Express API
    participant WE as WorkflowEngine
    participant DB as PostgreSQL
    participant AS as AI Services

    C->>API: POST /api/workflows/:id/execute
    API->>DB: fetch workflow (nodes, edges)
    API->>DB: fetch user (check apiCredits)
    API->>WE: executeWorkflow(workflowId, userId, input)
    WE->>WE: topological sort (getExecutionOrder)
    loop For each node in order
        WE->>AS: executeNode(nodeType, input, nodeResults)
        AS-->>WE: result
        WE->>WE: store result in nodeResults[nodeId]
    end
    WE->>DB: deduct credits from user
    WE->>DB: store WorkflowExecution record
    WE-->>API: execution result
    API-->>C: JSON response
```

**Topological sort:** `getExecutionOrder(nodes, edges, startNodeId)` — recursive post-order DFS with a `visited` Set. Output order uses `unshift` to produce correct linear dependency order.

**Data passing between nodes:** `getNodeInput(nodeId, edges, nodeResults, initialInput)` — if a node has one incoming edge, it receives the upstream node's result directly. If it has multiple incoming edges, results are combined into a keyed object `{ [sourceNodeId]: result }`. If no incoming edges, it receives the initial execution input.

**Credit enforcement:** Credits are checked against `user.apiCredits` inside `executeWorkflow` before any LLM call. Throws `"Insufficient API credits"` if the balance is too low. Credits are deducted after execution completes.

---

## Custom Agent System

### Agent Execution Flow

```mermaid
flowchart TD
    A[executeAIAgent call] --> B{Is agentId a UUID?}
    B -- No --> C[Built-in agent switch]
    B -- Yes --> D[storage.getCustomAgent]
    D --> E[inject input into promptTemplate]
    C --> F{Provider?}
    E --> F
    F -- openai --> G[OpenAI GPT-4o]
    F -- anthropic --> H[Anthropic Claude Sonnet 4]
    F -- gemini --> I[Google Gemini 2.5 Pro/Flash]
    G --> J[Return structured result]
    H --> J
    I --> J
```

**Built-in agents:**

| ID | Provider | Model |
|---|---|---|
| `decision-agent` | Anthropic (fallback OpenAI) | claude-sonnet-4-20250514 |
| `data-processor` | OpenAI | gpt-4o |
| `content-generator` | Anthropic (fallback OpenAI) | claude-sonnet-4-20250514 |
| `workflow-orchestrator` | OpenAI | gpt-4o |
| `smart-api-caller` | Anthropic (fallback OpenAI) | claude-sonnet-4-20250514 |
| `gemini-analyzer` | Google | gemini-2.5-pro |
| `gemini-creative` | Google | gemini-2.5-flash |

**Custom agents:** Stored per-user in `custom_agents`. The `promptTemplate` field supports an `{input}` placeholder that is substituted at runtime. Provider is selected from the stored `model` field (`openai`, `anthropic`, `gemini`).

---

## Templates

Eight workflow templates are defined as hardcoded configurations in `server/routes.ts`. Each template includes a name, description, category tag, and a pre-built `nodes`/`edges` graph structure.

```
GET  /api/templates          returns hardcoded template list
GET  /api/templates/popular  returns popular templates from DB
POST /api/templates/:id/use  clones template nodes/edges into a new user workflow
```

Using a template awards `TEMPLATE_USED` karma points (2 points).

---

## Subscription and Usage Limits

**Plan tiers:** `free`, `starter`, `professional`, `enterprise` — stored on the `users.plan` column.

**Credits:** `users.apiCredits` is decremented per workflow execution inside `WorkflowEngine.executeWorkflow`. The credit cost is calculated from the sum of all nodes' `creditsUsed` values returned by the AI layer.

**Stripe integration:** `POST /api/create-payment-intent` creates a Stripe `PaymentIntent`. A `get-or-create-subscription` pattern is implemented to prevent duplicate subscription charges. Stripe customer and subscription IDs are stored on the `users` table.

> **Note:** Stripe subscription gating (blocking API access based on plan tier) is not fully enforced at the middleware level in the current build. Credit deduction is enforced server-side.

---

## Analytics

**`/analytics` (FlippaAnalytics):** Displays high-level platform metrics. The figures shown (MRR, total users, execution counts) are **demo/showcase data** and are not sourced from live database queries.

**`/old-analytics` (Analytics):** Fetches real per-user execution stats from the API (`/api/user/stats`, `/api/executions`). Displays total executions, success rate, model usage distribution, and monthly trends via Recharts.

---

## Gamification

Karma points are awarded at the following events:

| Event | Points |
|---|---|
| `WORKFLOW_CREATED` | 10 |
| `WORKFLOW_EXECUTED` | 5 |
| `WORKFLOW_SHARED` | 15 |
| `EFFICIENT_DESIGN` | 20 |
| `CREATIVE_SOLUTION` | 25 |
| `EXECUTION_SUCCESS` | 3 |
| `TEMPLATE_USED` | 2 |
| `CUSTOM_AGENT_CREATED` | 30 |
| `FIRST_WORKFLOW` | 50 |

Badge eligibility is checked after each point-awarding event via `KarmaService.checkAndAwardBadges`. Badges require a minimum `requiredPoints` threshold stored in the `badges` table.

---

## External Integrations

| Integration | Status | Notes |
|---|---|---|
| **OpenAI** | ✅ Active | GPT-4o via Replit-managed passthrough or `OPENAI_API_KEY` |
| **Anthropic** | ✅ Active | Claude Sonnet 4 via `ANTHROPIC_API_KEY` |
| **Google Gemini** | ✅ Active | Gemini 2.5 Pro/Flash via `GEMINI_API_KEY` |
| **Stripe** | ✅ Partial | PaymentIntent and subscription creation; plan gating not fully enforced |
| **Neon** | ✅ Active | Serverless PostgreSQL host |

---

## Deployment

**Platform:** Replit  
**Dev server:** `npm run dev` — `tsx server/index.ts` with Vite HMR proxied through Express  
**Production build:**
1. `vite build` — compiles React SPA to `dist/public/`
2. `esbuild server/index.ts` — bundles Express server to `dist/index.js` (ESM)

**Port:** `process.env.PORT || 5000`, bound to `0.0.0.0`

**Live:** [https://ai-workflow-master.digitalprodigy.dev](https://ai-workflow-master.digitalprodigy.dev)

---

## Demo Limitations

These are known intentional limitations of the current build relevant to any production assessment:

1. **Auth bypass:** `isAuthenticated` middleware auto-creates a Professional demo session for unauthenticated requests. Real multi-tenant isolation would require strict session enforcement.
2. **Plan gating:** Stripe subscription status is not checked at the API route level. Only credits are enforced at the execution boundary.
3. **Analytics data:** The primary analytics view (`/analytics`) uses static showcase figures, not live database aggregations.
4. **Session cookie security:** `cookie.secure` is set to `false` in the current config; production deployment behind HTTPS would set this to `true`.
5. **Template definitions:** Templates are hardcoded in `routes.ts`, not stored in the `workflow_templates` table.
