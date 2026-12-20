---
name: frontend-design
description: Designs purposeful interfaces from user tasks, content hierarchy, visual composition and interaction requirements. Use when creating or revising product UI or a responsive visual direction. Do not use when the main goal is correcting layout mechanics or building reusable token infrastructure.
---

# Frontend Design

## Activation

Activate when creating or revising product UI or a responsive visual direction.

Positive example: "Design an original light and dark CRM dashboard for sprint planning and customer workflows."

Also applicable: "Turn a vague landing-page brief into clear content hierarchy and responsive interface states."

## When not to use

- Route "Repair a flex layout that clips content at narrow widths." to `css-engineering`.
- Route "Document shared tokens and component variants across multiple products." to `design-system-engineering`.

## Workflow

1. Identify audience, key actions, constraints, content, brand assets and existing product language; prioritize the real user journey.
2. Sketch information hierarchy and layout for narrow and wide screens; select restrained typography, spacing, color and imagery that suit the product context.
3. Define actionable navigation and realistic content; design empty, pending, error, success and disabled states where relevant.
4. Implement with existing components and tokens; ensure keyboard use, contrast, readable text and responsive behavior; use licensed or user-supplied assets.
5. Review actual rendered screens in representative sizes and themes against the brief, user tasks and accessibility requirements; refine the design using concrete findings.

## Success criteria (measurable)

- [ ] Primary tasks and actions are visible in representative rendered screens and navigation is consistent.
- [ ] Applicable loading, empty, failure and success states have usable designs and interactions.
- [ ] Responsive and theme checks show readable content, adequate contrast and no unintended clipping.

## Guardrails

- Do not reproduce proprietary interfaces pixel-for-pixel without permission, invent customer data or use decorative filler that obscures tasks.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://www.w3.org/WAI/standards-guidelines/wcag/
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
- https://react.dev/learn/thinking-in-react
