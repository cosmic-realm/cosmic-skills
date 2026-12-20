---
name: agent-evaluation
description: Build a regression suite for agent behavior. Use when comparing tool trajectories or task outcomes. Do not use when only scoring retrieval.
---

# Agent Evaluation Engineering

## Activation

Positive example: Gate a release on correct tool use and final account state.

## When not to use

- Do not activate for “Measure document recall at five.”
- Do not activate for “Add tracing spans.”

## Workflow

1. Freeze versioned tasks, initial state, allowed effects and expected outcomes. Separate tuning and held-out cases.
2. Run both versions repeatedly against reset fixtures. Score end state and forbidden calls independently.
3. Report paired failures, variation, latency and cost against predeclared thresholds.

## Success criteria (measurable)

- [ ] Every task has an executable check or calibrated rubric.
- [ ] All forbidden effects fail the gate.
- [ ] Report includes trial counts and baseline deltas.

## Guardrails

Keep holdouts out of prompt development. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://docs.langchain.com/langsmith/evaluate-rag-tutorial
