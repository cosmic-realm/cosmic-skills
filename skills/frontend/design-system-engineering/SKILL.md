---
name: design-system-engineering
description: Creates design tokens, component contracts, variants, documentation and consistency checks for reusable UI. Use when establishing or extending a shared design system across screens. Do not use when designing one product page or fixing a single layout.
---

# Design System Engineering

## Activation

Activate when establishing or extending a shared design system across screens.

Positive example: "Build a reusable component system with semantic tokens, light and dark themes and documented button variants."

Also applicable: "Consolidate inconsistent form controls into accessible documented components."

## When not to use

- Route "Design a new SaaS product page around user workflows." to `frontend-design`.
- Route "Repair Tailwind utility detection and media variants." to `tailwindcss-engineering`.

## Workflow

1. Inventory existing tokens, components, variants and design conventions; identify duplication and required accessibility behavior.
2. Define semantic color, typography, spacing and motion tokens with theme mappings; expose a small stable component API and valid variant combinations.
3. Implement accessible defaults and state variants while separating appearance from product logic; avoid breaking consumers without migration guidance.
4. Document representative states through Storybook or the existing component catalog with examples, usage restrictions and relevant interaction tests.
5. Run component tests and catalog build; review light and dark themes, keyboard, responsive and edge states; document changes and compatibility.

## Success criteria (measurable)

- [ ] Shared components consume documented tokens and theme variants with no unexplained duplicated constants.
- [ ] Component catalog covers default, interactive, disabled and applicable error or loading states.
- [ ] Representative component tests and accessibility checks pass and breaking changes have a migration note.

## Guardrails

- Do not create a second parallel design system, duplicate framework-specific utilities unnecessarily or claim visual consistency without rendered review.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://storybook.js.org/docs
- https://tailwindcss.com/docs/theme
- https://www.w3.org/WAI/ARIA/apg/patterns/
