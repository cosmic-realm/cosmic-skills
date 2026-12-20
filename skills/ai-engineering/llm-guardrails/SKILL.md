---
name: llm-guardrails
description: Validate model outputs before use. Use when enforcing structured output or redaction. Do not use when authorizing tool access.
---

# LLM Guardrails

## Activation

Positive example: Reject malformed model JSON and redact private fields.

## When not to use

- Do not activate for “Review agent permissions.”
- Do not activate for “Choose a model tier.”

## Workflow

1. Specify allowed fields, types, lengths and semantic constraints at the consumer boundary.
2. Parse strictly, mask sensitive fields and cap repair attempts before returning a safe failure.
3. Test malformed, oversized, sensitive and valid samples and compare false rejections.

## Success criteria (measurable)

- [ ] Invalid samples reach zero consumers.
- [ ] Sensitive fixture values never appear in logs.
- [ ] Valid control passes unchanged.

## Guardrails

Keep access decisions outside model output. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://genai.owasp.org/
