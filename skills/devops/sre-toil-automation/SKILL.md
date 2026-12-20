---
name: sre-toil-automation
description: Identifies repetitive operational work and designs safe, auditable remediation automation with outcome measurement. Use when reducing recurring manual operations or automating a known recovery runbook. Do not use when responding to an active incident or writing a standalone shell script.
---

# SRE Toil Automation

## Activation

Activate when reducing recurring manual operations or automating a known recovery runbook.

Positive example: "Automate recurring queue cleanup with dry-run, scope limits and approval gates."

Also applicable: "Prioritize manual operations and track time saved by automating approved runbooks."

## When not to use

- Route "Coordinate an active outage." to `sre-incident-response`.
- Route "Implement a standalone portable shell utility." to `shell-automation`.

## Workflow

1. Inventory recurring operational tasks, frequency, time, failure modes and human judgment; prioritize by time cost, risk and repeatability.
2. Convert a known runbook into bounded preconditions, idempotent steps, limits, timeout, explicit stop and rollback; keep human review for ambiguous cases.
3. Use scoped identity, dry run, audit and manual override; test no-op, duplicate, partial failure and unauthorized target behavior in sandbox.
4. Measure manual minutes and error rate against baseline, review false remediation and postmortem actions, and assign ownership of upkeep and retirement.

## Success criteria (measurable)

- [ ] Toil baseline and expected outcome are recorded with owner.
- [ ] Dry-run, duplicate execution and partial-failure tests demonstrate bounded behavior.
- [ ] Audit and approval evidence plus post-deployment measurement plan exist.

## Guardrails

- Never let uncertain telemetry trigger uncontrolled production remediation; do not automate destructive actions without explicit review and limits.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://sre.google/workbook/eliminating-toil/
- https://sre.google/sre-book/eliminating-toil/
- https://sre.google/workbook/postmortem-culture/
