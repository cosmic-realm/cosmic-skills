---
name: implementation-spike-engineering
description: Runs bounded disposable experiments to resolve a specific technical uncertainty before implementation. Use when testing feasibility of a design option with an explicit decision deadline. Do not use when building a production feature or measuring an established service under load.
---

# Implementation Spike Engineering

## Activation

Activate when testing feasibility of a design option with an explicit decision deadline.

Positive example: "Time-box a spike comparing two PDF parsers on sample layouts."

Also applicable: "Test whether a proposed SDK supports a required capability before adopting it."

## When not to use

- Route "Implement a complete document feature." to `vibe-coding`.
- Route "Measure production service throughput." to `performance-load-testing`.

## Workflow

1. State the uncertainty, competing hypotheses, measurable decision criterion, time and resource budget.
2. Create an isolated minimal experiment using representative synthetic input and pinned dependencies.
3. Collect observations and failure modes, compare against stated criteria and record environment and reproducibility limits.
4. Discard or explicitly quarantine spike code and recommend a decision or next experiment without treating a proof of concept as production ready.

## Success criteria (measurable)

- [ ] Spike has a bounded question and stop condition.
- [ ] Results include actual observations and configuration.
- [ ] Production adoption requires separate implementation and review.

## Guardrails

- Do not use live credentials, destructive data or paid resources without authorization; do not silently ship exploratory code.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://github.github.com/spec-kit/
- https://reproducible-builds.org/docs/perimeter/
