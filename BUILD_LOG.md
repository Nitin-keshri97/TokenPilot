Build log



Day 1 — 2026-12-15

Hours worked: 2 hours



Shipped today: Initialized TokenPilot using Next.js and TypeScript with ChatGPT assistance. Implemented the landing page, manual workload builder, input validation, local draft persistence, and initial automated tests. Verified the application locally. All five tests passed, TypeScript checks passed, and the production build succeeded. Configured GitHub Actions and pushed two commits.



Learned: I learned how to set up a Next.js project with TypeScript, validate workload inputs, run automated tests, and verify a production build. I also learned how to resolve ESLint warnings and maintain a clean Git history using meaningful commit messages.



Stuck on: Encountered an ESLint configuration warning and resolved it. Official pricing research and cost calculations are not implemented yet.



Tomorrow: Research official model pricing, build the model catalog, define task-specific quality tiers, and implement the deterministic cost engine.



## Day 2 — 2026-12-16

**Hours worked:** 3 hours

**Shipped today:**

* Added a pricing catalog with 20 models across six AI providers.
* Implemented dynamic provider-specific model selection.
* Built a deterministic cost optimization engine with model replacement, caching, batch processing, routing and hypothetical committed-capacity discounts.
* Integrated the cost engine with the savings dashboard.
* Added monthly and annual savings calculations and per-workload recommendations.
* Expanded automated test coverage from 5 to 31 tests.
* Successfully passed all 31 tests, linting, TypeScript checks and production build.
* Tested an optimization scenario showing estimated savings of 83.2%.
* Updated pricing, architecture, model-tier and testing documentation.

**Learned:**

* How input and output token pricing affects LLM operating costs.
* Why optimization discounts must be applied carefully to avoid double-counting.
* How deterministic calculations can provide cost recommendations without additional LLM API expenses.
* Why model quality requirements matter when recommending cheaper alternatives.

**Stuck on:**

* Complete official pricing verification across all providers.
* Independent benchmark evidence for task-specific model suitability.
* Separate browser verification of the routing strategy.

**Tomorrow:**

* Implement AI-powered plain-English workload intake.
* Add structured output validation and editable workload previews.
* Implement graceful fallback to manual input.
* Add API cost controls and intake validation tests.
* Continue pending pricing and quality-tier verification.







\## Day 3 — 2026-12-17



\*\*Hours worked:\*\* 3 hours



\*\*Shipped today:\*\* Implemented AI-powered workload extraction using the Groq API with structured output validation, inferred field highlighting, and manual fallback. Integrated Upstash Redis for persistent request quotas and daily API budget protection. Successfully tested single and multiple workload extraction, cost calculation, and live request-limit enforcement. All 44 automated tests, ESLint, TypeScript checks, and the production build passed.



\*\*Learned:\*\* I learned how to integrate an LLM API, validate structured AI responses, securely manage environment variables, and implement persistent rate limiting using Redis. I also learned how to troubleshoot authentication failures and prevent uncontrolled API usage.



\*\*Stuck on:\*\* Encountered TypeScript compatibility errors, missing environment variables, and Redis authentication failures. Resolved these issues through debugging and connection testing. Full daily budget-cap verification and production per-IP testing remain pending.



\*\*Tomorrow:\*\* Implement lead capture, persistent backend storage, transactional email delivery, and shareable public savings reports with dynamic social preview metadata.





\## Day 4 — 2026-12-18



\*\*Hours spent:\*\* 5 hours (including follow-up implementation and testing on December 19).



\### Shipped

\- Implemented lead capture with email and optional company, role, and spending information.

\- Integrated persistent lead storage using Upstash Redis.

\- Added server-side input validation, rate limiting, and duplicate submission protection.

\- Integrated Resend for transactional savings emails.

\- Verified actual email delivery in Gmail.

\- Implemented shareable savings reports with unique URLs.

\- Added dynamic 1200 × 630 Open Graph images and social metadata.

\- Verified public report accessibility and dynamic image rendering.

\- Increased automated test coverage from 44 to 63 tests.

\- Passed all automated tests, linting, type checking, and production build.



\### Learned

\- How persistent Redis storage supports rate limiting and duplicate prevention.

\- How transactional email APIs work and why sender verification matters.

\- Why successful HTTP headers do not necessarily guarantee successful response body delivery.

\- How Next.js dynamic routes and Open Graph image generation work.

\- Why public reports must exclude personal information.



\### Stuck

\- Email delivery initially failed because of configuration and duplicate submission issues.

\- Next.js linting rejected internal navigation using HTML anchor tags.

\- PowerShell encoding introduced corrupted special characters.

\- Dynamic image generation returned an empty HTTP response. The revised implementation buffers the generated PNG before returning it.

\- Production email domain verification and deployed security testing remain pending.



\### Tomorrow

\- Deploy the application to Vercel.

\- Configure production environment variables.

\- Improve UI quality and mobile responsiveness.

\- Run Lighthouse audits.

\- Verify official model pricing and production security.

\- Continue completing the required assignment documentation.

&#x20; ## Day 5 — 2026-12-19



\*\*Hours spent:\*\* 5 hours



\### Shipped

\- Refined the landing page and application interface.

\- Improved responsive styling and form accessibility.

\- Fixed encoding issues in public reports.

\- Deployed TokenPilot to Vercel.

\- Configured production environment variables.

\- Verified production AI workload extraction.

\- Tested zero-savings and positive-savings scenarios.

\- Verified production lead capture and duplicate protection.

\- Tested dynamic Open Graph image generation in an unauthenticated browser session.

\- Passed all 63 automated tests, linting, type checking, and production build.



\### Learned

\- How to deploy a Next.js application using Vercel.

\- How production environment variables differ from local configuration.

\- Why model assumptions must be transparent in cost estimation.

\- How to validate deployed API functionality and public report endpoints.



\### Stuck

\- Production email delivery required additional configuration.

\- Official pricing and model suitability evidence remained incomplete.

\- Customer interviews had not yet been conducted.



\### Tomorrow

\- Complete production email verification.

\- Run mobile Lighthouse audits.

\- Verify pricing sources.

\- Complete mandatory technical and business documentation.

\- Prepare the final submission.

