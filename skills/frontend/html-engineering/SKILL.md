---
name: html-engineering
description: Builds semantic web markup, native controls, document structure and responsive media. Use when implementing or reviewing HTML elements, landmarks or document semantics. Do not use when the primary task is CSS layout or interactive accessibility remediation.
---

# HTML Engineering

## Activation

Activate when implementing or reviewing HTML elements, landmarks or document semantics.

Positive example: "Replace the CRM screen's clickable divs with meaningful native controls and logical page landmarks."

Also applicable: "Build a semantic report page with headings, tables and responsive images."

## When not to use

- Route "Fix a dashboard grid that overflows at mobile widths." to `css-engineering`.
- Route "Audit modal focus behavior against WCAG 2.2." to `web-accessibility`.

## Workflow

1. Inspect the rendered DOM, language, title, heading hierarchy and interaction needs; compare actual elements with their intended semantics.
2. Use landmarks and descriptive headings; choose links for navigation, buttons for actions, labeled inputs and tables for genuinely tabular data.
3. Use native form semantics, fieldsets and legends; associate labels and instructions; preserve keyboard behavior without custom event emulation.
4. Provide meaningful alternative text or empty alt for decorative images, explicit dimensions where appropriate, and responsive source selection for media.
5. Inspect the rendered DOM and validate representative pages, keyboard traversal and browser console warnings; report invalid nesting and remaining accessibility risks.

## Success criteria (measurable)

- [ ] All actionable controls have programmatic names and correct link or button semantics.
- [ ] Heading and landmark structure is coherent and relevant HTML validation errors are fixed.
- [ ] Representative page works with keyboard activation and images have appropriate alternative text.

## Guardrails

- Do not introduce raw HTML from untrusted input; route sanitization to frontend-security. Do not add ARIA that contradicts native semantics.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements
- https://www.w3.org/WAI/ARIA/apg/patterns/
