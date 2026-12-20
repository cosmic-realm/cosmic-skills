---
name: css-engineering
description: Implements and diagnoses CSS layout, cascade, responsive sizing and browser styling. Use when repairing overflow, alignment, stacking, media queries or responsive layouts. Do not use when the issue is Tailwind configuration or product visual design.
---

# CSS Engineering

## Activation

Activate when repairing overflow, alignment, stacking, media queries or responsive layouts.

Positive example: "Make a sprint board adapt to narrow and wide viewports without clipping controls."

Also applicable: "Repair a sticky header and overlapping sidebar using CSS layout."

## When not to use

- Route "Configure Tailwind theme variables and utility detection." to `tailwindcss-engineering`.
- Route "Develop a distinctive visual direction for a new product landing page." to `frontend-design`.

## Workflow

1. Inspect computed styles, containing blocks, layout constraints, writing mode and target browser support.
2. Select Grid for two-dimensional alignment or Flexbox for one-dimensional flow; use intrinsic sizing, minmax, wrapping and logical properties where appropriate.
3. Check cascade, specificity, inheritance and stacking contexts before adding overrides; keep styles scoped using existing conventions.
4. Use content-driven breakpoints and fluid media; honor reduced motion and zoom; preserve visual and keyboard order.
5. Verify narrow and wide viewports, long text, zoom and component states in the actual browser; capture before/after evidence.

## Success criteria (measurable)

- [ ] No unintended page-level horizontal overflow across the agreed viewport matrix, with documented exceptions for intended scrolling regions.
- [ ] Relevant controls remain usable at 200 percent zoom and long labels do not hide actions.
- [ ] Computed layout and stacking behavior match the intended state without unexplained specificity hacks.

## Guardrails

- Avoid blanket overflow hidden, absolute positioning of entire layouts, excessive important declarations or disabling user zoom.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
- https://www.w3.org/TR/wcag22/
