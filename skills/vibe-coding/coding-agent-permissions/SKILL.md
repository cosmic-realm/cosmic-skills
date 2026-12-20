---
name: coding-agent-permissions
description: Configures least-privileged permission profiles for existing coding-agent clients. Use when setting development-agent file command network and approval restrictions. Do not use when implementing a sandbox runtime or application tool authorization policy.
---

# Coding Agent Permissions

## Activation

Activate when setting development-agent file command network and approval restrictions.

Positive example: "Configure a coding agent to edit one project without production access."

Also applicable: "Require approval for network and destructive commands in a development client."

## When not to use

- Route "Implement a sandbox execution environment." to `agent-sandbox-engineering`.
- Route "Write application tool authorization hooks." to `agent-hooks-policy`.

## Workflow

1. Enumerate intended work, sensitive directories, credentials, external destinations and required commands.
2. Inspect installed client and effective configuration using version-matched docs, choose minimum supported access and explicit approval conditions.
3. Separate read-only discovery from writes and remove broad inherited grants where authorized.
4. Test allowed local actions and denial or approval for synthetic out-of-scope actions, ensuring uncertainty fails closed.

## Success criteria (measurable)

- [ ] Effective permission profile is recorded for target client.
- [ ] Protected operations are denied or require approval in tests.
- [ ] No production credential or unneeded destination is exposed.

## Guardrails

- Never bypass approval or sandbox enforcement, disable security checks, or access protected resources to test denial.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://code.claude.com/docs/en/hooks
- https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/autopilot
