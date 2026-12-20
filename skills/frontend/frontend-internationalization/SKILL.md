---
name: frontend-internationalization
description: Implements locale-aware messages, formatting, pluralization, direction and timezone behavior. Use when introducing translations or fixing multilingual and regional frontend presentation. Do not use when the primary task is backend monetary calculation or isolated CSS layout.
---

# Frontend Internationalization

## Activation

Activate when introducing translations or fixing multilingual and regional frontend presentation.

Positive example: "Localize a SaaS dashboard for English and Hindi while formatting currencies and dates correctly."

Also applicable: "Repair RTL layout and locale-specific pluralization and fallback behavior."

## When not to use

- Route "Design accurate monetary arithmetic and database transaction handling." to `transaction-design`.
- Route "Fix a responsive grid layout unrelated to language or locale." to `css-engineering`.

## Workflow

1. Identify supported languages, fallback rules, locale negotiation, writing direction and timezone requirements; inspect the existing translation library.
2. Externalize user-visible messages with stable keys; avoid concatenating translatable phrases and use plural and interpolation APIs appropriate to the language.
3. Use locale-aware Intl formatters for dates, numbers and currency; separate stored canonical values from display formatting and specify timezone explicitly where relevant.
4. Set document language and direction, use logical layout properties and verify long translations, mixed-direction text and accessible labels.
5. Test multiple locales, plural cases, fallback, locale switch, timezone boundaries and SSR hydration when applicable.

## Success criteria (measurable)

- [ ] Representative supported locales render complete messages with documented fallbacks and correct locale formatting.
- [ ] RTL or long-text cases preserve usable controls and reading order.
- [ ] Locale and timezone boundary tests pass without unintended changes to canonical data.

## Guardrails

- Do not machine-translate sensitive or regulated content without appropriate review, infer currency from language alone or change underlying monetary values during display.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
