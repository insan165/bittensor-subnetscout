# HackQuest Submission — SubnetScout

**Track:** Track 3 — Build with Subnets
**Project name:** SubnetScout — AI agent that routes tasks to the best Bittensor subnet

## Overview
Bittensor has 100+ specialized subnets, but users and developers cannot easily tell which subnet should handle a task, what it costs, or how good it will be. SubnetScout is an AI agent router: describe a task in plain language, it classifies the task, scores every subnet in a curated catalog with a transparent formula (capability, quality, latency, cost), routes to the winner, executes the task, and returns a cost/quality report with runner-up alternatives.

## What we built
- Curated catalog of 10 Bittensor subnets (text, search, vision, image, prediction, serverless inference).
- Transparent router scoring: 0.45 capability + 0.30 quality + 0.15 latency + 0.10 cost.
- Task execution end-to-end via a free public inference API, with clearly labelled deterministic simulation fallback and a plug-in adapter interface ready for real subnet APIs (e.g. Chutes SN64).
- Web dashboard (run tasks, routing decision, alternatives, catalog, history) + CLI. Zero dependencies, one command to run.

## Incentive design
Users get one API for all subnet intelligence. Subnets/miners receive demand matched to their specialty, and quality scores route more flow to reliable miners. SubnetScout earns a small routing margin aligned with picking the best subnet, not the priciest.

## Market & GTM
Every app and AI agent that wants decentralized intelligence without integrating 100 subnets one by one. Free demo + CLI → API keys with per-task billing → subnet partnerships for live telemetry → SDK for agent frameworks.

## Links
- GitHub repo: <paste after push>
- Demo video: <paste after recording>
- Prototype: run `npm start`, open http://localhost:8787

## Demo video script (≤3 min)
1. (0:00) Problem: 100+ subnets, no router. Show catalog.
2. (0:30) Type a research task → agent classifies, scores, picks SN22 Meta Search, shows alternatives and cost.
3. (1:15) Type a prediction task → routes to a prediction subnet; explain scoring formula.
4. (1:50) Show history + cost/quality report; CLI run for agents.
5. (2:20) Honest status: real routing + public-API execution today; subnet API adapters + TAO payments next. Pitch line and close.
