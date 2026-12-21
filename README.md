# TokenPilot
TokenPilot helps developers and engineering leads estimate LLM API costs and explore savings without changing their production workloads. It combines optional AI intake with a deterministic calculator, editable workloads, shareable reports and lead capture for fictional Meterline.

**Live:** https://token-pilot-livid.vercel.app

## Screenshots
![Homepage](docs/screenshots/homepage.png)
![Savings](docs/screenshots/savings.png)
![Social card](docs/screenshots/social-card.png)
![Mobile audit](docs/screenshots/lighthouse-mobile.png)

Demo video: not recorded yet; the live application is available above.

## Quick start
Node.js 22 LTS; `npm ci`, copy `.env.example` to `.env.local`, then `npm run dev`. Open localhost:3000. Run `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`. Import the repository into Vercel as Next.js and configure the same server environment variables before deployment.

```dotenv
INTAKE_ENABLED=false
INTAKE_API_KEY=
INTAKE_MODEL=openai/gpt-oss-120b
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
EMAIL_ENABLED=false
RESEND_API_KEY=
EMAIL_FROM=TokenPilot <onboarding@resend.dev>

# Optional canonical public origin for social cards
PUBLIC_APP_URL=

```
Never commit credentials. Manual calculation needs no credentials; Redis enables reports and leads, Groq enables intake, Resend enables email.

## Decisions
1. Deterministic arithmetic rather than LLM-generated prices: reproducibility over conversational flexibility.
2. Editable AI extraction rather than automatic acceptance: review inferred assumptions.
3. Local draft persistence rather than accounts: less friction, no cross-device sync.
4. Redis atomic quotas rather than process counters: shared serverless limits at the cost of a dependency.
5. Separate batch and cache traffic: conservative savings rather than double counting.

## Evidence and limitations
63 tests, lint, typecheck and build passed on December 19. December 21 mobile Lighthouse lab audit scored 100 in performance, accessibility, best practices and SEO. Production email was delivered to the registered Resend test recipient; arbitrary recipients require a verified sender domain. Catalog prices and quality placements are provisional, not independently verified current quotes. DeepSeek and hosted open-weight coverage lacks a third distinct model. Customer interviews and demo video remain outstanding. See the accompanying documentation for assumptions.
