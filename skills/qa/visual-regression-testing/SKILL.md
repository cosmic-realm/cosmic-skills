---
name: visual-regression-testing
description: Creates controlled screenshot baselines, visual comparisons and review procedures for unintended UI changes. Use when detecting visual regressions in representative rendered states. Do not use when creating a new visual design or asserting general business behavior.
---

# Visual Regression Testing

## Activation

Activate when detecting visual regressions in representative rendered states.

Positive example: "Create stable comparison baselines for light and dark CRM dashboards and component error states."

Also applicable: "Investigate screenshot differences introduced by a CSS change and document approved baseline updates."

## When not to use

- Route "Design a new dashboard visual identity and layout." to `frontend-design`.
- Route "Verify functional compatibility across different browser engines." to `cross-browser-testing`.

## Workflow

1. Select meaningful pages and component states, viewport, theme, locale, browser, OS, fonts and deterministic test data; identify dynamic regions.
2. Capture baselines from a reviewed build in a controlled rendering environment; freeze clocks, animations or data only as appropriate to the behavior.
3. Compare with equivalent runtime parameters and documented threshold; mask only genuinely volatile regions with reasons and preserve important controls or content.
4. Inspect diff, baseline and current screenshot at useful scale; classify expected design changes, real regressions and environmental noise.
5. Update approved baselines deliberately with review evidence and retain failure artifacts; run functional and accessibility tests separately.

## Success criteria (measurable)

- [ ] Baseline provenance and capture environment are recorded and repeatable.
- [ ] Unexpected differences fail the comparison and approved changes link to the intended design change.
- [ ] Representative themes and states are checked without masking meaningful content.

## Guardrails

- Do not automatically accept every snapshot change, use excessive tolerances or claim a pixel match proves functional or accessibility correctness.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://playwright.dev/docs/test-snapshots
- https://storybook.js.org/docs
