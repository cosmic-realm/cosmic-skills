---
name: tailwindcss-engineering
description: Implements Tailwind utilities, theme tokens, responsive variants and class generation. Use when styling with Tailwind or diagnosing its generated CSS, theme or version migration. Do not use when raw CSS layout or overall visual design is the primary concern.
---

# Tailwind CSS Engineering

## Activation

Activate when styling with Tailwind or diagnosing its generated CSS, theme or version migration.

Positive example: "Configure light and dark themes and repair missing dynamic classes in a Tailwind project."

Also applicable: "Make a responsive navigation component using the installed Tailwind version's utilities."

## When not to use

- Route "Diagnose a CSS containing block and z-index issue in a plain stylesheet." to `css-engineering`.
- Route "Define cross-component tokens, variants and Storybook documentation." to `design-system-engineering`.

## Workflow

1. Identify Tailwind major version, integration plugin, source scanning and theme setup; consult the matching docs before applying syntax.
2. Use existing semantic tokens and deliberate responsive, focus, hover and dark variants; preserve reduced motion preferences.
3. Represent variable utility sets with explicit complete class strings or version-appropriate source declarations; avoid unbounded generated classes.
4. Extract repeated component variants only when they share behavior; use CSS for patterns utilities cannot express clearly.
5. Run the production CSS build, inspect computed styles across supported widths, themes and focus states; compare generated bundles.

## Success criteria (measurable)

- [ ] Required styles are present in the production CSS and no classes disappear through source detection.
- [ ] Light and dark themes and breakpoint variants render with usable text and focus contrast.
- [ ] Build passes with no unexplained version-migration warnings or duplicate theme definitions.

## Guardrails

- Do not mix v3 config assumptions with v4 CSS directives without checking migration requirements or make a project-wide upgrade without scope.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://tailwindcss.com/docs/upgrade-guide
- https://tailwindcss.com/docs/theme
- https://tailwindcss.com/docs/responsive-design
- https://tailwindcss.com/docs/dark-mode
