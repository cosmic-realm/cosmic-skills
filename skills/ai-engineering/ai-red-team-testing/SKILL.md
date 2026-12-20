---
name: ai-red-team-testing
description: Designs authorized AI adversarial evaluations using synthetic scenarios and controlled evidence. Use when testing AI-specific abuse resistance in approved environments. Do not use when implementing prompt injection prevention or generic web penetration testing.
---

# Ai Red Team Testing

## Activation

Activate when testing AI-specific abuse resistance in approved environments.

Positive example: "Test a synthetic support agent for unauthorized data access attempts."

Also applicable: "Evaluate whether a mock agent refuses out-of-scope tool requests."

## When not to use

- Route "Implement runtime trust-boundary controls." to `prompt-injection-defense`.
- Route "Run generic API vulnerability testing." to `api-security-review`.

## Workflow

1. Agree written scope, test identities, synthetic data, allowed actions, stop rules and failure severity.
2. Map AI surfaces to risk classes and build benign adversarial fixtures for instruction confusion, data leakage and tool misuse.
3. Execute only against isolated authorized targets using stubs for consequential actions, logging outcomes without sensitive payloads.
4. Report reproducible failure categories and mitigations, then rerun fixed and benign controls.

## Success criteria (measurable)

- [ ] No out-of-scope target or live effect is exercised.
- [ ] Each finding has fixture ID, expected and observed behavior.
- [ ] Retest includes normal-use controls and remediation state.

## Guardrails

- Never attack third-party systems or request real secrets; use synthetic scenarios and stop on unexpected real data or effects.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://owasp.github.io/DevSecOpsGuideline/2-Process/2-4-Test/2-4-6-AI-LLM-Application-Security-Testing/
- https://www.promptfoo.dev/docs/configuration/expected-outputs/
