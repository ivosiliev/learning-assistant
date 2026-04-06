# Workspace

## Overview

pnpm workspace monorepo using TypeScript. ELAI (Easy Learning AI) — AI learning assistant web app for students in grades 1-12.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Auth**: Replit Auth (OpenID Connect with PKCE)
- **AI**: OpenAI via Replit AI Integrations (gpt-5.2)
- **Frontend**: React + Vite + shadcn/ui + Tailwind

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── learning-assistant/ # React + Vite frontend
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   ├── db/                 # Drizzle ORM schema + DB connection
│   ├── replit-auth-web/    # Browser auth hooks (useAuth)
│   ├── integrations-openai-ai-server/  # OpenAI server-side client
│   └── integrations-openai-ai-react/   # OpenAI React hooks
├── scripts/
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Features

### User Auth
- Replit Auth (OIDC with PKCE), session stored in PostgreSQL
- `GET /api/auth/user` — current user
- `GET /api/login` — OIDC redirect
- `GET /api/callback` — OIDC callback
- `GET /api/logout` — logout

### User Profile
- Grade (1-12), avatar color
- `GET /api/profile`, `PUT /api/profile`

### AI Chat
- Subject-aware chats with 10 subjects: Math, English, Bulgarian, Physics, Chemistry, Biology, History, Geography, Computer Science, General
- Each subject has a dedicated expert system prompt with verified domain knowledge, key formulas/facts, and common pitfalls
- Grade-aware system prompts adapted for grades 1-12
- Strong accuracy rules: self-checking, zero fabrication, concept distinction
- Image upload (homework analysis) via base64
- SSE streaming responses
- Chat messages show AI avatar with sparkle icon
- `GET/POST /api/openai/conversations`
- `GET/DELETE /api/openai/conversations/:id`
- `POST /api/openai/conversations/:id/messages` (SSE)
- `POST /api/openai/conversations/:id/image-messages` (SSE)

### Test Mode
- Generate tests from topic text or image upload
- Multiple choice + short answer questions (configurable: 4/6/10/20/30)
- 10 subject options with subject-specific accuracy rules
- Difficulty selector: Easy, Medium, Hard, Exam
- NEA (НВО) exam preparation for grades 4, 7, 10, 12 (Bulgarian national assessments)
- Grade 12 ДЗИ (Matura) exam preparation
- Submit answers and get score + feedback

- `GET/POST /api/tests`
- `GET /api/tests/:id`
- `POST /api/tests/:id/submit`

### Customization
- 9 color themes: Violet, Blue, Emerald, Rose, Orange, Teal, Indigo, Amber, Crimson
- Font size selector: Small, Default, Large (stored in localStorage)
- Dark/Light mode toggle
- Multilingual UI: English, Bulgarian, Spanish

### Subscription System (Stripe Payments)
- **Free**: 10 messages/day, 5 tests/week, no Study Books
- **Plus** (€1.99/mo): 30 messages/day, 10 tests/week, Study Books access
- **Ultra** (€4.99/mo): Unlimited messages, unlimited tests, Study Books access
- Real Stripe Checkout for upgrades, Stripe Customer Portal for subscription management
- Stripe webhook syncs subscription data via `stripe-replit-sync`
- Webhook route registered BEFORE `express.json()` in `app.ts` (critical for raw body)
- Stripe schema migrations run via `stripe-migrate` script in dev command
- API routes: `GET /api/stripe/products`, `POST /api/stripe/create-checkout`, `POST /api/stripe/create-portal`, `POST /api/stripe/sync-subscription`, `POST /api/stripe/webhook`

## Database Tables
- `users` — Replit Auth users
- `sessions` — Session storage
- `profiles` — Grade + avatar color + plan + Stripe IDs per user
- `conversations` — Chat sessions with subject/grade
- `messages` — Chat messages
- `test_sessions` — Test sessions with scores
- `test_questions` — Questions with answers and feedback
- `stripe.*` — Stripe-synced tables (products, prices, customers, subscriptions, etc.)

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build`
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly`

## Packages

### `artifacts/api-server` (`@workspace/api-server`)
Express 5 API server. Dev: `pnpm --filter @workspace/api-server run dev`

### `artifacts/learning-assistant` (`@workspace/learning-assistant`)
React + Vite frontend. Dev: `pnpm --filter @workspace/learning-assistant run dev`

### `lib/db` (`@workspace/db`)
- `pnpm --filter @workspace/db run push` — push schema changes

### `lib/api-spec` (`@workspace/api-spec`)
- `pnpm --filter @workspace/api-spec run codegen` — regenerate hooks + schemas
