# Plex / Plexe Orchestrator Investigation

Updated: 2026-05-05 UTC

## What I found

Searches for exact phrases like `Plex orchestrator` did not turn up a clearly named product. The strongest relevant match is **Plexe** (`plexe-ai/plexe`), an open-source/managed system for building machine-learning models from natural-language prompts.

Plexe appears to use a multi-agent architecture for ML model creation. Its docs describe configurable LLM roles including:

- Orchestrator provider — main agent managing the workflow
- Research provider — planning/research agent
- Engineer provider — training-code/model-building agent
- Ops provider — inference/deployment packaging agent
- Tool provider — internal tool/schema/metric-selection operations

The GitHub README says Plexe uses specialized AI agents across a multi-phase workflow to analyze data, select metrics, search model approaches, evaluate robustness, and package a deployable model.

## Is this something we can pass off to an agent?

**Yes, if the target is Plexe/ML model building — but it should be delegated only after there is a concrete dataset + modeling goal.**

Good delegation shape:

1. Ubi/main stays coordinator.
2. A specialized sub-agent researches/sets up Plexe in an isolated workspace.
3. A coding/ML agent runs a small smoke test with non-sensitive sample data.
4. Human approval is required before using private/business data or spending significant API/model credits.

## Recommended owner

Create/use an **ML tooling research agent** or one-shot coding subagent when needed. Its task should be narrow:

- Validate install/runtime requirements
- Identify API keys/model-provider requirements
- Run a tiny sample dataset smoke test
- Report cost, security, and usefulness
- Do not upload private datasets externally without approval

## Current recommendation

Do **not** prioritize Plexe above Trello/Kanban, job apps, or SP Tech Repair right now. It looks interesting but only becomes valuable if Adriel has a real ML modeling use case.

If Adriel meant **Plex media server orchestration** instead of **Plexe AI orchestration**, this needs clarification; that is a different project entirely.

## Next action if Adriel wants to continue

Ask: “Do you mean Plexe.ai / ML model-building agents, or Plex media server automation?”

Then delegate to a coding/ML research agent if the answer is Plexe.ai.
