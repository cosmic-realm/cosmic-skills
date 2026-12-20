---
name: frontend-forms
description: Implements accessible forms, field arrays, validation, submission, server-error mapping and unsaved drafts. Use when designing or fixing frontend form interactions and validation states. Do not use when implementing backend validation rules or generic network transport.
---

# Frontend Forms

## Activation

Activate when designing or fixing frontend form interactions and validation states.

Positive example: "Build a multi-step SaaS onboarding form with field errors, submission progress and draft preservation."

Also applicable: "Fix a dynamic invoice form that submits twice and loses server validation errors."

## When not to use

- Route "Build the low-level client for submit and error normalization." to `frontend-api-integration`.
- Route "Audit keyboard focus and announcements across an existing application." to `web-accessibility`.

## Workflow

1. Inspect the domain contract, form library version, field defaults, constraints and submission lifecycle; identify dependent and conditional fields.
2. Use native input types and labels where possible; keep a single source of truth for field values and validate on appropriate interaction or submit.
3. Validate against a schema or explicit constraints; map server field errors and general failures, preserve user input and direct focus to meaningful error feedback.
4. Handle pending, duplicate submits, success, cancel and dirty navigation; use an idempotency contract for consequential duplicate requests where supported.
5. Test valid and invalid data, dynamic fields, server errors, keyboard interaction and retries; ensure authoritative server validation remains.

## Success criteria (measurable)

- [ ] Invalid fields are identified with associated text and errors can be navigated by keyboard.
- [ ] One user action causes at most one pending submission in regression tests and failures preserve recoverable input.
- [ ] Client and server validation disagreement is handled with safe feedback; success and reset behavior are verified.

## Guardrails

- Do not rely on client validation for authorization or security, persist sensitive draft fields without approval or log raw submission data.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation
- https://www.w3.org/WAI/ARIA/apg/patterns/
