---
name: llm-api-integration
description: Implements provider adapters with explicit model capabilities and normalized response handling. Use when connecting a product to a model API or changing SDKs. Do not use when choosing model tiers or configuring shared gateway quotas.
---

# Llm Api Integration

## Activation

Activate when connecting a product to a model API or changing SDKs.

Positive example: "Integrate a model SDK with typed errors and usage metadata."

Also applicable: "Migrate a product adapter between model providers."

## When not to use

- Route "Choose a cheaper model for a task." to `llm-model-routing`.
- Route "Apply per-tenant gateway quotas." to `llm-gateway-engineering`.

## Workflow

1. Inspect installed SDK and provider docs, then record supported modalities, response fields and timeout semantics.
2. Define an adapter contract for requests, output, refusal, usage and typed errors without hiding provider differences.
3. Implement secret injection, bounded deadlines and error translation, and mock responses for unsupported capabilities.
4. Run contract tests for successful, partial, refused and failed responses.
5.  report any untested vendor behavior.

## Success criteria (measurable)

- [ ] Mock contract covers four response categories.
- [ ] Unsupported capabilities fail explicitly.
- [ ] Credentials never appear in responses or logs.

## Guardrails

- Do not send user data to a new provider without approval and policy review; never embed API keys in clients.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/prompt-engineering
- https://platform.claude.com/docs/en/api/overview
