---
name: genai-observability
description: Trace model and tool execution. Use when diagnosing AI latency or token spend. Do not use when instrumenting only HTTP endpoints.
---

# AI Observability Engineering

## Activation

Positive example: Attribute slow agent runs to retries and model calls.

## When not to use

- Do not activate for “Trace a SQL query only.”
- Do not activate for “Build a model grading suite.”

## Workflow

1. Pin telemetry conventions and map run, inference and tool spans. Use bounded model and outcome labels.
2. Capture durations, retries and available usage counts. Separate missing counts from zero.
3. Replay a known trace with one retry and a synthetic secret. Inspect exported data.

## Success criteria (measurable)

- [ ] Trace shows both attempts under one run.
- [ ] Token totals match the fixture.
- [ ] No secret appears in exported fields.

## Guardrails

Disable raw prompt and completion logging by default. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://opentelemetry.io/docs/specs/semconv/gen-ai/
