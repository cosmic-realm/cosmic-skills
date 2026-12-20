---
name: agent-hooks-policy
description: Enforce policy at tool boundaries. Use when adding pre-call checks or post-call auditing. Do not use when designing an entire runtime.
---

# Agent Hooks Policy

## Activation

Positive example: Require approval before a write hook passes.

## When not to use

- Do not activate for “Plan worker retries.”
- Do not activate for “Review OAuth login.”

## Workflow

1. Identify supported hook events and which can actually block execution.
2. Normalize action details, validate approval and record a redacted decision with a correlation ID.
3. Mock timeout, denial and approval and inspect downstream calls.

## Success criteria (measurable)

- [ ] Denied action invokes zero tools.
- [ ] Policy outage blocks protected writes.
- [ ] Allowed action leaves one decision record.

## Guardrails

Use an enforcing gateway if hooks are advisory. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://genai.owasp.org/
