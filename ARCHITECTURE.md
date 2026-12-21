# Architecture
```mermaid
flowchart TD
 A[Browser and local draft] --> B[Manual workload review]
 A --> C[Next.js intake API]
 C --> D[Redis atomic quota]
 D --> E[Groq JSON extraction]
 E --> F[Schema validation]
 F --> B
 B --> G[Deterministic optimizer]
 G --> H[Savings dashboard]
 H --> I[Report API: recompute and sanitize]
 I --> J[Redis report storage]
 J --> K[Public report and PNG]
 H --> L[Lead API]
 L --> M[Redis lead storage]
 L --> N[Resend]
```
Next.js and TypeScript share domain validation across browser and server; CSS avoids a large UI dependency. Redis supplies persistent atomic quotas and expiring records. Groq is only used for extraction; arithmetic runs locally and is recomputed for public reports. Leads are separate from public reports.

## Bounds
Intake accepts 10–2000 characters, 12 KB body, at most five extracted workloads, 1800 completion tokens and a 15-second provider timeout. Redis requests time out after five seconds. Atomic UTC-day reservation allows 100 global calls and five per client bucket, reserving $0.05 each under the assumed provider rates ($5/day). Actual billing and trusted proxy behavior require production verification. No refunds on failures. Manual entry remains available. Reports and leads expire after 90 days; report creation is capped at 1000/day globally and 20/client. Leads are capped at 10/client/day. Public report IDs are random 128-bit values. Email summaries are client supplied and validated, not recomputed; report totals are recomputed.

## 10,000 reports/day
Raise report quota only after load testing, separate read/write rate limits, use a queue for email with idempotent retries, monitor Redis operations and retention, cache immutable report images, and measure p95 latency and error rates. Keep intake budget independent of report volume. Add abuse monitoring and verified sender domain before opening public email. Current system has not been load tested at this scale.
