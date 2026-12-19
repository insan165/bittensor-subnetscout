# SubnetScout 🛰️

**An AI agent that routes tasks to the best Bittensor subnet.**

Built for the 2026 Bittensor Global Hackathon — Track 3: Build with Subnets.

## Problem
Bittensor has 100+ specialized subnets (text, search, vision, prediction, serverless inference…), but a normal user or app developer has no simple way to know *which* subnet should handle a given task, what it will cost, or how good the result will be. Discovery is manual, pricing is opaque, and every integration is one-off.

## Solution
SubnetScout accepts a task in plain language, classifies it (text / research / image / prediction / code), scores every subnet in a curated catalog with a transparent formula, routes the task to the winner, executes it, and returns a cost/quality report with the runner-up alternatives.

**Scoring (open and auditable):**
`score = 0.45·capabilityMatch + 0.30·quality + 0.15·latencyScore + 0.10·costScore`

## Architecture
- `data/subnets.json` — curated catalog of 10 subnets (NetUID, capabilities, latency, cost in τ, quality).
- `src/router.js` — task classifier + transparent ranking.
- `src/executor.js` — execution adapters with one interface (`run(prompt)`):
  - **Real path:** public no-key inference API, so a task completes end-to-end today.
  - **Simulated path:** deterministic, clearly labelled simulation for subnet comparison when no API key is configured. Never presented as a real subnet response.
  - **Plug-in ready:** set a subnet API key (e.g. Chutes SN64) and implement the same adapter interface; the router does not change.
- `src/server.js` — zero-dependency Node server: web UI + `/api/subnets`, `/api/task`, `/api/history`.
- `public/index.html` — dashboard: run a task, see routing decision, alternatives, catalog, history.
- `scripts/cli.js` — CLI for agents/scripts.

## Run (one command)
```bash
npm start          # web UI at http://localhost:8787
npm run cli -- "Research the latest Bittensor subnet developments"
```
No dependencies to install (Node 20+ only).

## What is real vs mock (honest status)
- ✅ Real: task classification, subnet scoring/routing, catalog, dashboard, history, cost/quality reporting, CLI.
- ✅ Real: end-to-end task execution via a free public inference API (rate-limited; automatic retry, then labelled simulated fallback).
- 🟡 Mock/simulated: per-subnet execution responses and catalog latency/cost/quality figures are curated estimates from public subnet descriptions, not live on-chain measurements. No TAO is spent.
- 🔜 Next: live subnet APIs (Chutes SN64 first), on-chain payment in TAO/alpha, live quality telemetry from miner responses, user budgets and SLA-based routing.

## Incentive design & market
- **Users** get one API for all subnet intelligence, paying per task.
- **Subnets/miners** get routed demand matched to their specialty; quality scores reward reliable miners with more flow.
- **SubnetScout** takes a small routing margin — aligned with choosing the best subnet, not the most expensive.
- Market: every app/agent that wants decentralized AI without integrating 100 subnets one by one.

## GTM
1. Free web demo + CLI for developers and agent builders.
2. API keys with per-task billing in TAO/stablecoin.
3. Partnerships with subnet teams for featured routing and live telemetry.
4. Embeddable widget/SDK for agent frameworks.

## Pitch (short)
"SubnetScout is the router layer for Bittensor: describe the task, we pick the best subnet, run it, and prove the cost and quality. One integration, every subnet."

## License
MIT
