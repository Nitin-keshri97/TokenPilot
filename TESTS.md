# Tests
Run `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`.

- tests/workload.test.ts: five workload validation and persistence checks.
- tests/catalog.test.ts: five catalog consistency checks.
- tests/engine.test.ts: sixteen arithmetic, validation, quality, cache, batch, and reconciliation checks using fixtures.
- tests/policy.test.ts: five checks for enabled OpenAI batch, cache, reconciliation, context limits and coding recommendation.

Expected total: 31. New tests require execution on the development machine. AI intake validation tests remain future work.
