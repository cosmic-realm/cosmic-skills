---
name: accessibility-testing
description: Designs and executes accessibility regression checks using automated scanning and manual assistive-technology scenarios. Use when validating accessibility of rendered product journeys with test evidence. Do not use when implementing accessibility fixes or choosing visual design.
---

# Accessibility Testing

## Activation

Activate when validating accessibility of rendered product journeys with test evidence.

Positive example: "Create axe, keyboard and screen-reader regression checks for a CRM onboarding form and modal."

Also applicable: "Verify a dialog restores focus and that status updates are announced after a recorded fix."

## When not to use

- Route "Implement correct accessible semantics and repair a modal's focus management." to `web-accessibility`.
- Route "Compare screenshots for unintended layout changes." to `visual-regression-testing`.

## Workflow

1. Identify applicable WCAG version and conformance target, representative pages and UI states, and assistive technologies or devices in scope.
2. Establish a reproducible test build and data; run a version-matched automated scan such as axe on relevant interactive states, recording rule and affected node.
3. Manually exercise keyboard navigation, focus order and restoration, labels and errors, zoom and reflow, color and status announcements, and selected screen-reader flows.
4. Confirm automated findings against actual criteria, record false positives or limitations, and create focused regression assertions where reliable.
5. Produce evidence by criterion and state, including untested cases; retest fixes without claiming conformance solely from automation.

## Success criteria (measurable)

- [ ] Each critical journey has recorded automated and applicable manual checks.
- [ ] Verified issues include applicable criterion, reproduction and affected state, with false-positive decisions documented.
- [ ] Regression evidence demonstrates relevant keyboard, focus or assistive-technology behavior and remaining gaps are visible.

## Guardrails

- Do not claim complete WCAG compliance from scans alone, omit disabled or error states without explanation or expose personal data in accessibility artifacts.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://www.w3.org/TR/WCAG22/
- https://www.w3.org/WAI/test-evaluate/
- https://playwright.dev/docs/accessibility-testing
