# Production deployment

Import the GitHub repository into Vercel as a Next.js project. Use Node.js 22 and the default build command. Configure server-only environment variables from `.env.example`; never commit `.env.local`. Enable intake only with valid Groq and Upstash credentials. Keep EMAIL_ENABLED=false until a verified Resend sender domain is configured; onboarding@resend.dev is for testing with the account owner. Set PUBLIC_APP_URL to the final HTTPS origin and redeploy.

## Acceptance checks

- Run npm test, npm run lint, npm run typecheck and npm run build locally.
- On the deployed URL, calculate a workload, reload the draft, test AI intake and quota, create a report and open it in incognito. Check the image endpoint returns a real 1200 x 630 PNG and metadata references the public origin.
- Confirm report and image contain no lead contact details. Check invalid report IDs return 404.
- Verify lead storage, duplicate prevention and email delivery using a verified sender.
- Run Lighthouse mobile against the deployed URL and record actual scores. Targets: performance 85, accessibility 90, best practices 90.

Pricing and model suitability remain provisional until independently verified. Production quota/IP behavior and email delivery are not certified by local tests.
