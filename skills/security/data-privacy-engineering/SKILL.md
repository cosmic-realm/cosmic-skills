---
name: data-privacy-engineering
description: Designs application data minimization, classification, retention, redaction and deletion workflows. Use when implementing privacy-sensitive data lifecycle controls in applications. Do not use when choosing cryptographic algorithms or designing test data.
---

# Data Privacy Engineering

## Activation

Activate when implementing privacy-sensitive data lifecycle controls in applications.

Positive example: "Design the data deletion workflow for a SaaS customer export feature."

Also applicable: "Review sensitive data collection and retention in application telemetry."

## When not to use

- Route "Choose a KMS encryption design." to `cryptography-key-management`.
- Route "Generate synthetic data for a QA suite." to `test-data-management`.

## Workflow

1. Inventory personal and sensitive data, purposes, collection points, recipients, retention and access roles; identify policy owner and unresolved jurisdiction-specific requirements.
2. Minimize collection and exposure, specify masking and purpose-scoped access, map derived stores, logs, analytics, caches and backups; distinguish anonymization from pseudonymization.
3. Define retention and deletion workflows with explicit handling of asynchronous propagation, permitted holds and backup limitations; add audit without exposing identifiers or deleted values.
4. Test synthetic subject data through collection, export, redaction and deletion; verify access and retained exceptions; route legal interpretation and contested policy to appropriate human experts.

## Success criteria (measurable)

- [ ] Data flow inventory identifies purpose, fields, recipient and retention owner.
- [ ] Synthetic lifecycle tests demonstrate expected deletion/redaction and access restrictions.
- [ ] Exceptions, backup retention and unresolved policy requirements are documented.

## Guardrails

- Never transmit real personal data to unapproved services, expose customer records in test artifacts, or claim legal compliance from engineering checks alone.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.nist.gov/privacy-framework
- https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
