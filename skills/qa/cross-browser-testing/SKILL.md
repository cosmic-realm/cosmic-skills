---
name: cross-browser-testing
description: Plans and executes browser, viewport and device compatibility checks for real user journeys. Use when verifying behavior across supported browser engines or web device configurations. Do not use when comparing screenshot baselines or fixing one known CSS bug.
---

# Cross-Browser Testing

## Activation

Activate when verifying behavior across supported browser engines or web device configurations.

Positive example: "Verify CRM forms, file downloads and navigation on Chromium, Firefox and WebKit."

Also applicable: "Build a risk-based mobile and desktop browser matrix for a SaaS portal."

## When not to use

- Route "Compare screenshot baselines under a fixed rendering environment." to `visual-regression-testing`.
- Route "Repair a specific overflowing grid with CSS changes." to `css-engineering`.

## Workflow

1. Identify supported browsers, OS versions, device constraints and usage evidence; distinguish engine emulation from actual device and browser testing.
2. Select a minimal risk-based matrix of critical workflows, viewport classes and interactions; include relevant keyboard, touch and orientation cases.
3. Configure independent runner projects with consistent fixture data and versioned browser binaries; verify actual branded browsers or devices when required.
4. Exercise navigation, forms, media, downloads, storage and relevant locale or accessibility behavior; capture engine-specific logs and reproducible failures.
5. Report pass, fail, skipped and untested combinations, known emulation differences and risk-based follow-up; do not generalize beyond the tested matrix.

## Success criteria (measurable)

- [ ] Documented browser matrix covers agreed critical journeys with recorded versions and results.
- [ ] Compatibility failures include reproducible engine and viewport details.
- [ ] Emulated versus real device coverage and untested combinations are explicitly distinguished.

## Guardrails

- Do not claim emulated mobile coverage equals native device testing or disable browser protections to pass a test.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://playwright.dev/docs/test-projects
- https://playwright.dev/docs/best-practices
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
