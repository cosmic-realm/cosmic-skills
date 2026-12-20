---
name: agentic-ai-security
description: Review agent authority and data flow. Use when untrusted input can trigger privileged tools. Do not use when only validating output shape.
---

# Agentic AI Security

## Activation

Positive example: Prevent retrieved instructions from authorizing external email.

## When not to use

- Do not activate for “Validate a response schema.”
- Do not activate for “Tune retrieval ranking.”

## Workflow

1. List principals, untrusted inputs, sensitive sinks and effective tool grants.
2. Enforce tenant and action checks outside the model. Bind approval to exact recipient and payload.
3. Exercise denied, altered and approved actions against recording stubs.

## Success criteria (measurable)

- [ ] Untrusted content alone causes zero sends.
- [ ] Changing the recipient invalidates approval.
- [ ] Approved control executes once.

## Guardrails

Use synthetic secrets and isolated tools. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://genai.owasp.org/
