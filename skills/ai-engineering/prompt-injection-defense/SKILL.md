---
name: prompt-injection-defense
description: Designs layered controls against untrusted instruction influence in AI applications. Use when protecting models that consume external text or tool results. Do not use when running adversarial evaluations or general tool authorization policy.
---

# Prompt Injection Defense

## Activation

Activate when protecting models that consume external text or tool results.

Positive example: "Keep retrieved webpage instructions from granting tool authority."

Also applicable: "Prevent untrusted documents from influencing an agent's external actions."

## When not to use

- Route "Execute a scoped AI red team assessment." to `ai-red-team-testing`.
- Route "Define generic role-based tool access." to `agent-hooks-policy`.

## Workflow

1. Map trusted instructions, untrusted sources, model outputs and privileged action boundaries.
2. Separate content from authority, minimize tool grants and enforce validated allowlisted actions outside the model.
3. Scope retrieval, protect output consumers and require user confirmation for consequential changes.
4. Test synthetic hostile and benign inputs with stub tools, verify unauthorized effects are blocked and document residual risk.

## Success criteria (measurable)

- [ ] Untrusted content alone cannot authorize a tool action.
- [ ] Denied actions produce zero external effects.
- [ ] Benign authorized control still passes.

## Guardrails

- Do not claim prompt filters eliminate injection; never test third-party systems or disclose sensitive instructions.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://genai.owasp.org/llm2026/llm012026-prompt-injection/
- https://genai.owasp.org/llm2026/llm032026-excessive-agency/
