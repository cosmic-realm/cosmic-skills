---
name: configuration-management-ansible
description: Creates idempotent host configuration playbooks, roles, inventories and controlled rollout validation. Use when configuring fleets of existing servers with Ansible. Do not use when provisioning cloud infrastructure or debugging a single service.
---

# Ansible Configuration Management

## Activation

Activate when configuring fleets of existing servers with Ansible.

Positive example: "Build a role that installs and configures a reverse proxy across staging hosts."

Also applicable: "Check whether a package and service playbook is idempotent."

## When not to use

- Route "Create a VPC and managed database." to `terraform-opentofu`.
- Route "Investigate a single failed systemd unit." to `linux-operations`.

## Workflow

1. Inspect Ansible version, collections, inventory boundaries, variable precedence and remote privileges; enumerate intended host groups.
2. Prefer declarative modules, handlers for required restarts, typed or validated variables and scoped privilege escalation; protect secret variables and output.
3. Run syntax check and check/diff mode where modules support it; review skipped checks and redact diffs, then execute against authorized disposable hosts.
4. Rerun to check idempotence, verify service/config state and roll out in bounded batches with explicit stop and recovery criteria.

## Success criteria (measurable)

- [ ] Inventory targets only intended hosts; syntax validation passes.
- [ ] Second representative run has no unexpected changed tasks.
- [ ] Service verification and rollback steps are recorded; unsupported check-mode tasks are identified.

## Guardrails

- Do not use unrestricted host patterns or log passwords; check mode is not proof of production safety; obtain approval for actual host changes.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_intro.html
- https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html
