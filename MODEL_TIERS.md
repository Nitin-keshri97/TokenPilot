# Model suitability — provisional, 2026-12-16

Source: https://developers.openai.com/api/docs/guides/model-selection (provider benchmark-informed task reviews and capability guidance). The following thresholds are engineering judgments, not measured accuracy guarantees.

| Model | Task | Tier (1 basic, 2 good, 3 frontier) |
|---|---|---|
| GPT-6.3 Astra | Coding, agentic | 3 |
| GPT-6.2 Sol | Chat, coding, agentic, summarisation | 2 |
| GPT-6.1 Terra | Summarisation | 2 |
| GPT-6 Luna | Classification/extraction | 1 |

Other task/model combinations are deliberately unclassified pending evidence. Routing assumes 30% easy traffic, only for non-frontier workloads with an evidenced primary and basic-capable smaller model. No workload-specific evaluation has been run. Independent benchmark coverage and other providers remain outstanding.
