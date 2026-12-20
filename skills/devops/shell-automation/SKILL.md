---
name: shell-automation
description: Develops portable, input-validated, idempotent shell automation with explicit failure handling. Use when creating or reviewing Bash or POSIX operational scripts. Do not use when diagnosing a host service or authoring infrastructure modules.
---

# Shell Automation

## Activation

Activate when creating or reviewing Bash or POSIX operational scripts.

Positive example: "Write a safe script that rotates application-owned archives under a specified directory."

Also applicable: "Make an operations script rerunnable without duplicating setup."

## When not to use

- Route "Troubleshoot a failing systemd service." to `linux-operations`.
- Route "Provision cloud networking with Terraform." to `terraform-opentofu`.

## Workflow

1. Determine interpreter requirements, OS utilities, inputs, output contract, privileges and expected repeat behavior.
2. Quote expansions, use arrays for Bash arguments, validate paths and numeric inputs, avoid eval, handle pipeline and command failures explicitly; do not rely exclusively on set -e.
3. Use temporary files with restricted permissions, traps, atomic replacement where suitable and dry-run support for mutating work; make parallel runs safe where needed.
4. Run syntax checking and ShellCheck when available, test success and failure cases in a temporary directory, rerun twice and compare resulting state.

## Success criteria (measurable)

- [ ] Syntax and available lint checks pass or findings are documented.
- [ ] Invalid inputs and failed commands return nonzero without unintended modifications.
- [ ] A second run produces no duplicate resources; dry run preserves state.

## Guardrails

- Avoid interpolating untrusted strings into shell commands; never execute destructive globbing or remote scripts without review; do not print secret values.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://www.gnu.org/software/bash/manual/bash.html
- https://github.com/koalaman/shellcheck
