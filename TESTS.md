# Tests
Run `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`. Last observed: 63/63 on December 19.

## catalog.test.ts
- covers every provider
- has unique provider/model keys
- has positive base prices and source metadata
- does not resolve a model under another provider
- preserves unknown discounts as null
## engine.test.ts
- calculates baseline
- aggregates workloads
- does not recommend without evidence
- selects cheaper eligible model
- annualizes savings
- protects frontier quality
- checks task evidence
- rejects negative usage
- rejects unknown model
- rejects invalid percentage
- applies partial batch
- accounts for cache misses and writes
- enforces cache minimum
- reconciles disjoint cache and batch traffic
- does not reuse old model discounts after replacement
- keeps hypothetical discount separate
## intake.test.ts
- accepts valid data and inference markers
- rejects unknown model
- rejects string counts
- rejects invalid percentages
- rejects empty output
- rejects invalid inference markers
## lead-email.test.ts
- validates summary
- does not call provider when disabled
- sends fixed template and idempotency key
- handles provider rejection
- handles network failure
## leads.test.ts
- normalizes email
- rejects invalid email
- rejects oversized company
- rejects unknown spend band
- rejects non-string fields
- stores via atomic command
- handles duplicate
- handles rate limit
- fails closed on storage error
## policy.test.ts
- applies verified batch rates
- applies verified cache rates
- reconciles all levers
- rejects unsupported long context
- recommends cheaper coding model for flexible quality
## quota.test.ts
- bounds reserved spend
- ignores spoofed local headers
- separates trusted IPs
- fails closed without credentials
- reserves atomically via EVAL
- rejects exhausted quota
- fails closed on Redis error
## report.test.ts
- calculates server totals
- strips personal fields and ids
- rejects empty or oversized arrays
- rejects invalid model and negative usage
- validates opaque ids
## workload.test.ts
- requires a model
- accepts complete input
- rejects invalid percentage
- recovers malformed storage
- restores drafts
