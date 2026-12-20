---
name: sre-incident-response
description: Coordinate impact assessment and recovery. Use when an active outage needs mitigation. Do not use when planning a resilience drill.
---

# SRE Incident Response

## Activation

Positive example: Triage a live checkout outage and prepare a status update.

## When not to use

- Do not activate for “Plan a staging fault test.”
- Do not activate for “Review a historical bug.”

## Workflow

1. Record start time, affected cohorts, user-visible symptoms and current incident owner.
2. Assign coordination, operations and communications. Choose a reversible mitigation with a rollback trigger.
3. Check recovery over an agreed window and draft an evidence-based timeline and follow-ups.

## Success criteria (measurable)

- [ ] Impact estimate includes timestamp and source.
- [ ] Recovery window meets service targets or incident remains open.
- [ ] Each follow-up has an owner and due date.

## Guardrails

Keep hypotheses separate from confirmed facts. Obtain approval before external updates. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://sre.google/sre-book/managing-incidents/
