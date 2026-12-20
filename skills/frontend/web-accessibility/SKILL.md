---
name: web-accessibility
description: Implements and audits accessible interaction, semantics, focus, contrast and WCAG criteria. Use when repairing keyboard or assistive technology barriers or reviewing conformance. Do not use when the main task is visual design or basic markup unrelated to accessibility.
---

# Web Accessibility

## Activation

Activate when repairing keyboard or assistive technology barriers or reviewing conformance.

Positive example: "Audit an enterprise modal, navigation and form against applicable WCAG 2.2 AA criteria."

Also applicable: "Make a keyboard-only workflow usable with predictable focus and meaningful status announcements."

## When not to use

- Route "Choose a visual hierarchy and palette for a redesigned landing page." to `frontend-design`.
- Route "Restructure a static article using semantic HTML elements." to `html-engineering`.

## Workflow

1. Identify target conformance level, critical journeys and relevant criteria; inspect rendered DOM, accessibility tree and interactive states.
2. Prefer native controls and semantics; for custom widgets implement the matching ARIA pattern including labels, relationships, keyboard behavior and focus management.
3. Verify focus visibility, reading and tab order, contrast, zoom and reflow, error association, status announcements and reduced motion where applicable.
4. Use an automated accessibility scan alongside manual keyboard and representative screen-reader checks; distinguish failures, false positives and untested criteria.
5. Record criteria, affected states, device or assistive technology and remediation evidence; avoid claiming full conformance from partial coverage.

## Success criteria (measurable)

- [ ] Critical journeys work by keyboard with visible focus, no unintended traps and correct focus restoration.
- [ ] Applicable AA contrast, name-role-value and reflow criteria are checked with evidence.
- [ ] Automated scan has no unresolved confirmed violations in scope and manual checks are documented.

## Guardrails

- Do not remove focus outlines without an equivalent indicator, rely on color alone or add ARIA that contradicts native behavior.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://www.w3.org/TR/wcag22/
- https://www.w3.org/WAI/ARIA/apg/patterns/
