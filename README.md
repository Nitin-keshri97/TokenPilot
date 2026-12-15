# TokenPilot
A development-stage LLM cost optimizer for engineers managing paid API workloads. Day 1 implements a responsive landing page and manual workload draft builder; no pricing estimates are produced yet.

## Run locally
Use Node.js 22 LTS. Run `npm install`, then `npm run dev`. Open http://localhost:3000. Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` before committing. No environment variables are required for this checkpoint.

## Decisions (initial)
- Next.js and TypeScript: shared types and future server endpoints in one application.
- Plain CSS: keep the initial UI lightweight.
- Local storage: anonymous draft persistence without a backend.
- Free-text model ID temporarily: avoid publishing unverified model prices.
- Separate validation from UI: prepare for deterministic analysis.

Screenshots, demo, deployment URL and deployment instructions are pending.
