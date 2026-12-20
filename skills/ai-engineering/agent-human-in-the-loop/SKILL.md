---
name: agent-human-in-the-loop
description: Implements human review gates with bound approval artifacts and safe continuation. Use when adding approval or rejection steps to agent actions. Do not use when mapping an entire business process or implementing generic policy hooks.
---

# Agent Human In The Loop

## Activation

Activate when adding approval or rejection steps to agent actions.

Positive example: "Pause an agent before issuing a refund and allow rejection."

Also applicable: "Resume a reviewed tool request only if its parameters remain unchanged."

## When not to use

- Route "Design end-to-end compensation for a business workflow." to `agentic-workflows`.
- Route "Implement general pre-call policy enforcement." to `agent-hooks-policy`.

## Workflow

1. Classify actions by impact and define required approver, expiry and escalation rules.
2. Persist proposed action, exact arguments, identity, version and approval request ID before displaying it.
3. On approval revalidate permission and preconditions, invalidate approval when scope changes and execute once.
4. Test rejection, timeout, tampered parameters, changed external state and duplicate approvals.

## Success criteria (measurable)

- [ ] Rejected or expired actions execute zero effects.
- [ ] Modified arguments invalidate approval.
- [ ] Approved request executes at most once with audit evidence.

## Guardrails

- Do not treat previous consent as blanket authorization; approval display must reveal real recipient, data and side effects.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://langchain-ai.github.io/langgraph/concepts/human_in_the_loop/
- https://genai.owasp.org/
