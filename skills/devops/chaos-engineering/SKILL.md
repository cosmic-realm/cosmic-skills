---
name: chaos-engineering
description: Design a bounded resilience experiment. Use when testing a specific failure hypothesis. Do not use when responding to an active outage.
---

# Chaos Engineering

## Activation

Positive example: Test cache loss in an isolated staging service.

## When not to use

- Do not activate for “Coordinate a live outage.”
- Do not activate for “Tune Redis TTLs.”

## Workflow

1. Define steady state, control group, blast radius, stop threshold and recovery owner.
2. Use an isolated fixture with one reversible fault and a time limit. Verify the stop mechanism first.
3. Compare control and experiment errors and recovery time after cleanup.

## Success criteria (measurable)

- [ ] Baseline and fault windows are recorded.
- [ ] Stop condition terminates the fault.
- [ ] Recovery is checked against a declared deadline.

## Guardrails

Never inject faults into shared systems without explicit approval. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://principlesofchaos.org/
