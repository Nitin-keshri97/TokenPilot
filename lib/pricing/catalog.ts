import type { Workload } from "../workload";
export type Price = {input:number; output:number; cachedInput:number|null};
export type ModelPrice = Price & {provider:Workload["provider"]; id:string; segment:"flagship"|"mid"|"small"; batch:Price|null; cacheWrite:number|null; maxPricedInput:number|null; source:string; checked:string; note:string};
export const catalog: readonly ModelPrice[] = [
  {
    "provider": "OpenAI",
    "id": "gpt-6.3-astra",
    "segment": "flagship",
    "input": 8,
    "output": 40,
    "cachedInput": 0.4,
    "batch": {
      "input": 4.0,
      "output": 20.0,
      "cachedInput": 0.2
    },
    "cacheWrite": 10.0,
    "maxPricedInput": 272000,
    "source": "https://developers.openai.com/api/docs/pricing",
    "checked": "2026-12-16",
    "note": "Standard short-context rates; long-context pricing not modeled yet."
  },
  {
    "provider": "OpenAI",
    "id": "gpt-6.2-sol",
    "segment": "mid",
    "input": 2,
    "output": 10,
    "cachedInput": 0.1,
    "batch": {
      "input": 1.0,
      "output": 5.0,
      "cachedInput": 0.05
    },
    "cacheWrite": 2.5,
    "maxPricedInput": 272000,
    "source": "https://developers.openai.com/api/docs/pricing",
    "checked": "2026-12-16",
    "note": "Standard short-context rates; long-context pricing not modeled yet."
  },
  {
    "provider": "OpenAI",
    "id": "gpt-6.1-terra",
    "segment": "mid",
    "input": 1,
    "output": 5,
    "cachedInput": 0.05,
    "batch": {
      "input": 0.5,
      "output": 2.5,
      "cachedInput": 0.025
    },
    "cacheWrite": 1.25,
    "maxPricedInput": 272000,
    "source": "https://developers.openai.com/api/docs/pricing",
    "checked": "2026-12-16",
    "note": "Standard short-context rates; long-context pricing not modeled yet."
  },
  {
    "provider": "OpenAI",
    "id": "gpt-6-luna",
    "segment": "small",
    "input": 0.1,
    "output": 0.5,
    "cachedInput": 0.01,
    "batch": {
      "input": 0.05,
      "output": 0.25,
      "cachedInput": 0.005
    },
    "cacheWrite": 0.125,
    "maxPricedInput": 272000,
    "source": "https://developers.openai.com/api/docs/pricing",
    "checked": "2026-12-16",
    "note": "Standard short-context rates; long-context pricing not modeled yet."
  },
  {
    "provider": "Anthropic",
    "id": "claude-fable-5.2",
    "segment": "flagship",
    "input": 8,
    "output": 40,
    "cachedInput": 0.2,
    "batch": {
      "input": 4.0,
      "output": 20.0,
      "cachedInput": 0.1
    },
    "cacheWrite": 10.0,
    "maxPricedInput": null,
    "source": "https://platform.claude.com/docs/en/about-claude/pricing",
    "checked": "2026-12-16",
    "note": "Global rates; five-minute cache writes. Haiku higher context rate excluded."
  },
  {
    "provider": "Anthropic",
    "id": "claude-opus-5.5",
    "segment": "flagship",
    "input": 4,
    "output": 20,
    "cachedInput": 0.2,
    "batch": {
      "input": 2.0,
      "output": 10.0,
      "cachedInput": 0.1
    },
    "cacheWrite": 5.0,
    "maxPricedInput": null,
    "source": "https://platform.claude.com/docs/en/about-claude/pricing",
    "checked": "2026-12-16",
    "note": "Global rates; five-minute cache writes. Haiku higher context rate excluded."
  },
  {
    "provider": "Anthropic",
    "id": "claude-sonnet-5.5",
    "segment": "mid",
    "input": 2,
    "output": 10,
    "cachedInput": 0.1,
    "batch": {
      "input": 1.0,
      "output": 5.0,
      "cachedInput": 0.05
    },
    "cacheWrite": 2.5,
    "maxPricedInput": null,
    "source": "https://platform.claude.com/docs/en/about-claude/pricing",
    "checked": "2026-12-16",
    "note": "Global rates; five-minute cache writes. Haiku higher context rate excluded."
  },
  {
    "provider": "Anthropic",
    "id": "claude-haiku-5.5",
    "segment": "small",
    "input": 0.1,
    "output": 0.5,
    "cachedInput": 0.01,
    "batch": {
      "input": 0.05,
      "output": 0.25,
      "cachedInput": 0.005
    },
    "cacheWrite": 0.125,
    "maxPricedInput": 100000,
    "source": "https://platform.claude.com/docs/en/about-claude/pricing",
    "checked": "2026-12-16",
    "note": "Global rates; five-minute cache writes. Haiku higher context rate excluded."
  },
  {
    "provider": "Google Gemini",
    "id": "gemini-4-carbon",
    "segment": "flagship",
    "input": 4,
    "output": 20,
    "cachedInput": 0.2,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://ai.google.dev/gemini-api/docs/pricing",
    "checked": "2026-12-16",
    "note": "Implicit cache only; batch rates pending verification."
  },
  {
    "provider": "Google Gemini",
    "id": "gemini-4-neon",
    "segment": "mid",
    "input": 3,
    "output": 15,
    "cachedInput": 0.15,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://ai.google.dev/gemini-api/docs/pricing",
    "checked": "2026-12-16",
    "note": "Implicit cache only; batch rates pending verification."
  },
  {
    "provider": "Google Gemini",
    "id": "gemini-4-hydrogen",
    "segment": "small",
    "input": 1.5,
    "output": 7.5,
    "cachedInput": 0.075,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://ai.google.dev/gemini-api/docs/pricing",
    "checked": "2026-12-16",
    "note": "Implicit cache only; batch rates pending verification."
  },
  {
    "provider": "Mistral",
    "id": "mistral-large-4",
    "segment": "flagship",
    "input": 0.7,
    "output": 2.1,
    "cachedInput": 0.07,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://docs.mistral.ai/inference/pricing",
    "checked": "2026-12-16",
    "note": "Display identifiers; exact API aliases and batch rates pending verification."
  },
  {
    "provider": "Mistral",
    "id": "mistral-small-4",
    "segment": "mid",
    "input": 0.15,
    "output": 0.6,
    "cachedInput": null,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://docs.mistral.ai/inference/pricing",
    "checked": "2026-12-16",
    "note": "Display identifiers; exact API aliases and batch rates pending verification."
  },
  {
    "provider": "Mistral",
    "id": "ministral-3-14b",
    "segment": "mid",
    "input": 0.2,
    "output": 0.2,
    "cachedInput": null,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://docs.mistral.ai/inference/pricing",
    "checked": "2026-12-16",
    "note": "Display identifiers; exact API aliases and batch rates pending verification."
  },
  {
    "provider": "Mistral",
    "id": "ministral-3-8b",
    "segment": "small",
    "input": 0.15,
    "output": 0.15,
    "cachedInput": null,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://docs.mistral.ai/inference/pricing",
    "checked": "2026-12-16",
    "note": "Display identifiers; exact API aliases and batch rates pending verification."
  },
  {
    "provider": "Mistral",
    "id": "ministral-3-3b",
    "segment": "small",
    "input": 0.1,
    "output": 0.1,
    "cachedInput": null,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://docs.mistral.ai/inference/pricing",
    "checked": "2026-12-16",
    "note": "Display identifiers; exact API aliases and batch rates pending verification."
  },
  {
    "provider": "DeepSeek",
    "id": "deepseek-flash",
    "segment": "small",
    "input": 0.3,
    "output": 1.2,
    "cachedInput": 0.006,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://api-docs.deepseek.com/quick_start/pricing/",
    "checked": "2026-12-16",
    "note": "Peak rates; off-peak rates are half. Third model not published."
  },
  {
    "provider": "DeepSeek",
    "id": "deepseek-pro",
    "segment": "flagship",
    "input": 1.32,
    "output": 3.96,
    "cachedInput": 0.044,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://api-docs.deepseek.com/quick_start/pricing/",
    "checked": "2026-12-16",
    "note": "Peak rates; off-peak rates are half. Confirm API alias before integration."
  },
  {
    "provider": "Hosted open-weight",
    "id": "openai/gpt-oss-120b",
    "segment": "flagship",
    "input": 0.33,
    "output": 0.71,
    "cachedInput": 0.17,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    "checked": "2026-12-16",
    "note": "Groq model-specific card rates; general model list differs. Reconcile before final submission."
  },
  {
    "provider": "Hosted open-weight",
    "id": "openai/gpt-oss-20b",
    "segment": "small",
    "input": 0.17,
    "output": 0.36,
    "cachedInput": 0.09,
    "batch": null,
    "cacheWrite": null,
    "maxPricedInput": null,
    "source": "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    "checked": "2026-12-16",
    "note": "Groq model-specific card rates; general model list differs. Reconcile before final submission."
  }
];
export const modelsFor = (provider: Workload["provider"]) => catalog.filter(m => m.provider === provider);
export const findModel = (provider: Workload["provider"], id:string) => modelsFor(provider).find(m => m.id === id);
