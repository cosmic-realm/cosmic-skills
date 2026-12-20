---
name: data-quality-engineering
description: Defines and executes dataset quality checks, reconciliation and exception handling across pipeline boundaries. Use when validating analytics or pipeline datasets for completeness, freshness and correctness. Do not use when testing application database transaction integrity or observing pipeline runtime health.
---

# Data Quality Engineering

## Activation

Activate when validating analytics or pipeline datasets for completeness, freshness and correctness.

Positive example: "Define quality gates for daily order analytics including uniqueness and reconciliation."

Also applicable: "Investigate a dataset completeness failure after an ingestion run."

## When not to use

- Route "Test relational database constraints for a Spring feature." to `database-integrity-testing`.
- Route "Create pipeline freshness and lineage monitoring." to `data-observability-lineage`.

## Workflow

1. Define dataset grain, owners, consumers, source of truth, business invariants, expected freshness and acceptable exceptions.
2. Specify checks for schema, completeness, uniqueness, valid ranges, referential/domain rules, distribution and reconciliation; choose meaningful thresholds and distinguish hard gates from warnings.
3. Implement versioned rules using existing framework, synthetic fixtures, bounded queries and privacy-preserving reports; define quarantine, escalation and replay without masking invalid data.
4. Test expected pass/fail and boundary fixtures, run approved checks and reconcile counts/aggregates; document failed checks, exception approvals and remediation evidence.

## Success criteria (measurable)

- [ ] Each check has rule, threshold, scope and owner.
- [ ] Synthetic positive/negative fixtures verify detection behavior.
- [ ] Quality reports distinguish failures, missing data and authorized exceptions.

## Guardrails

- Never fabricate passing data, silently discard invalid records or move sensitive rows into unapproved quarantine; do not claim quality beyond measured checks.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.greatexpectations.io/docs/core/define_expectations/create_an_expectation/
- https://docs.getdbt.com/docs/build/data-tests
