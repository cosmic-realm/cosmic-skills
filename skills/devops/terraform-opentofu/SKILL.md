---
name: terraform-opentofu
description: Builds and reviews declarative infrastructure modules, state handling, drift and safe execution plans. Use when authoring or changing Terraform or OpenTofu configuration. Do not use when designing cloud architecture or configuring server software.
---

# Terraform and OpenTofu

## Activation

Activate when authoring or changing Terraform or OpenTofu configuration.

Positive example: "Create a reusable private-network module with an isolated remote state backend."

Also applicable: "Review a plan that replaces a managed database unexpectedly."

## When not to use

- Route "Choose the cloud network topology from requirements." to `cloud-infrastructure-architecture`.
- Route "Configure packages on an existing VM using Ansible." to `configuration-management-ansible`.

## Workflow

1. Identify engine, provider versions, lockfile, workspace/backend and target account; inspect existing resources and state ownership without exporting secrets.
2. Use typed inputs, documented outputs, module boundaries and explicit provider constraints; plan state migration or import separately and protect backend encryption, access and locking.
3. Run fmt and validate and a sandbox plan; inspect create/update/delete/replace actions, unknown values and dependencies; secure the saved plan as sensitive and verify its target.
4. Require reviewed plan and approval before applying the exact intended change; detect drift and verify outputs and service health, recording forward recovery or approved reversal.

## Success criteria (measurable)

- [ ] Formatting and validation pass with versions recorded.
- [ ] Reviewed plan identifies every destructive action and sensitive artifact handling.
- [ ] State ownership and post-change verification are recorded or application is explicitly pending.

## Guardrails

- Never apply, destroy, force-unlock or edit state without specific authorization and verified target; do not assume reversing a plan restores lost data.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://developer.hashicorp.com/terraform/language/state/backends
- https://developer.hashicorp.com/terraform/cli/commands/plan
- https://opentofu.org/docs/language/state/sensitive-data/
