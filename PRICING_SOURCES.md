# Pricing sources — provisional catalog

Rates in USD per million tokens. The dates below are existing catalog metadata, not proof of independent verification. No fresh official price check was completed in this patch. Null means not modeled. Only OpenAI discounts are enabled by policy.

- **OpenAI / gpt-6.3-astra**: input $8, output $40; cached input 0.4; cache write 10.0; batch {"input": 4.0, "output": 20.0, "cachedInput": 0.2}; max priced input 272000. Source: https://developers.openai.com/api/docs/pricing; recorded date 2026-12-16. Standard short-context rates; long-context pricing not modeled yet.

- **OpenAI / gpt-6.2-sol**: input $2, output $10; cached input 0.1; cache write 2.5; batch {"input": 1.0, "output": 5.0, "cachedInput": 0.05}; max priced input 272000. Source: https://developers.openai.com/api/docs/pricing; recorded date 2026-12-16. Standard short-context rates; long-context pricing not modeled yet.

- **OpenAI / gpt-6.1-terra**: input $1, output $5; cached input 0.05; cache write 1.25; batch {"input": 0.5, "output": 2.5, "cachedInput": 0.025}; max priced input 272000. Source: https://developers.openai.com/api/docs/pricing; recorded date 2026-12-16. Standard short-context rates; long-context pricing not modeled yet.

- **OpenAI / gpt-6-luna**: input $0.1, output $0.5; cached input 0.01; cache write 0.125; batch {"input": 0.05, "output": 0.25, "cachedInput": 0.005}; max priced input 272000. Source: https://developers.openai.com/api/docs/pricing; recorded date 2026-12-16. Standard short-context rates; long-context pricing not modeled yet.

- **Anthropic / claude-fable-5.2**: input $8, output $40; cached input 0.2; cache write 10.0; batch {"input": 4.0, "output": 20.0, "cachedInput": 0.1}; max priced input None. Source: https://platform.claude.com/docs/en/about-claude/pricing; recorded date 2026-12-16. Global rates; five-minute cache writes. Haiku higher context rate excluded.

- **Anthropic / claude-opus-5.5**: input $4, output $20; cached input 0.2; cache write 5.0; batch {"input": 2.0, "output": 10.0, "cachedInput": 0.1}; max priced input None. Source: https://platform.claude.com/docs/en/about-claude/pricing; recorded date 2026-12-16. Global rates; five-minute cache writes. Haiku higher context rate excluded.

- **Anthropic / claude-sonnet-5.5**: input $2, output $10; cached input 0.1; cache write 2.5; batch {"input": 1.0, "output": 5.0, "cachedInput": 0.05}; max priced input None. Source: https://platform.claude.com/docs/en/about-claude/pricing; recorded date 2026-12-16. Global rates; five-minute cache writes. Haiku higher context rate excluded.

- **Anthropic / claude-haiku-5.5**: input $0.1, output $0.5; cached input 0.01; cache write 0.125; batch {"input": 0.05, "output": 0.25, "cachedInput": 0.005}; max priced input 100000. Source: https://platform.claude.com/docs/en/about-claude/pricing; recorded date 2026-12-16. Global rates; five-minute cache writes. Haiku higher context rate excluded.

- **Google Gemini / gemini-4-carbon**: input $4, output $20; cached input 0.2; cache write None; batch null; max priced input None. Source: https://ai.google.dev/gemini-api/docs/pricing; recorded date 2026-12-16. Implicit cache only; batch rates pending verification.

- **Google Gemini / gemini-4-neon**: input $3, output $15; cached input 0.15; cache write None; batch null; max priced input None. Source: https://ai.google.dev/gemini-api/docs/pricing; recorded date 2026-12-16. Implicit cache only; batch rates pending verification.

- **Google Gemini / gemini-4-hydrogen**: input $1.5, output $7.5; cached input 0.075; cache write None; batch null; max priced input None. Source: https://ai.google.dev/gemini-api/docs/pricing; recorded date 2026-12-16. Implicit cache only; batch rates pending verification.

- **Mistral / mistral-large-4**: input $0.7, output $2.1; cached input 0.07; cache write None; batch null; max priced input None. Source: https://docs.mistral.ai/inference/pricing; recorded date 2026-12-16. Display identifiers; exact API aliases and batch rates pending verification.

- **Mistral / mistral-small-4**: input $0.15, output $0.6; cached input None; cache write None; batch null; max priced input None. Source: https://docs.mistral.ai/inference/pricing; recorded date 2026-12-16. Display identifiers; exact API aliases and batch rates pending verification.

- **Mistral / ministral-3-14b**: input $0.2, output $0.2; cached input None; cache write None; batch null; max priced input None. Source: https://docs.mistral.ai/inference/pricing; recorded date 2026-12-16. Display identifiers; exact API aliases and batch rates pending verification.

- **Mistral / ministral-3-8b**: input $0.15, output $0.15; cached input None; cache write None; batch null; max priced input None. Source: https://docs.mistral.ai/inference/pricing; recorded date 2026-12-16. Display identifiers; exact API aliases and batch rates pending verification.

- **Mistral / ministral-3-3b**: input $0.1, output $0.1; cached input None; cache write None; batch null; max priced input None. Source: https://docs.mistral.ai/inference/pricing; recorded date 2026-12-16. Display identifiers; exact API aliases and batch rates pending verification.

- **DeepSeek / deepseek-flash**: input $0.3, output $1.2; cached input 0.006; cache write None; batch null; max priced input None. Source: https://api-docs.deepseek.com/quick_start/pricing/; recorded date 2026-12-16. Peak rates; off-peak rates are half. Third model not published.

- **DeepSeek / deepseek-pro**: input $1.32, output $3.96; cached input 0.044; cache write None; batch null; max priced input None. Source: https://api-docs.deepseek.com/quick_start/pricing/; recorded date 2026-12-16. Peak rates; off-peak rates are half. Confirm API alias before integration.

- **Hosted open-weight / openai/gpt-oss-120b**: input $0.33, output $0.71; cached input 0.17; cache write None; batch null; max priced input None. Source: https://console.groq.com/docs/model/openai/gpt-oss-120b; recorded date 2026-12-16. Groq model-specific card rates; general model list differs. Reconcile before final submission.

- **Hosted open-weight / openai/gpt-oss-20b**: input $0.17, output $0.36; cached input 0.09; cache write None; batch null; max priced input None. Source: https://console.groq.com/docs/model/openai/gpt-oss-20b; recorded date 2026-12-16. Groq model-specific card rates; general model list differs. Reconcile before final submission.
