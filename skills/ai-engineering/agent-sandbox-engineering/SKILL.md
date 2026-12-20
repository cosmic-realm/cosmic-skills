---
name: agent-sandbox-engineering
description: Designs isolated execution environments for agent-generated code and files. Use when running agent commands with least-privileged compute and egress. Do not use when designing general infrastructure or model tool policy.
---

# Agent Sandbox Engineering

## Activation

Activate when running agent commands with least-privileged compute and egress.

Positive example: "Isolate an agent that runs repository tests and creates artifacts."

Also applicable: "Restrict agent filesystem mounts and outbound network access."

## When not to use

- Route "Design a general Kubernetes deployment." to `kubernetes-operations`.
- Route "Authorize a business tool call." to `agent-hooks-policy`.

## Workflow

1. Inventory needed commands, files, resources, services and sensitive boundaries.
2. Configure ephemeral least-privileged user, restricted mounts, environment variables, resource caps and explicit egress.
3. Separate secrets from agent-readable inputs, scope service identities and preserve only approved outputs.
4. Test prohibited writes, network access, resource exhaustion and cleanup in a disposable environment.

## Success criteria (measurable)

- [ ] Denied paths and endpoints are inaccessible in tests.
- [ ] Resource and execution limits are enforced.
- [ ] Cleanup removes temporary data and credentials.

## Guardrails

- Never execute untrusted code on a privileged host or mount host credentials; sandbox isolation requires verification.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/agents/sandboxes
- https://developers.openai.com/api/docs/guides/agents-api/environments/security
