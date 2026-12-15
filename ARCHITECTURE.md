# Architecture — initial proposal
```mermaid
flowchart TD
 A[Browser] --> B[Manual workload form]
 A --> C[Future server intake]
 C --> D[Schema validation and user review]
 D --> B
 B --> E[Future deterministic cost engine]
 E --> F[Report]
 F --> G[Future storage and email]
```
Next.js and TypeScript allow a shared domain model and server-only secrets. The implemented checkpoint contains only the browser form and validation. Future intake will use bounded input/output, timeout, persistent rate limits and atomic budget reservation. At 10,000 reports/day, stateless computation and indexed report storage are proposed; load testing is pending.
