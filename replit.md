# Workspace

## Overview

pnpm workspace monorepo using TypeScript. ELAI (Easy Learning AI) — AI learning assistant web app for Bulgarian students in grades 1-12.

## Modules

### НВО БЕЛ (`/nvo-bel`)
Authentic 2024-2025 format national exam simulator for Bulgarian Language & Literature (7th grade). 26 tasks, 100 points, 2 parts.

### Escape Room (`/escape-room`)
AI-generated math escape room game for grades 1-7. Player enters a themed virtual room and solves 5-10 math problems to escape.
- Setup screen: grade selector (1-7), subject locked to Math (others show "Coming soon")
- Intro screen: AI-generated adventure story (fairy tale style for gr.1-2, adventure for gr.3-4, mystery for gr.5-7)
- Playing screen: one question at a time, 3 lives (❤️), progress bar, instant feedback + explanation on wrong answer
- Results screen: escaped (≥50%) or failed, score%, correct/wrong counts
- Fallback questions for all 7 grades (no DB) — stateless API
- Backend: `POST /api/escape-room` (accepts `{ grade: number }`, returns `{ scenarioTitle, story, questions[] }`)

### Тест за самоподготовка (`/custom-test`)
AI-generated self-study tests for grades 1-7. Supports all МОН subjects (БЕЛ, Математика, История, География, Природни науки, etc.). Features:
- Setup wizard: grade, subject, topic, question count (5/10/15/20), difficulty (easy/medium/hard), question type (MC/TF/short/mixed), mode (practice/self-check/control)
- Practice mode: instant feedback + explanation after each question
- Self-check mode: results only at the end
- Control mode: no going back, no hints until submission
- Results screen: score %, grade (2-6), weak skills, per-question breakdown
- Suggested topics per grade/subject based on МОН curriculum
- Backend: `POST /api/custom-test`, `GET /api/custom-test/:id`, `POST /api/custom-test/:id/submit`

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

## НВО БЕЛ Exam Module (Authentic Format)

Fully authentic НВО БЕЛ (National External Assessment Bulgarian Language & Literature, 7th grade) exam module under "Практически тестове".

### Official Structure (2024–2025)
**Part 1 (75 min, ~54 pts): Tasks 1–23**
- Tasks 1–12: Multiple choice based on an informational text + data source (table/survey) — 2 pts each
- Tasks 13–16: Short free answer based on text/grammar (transform, identify elements) — 1 pt each
- Task 17: **Error correction** — a short text with **exactly 14 deliberate errors** (spelling/punctuation/article) that students must rewrite correctly — **14 pts** (1 per fixed error)
- Tasks 18–23: Literature multiple choice questions from the required reading list — 2 pts each

**Part 2 (90 min, 46 pts): Tasks 24–25**
- Task 24: Extended free answer about a quote from a studied work — 6 pts
- Task 25: Detailed retelling (преразказ) of an unseen original literary text — 40 pts

### Score: 0–100 (normalized from raw points), graded 2–6
### Backend: `artifacts/api-server/src/routes/nvo-bel.ts`
- `generateTextTasks()` → Tasks 1–17 (reading text + grammar + error correction)
- `generateLiteratureTasks()` → Tasks 18–23 (literature MC)
- `generatePart2()` → Tasks 24–25 (extended answer + преразказ)
- `gradeErrorCorrection()` → AI grading for task 17 (counts correctly fixed errors)
- Score normalized: `Math.round((totalPoints / totalMaxPoints) * 100)`

### Frontend: `artifacts/learning-assistant/src/pages/nvo-bel.tsx`
- `ErrorCorrectionTaskContent` component: shows error text in red box, large textarea for correction
- `CreativeTaskContent` component: shows unseen literary text + дидактическа задача
- `QuestionCard` supports: `multiple_choice`, `short_answer`, `error_correction`, `extended_answer`, `creative_writing`

## Database Tables
- `users` — Replit Auth users
- `sessions` — Session storage
- `profiles` — Grade + avatar color + plan + Stripe IDs per user
- `conversations` — Chat sessions with subject/grade
- `messages` — Chat messages
- `test_sessions` — Test sessions with scores (examType column: `nvo_bel`)
- `test_questions` — Questions with answers and feedback (taskNumber, pointsMax, pointsEarned columns)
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
