# Day 4 — lead capture foundation

POST /api/leads validates a bounded 4 KiB JSON body. Redis atomically limits submissions to 10 per bucket per UTC day and deduplicates normalized email for 90 days. Local/nontrusted IP requests share a bucket; production Vercel IP behavior needs verification. Duplicate submissions return the same success response to avoid exposing membership. Redis stores contact details privately for 90 days; no public report or email delivery is implemented in this phase. Do not use real customer data until retention and privacy controls are reviewed. Existing AI quota namespace is unchanged. Tests mock Redis; live verification is required.

### Email integration
Optional Resend REST delivery after a new lead is stored. Set EMAIL_ENABLED, RESEND_API_KEY and EMAIL_FROM server-side. The test sender only supports the account owner's address; verify a sending domain for public use. The fixed text template uses validated client calculator totals (not independently recomputed). Existing leads do not trigger another email. Failed sends preserve the lead and are not automatically retried; provider acceptance is not proof of inbox delivery. No additional LLM calls. Live delivery and production abuse controls require verification.

## Day 4D/E
Public report snapshots are server-calculated, allowlisted, stored for 90 days with random 128-bit IDs. Creation limits: 20 per client and 1000 global per UTC day. Public reads are not authenticated; links are bearer-public. Set PUBLIC_APP_URL to deployed HTTPS origin. Dynamic PNG and OG/X metadata require live deployment verification.
