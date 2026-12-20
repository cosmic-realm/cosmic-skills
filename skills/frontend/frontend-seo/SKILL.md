---
name: frontend-seo
description: Implements discoverability metadata, crawlable rendering, canonical URLs, indexing controls and valid structured data. Use when improving search engine visibility for public frontend pages. Do not use when the task is private dashboard rendering or general runtime optimization.
---

# Frontend SEO

## Activation

Activate when improving search engine visibility for public frontend pages.

Positive example: "Improve public product page indexing with canonical URLs and rendered metadata."

Also applicable: "Audit a public Next.js marketing site for duplicate URLs and inaccessible content."

## When not to use

- Route "Choose rendering behavior for personalized authenticated dashboards." to `frontend-rendering`.
- Route "Profile large layout shifts and slow interaction latency." to `frontend-performance`.

## Workflow

1. Identify publicly indexable routes, canonical origin, index policy, duplicates and actual rendered content; exclude private application areas.
2. Ensure meaningful document titles, descriptions, logical headings, descriptive links and appropriate status or redirects; verify server-rendered HTML where needed.
3. Specify canonical URLs and sitemap entries for intended public pages; set indexing directives deliberately and distinguish crawling from access control.
4. Use structured data only for accurate, visible eligible content; verify the framework's supported metadata APIs and the installed version.
5. Inspect rendered HTML, status, canonical and directives; run applicable validation and document limitations of indexing outcomes.

## Success criteria (measurable)

- [ ] Representative public routes expose correct titles, canonical URLs and intended HTTP and indexing behavior.
- [ ] Structured data, if used, passes applicable validators and matches visible content.
- [ ] Private or restricted resources remain protected by authorization and are excluded from public sitemap entries.

## Guardrails

- Do not promise search rankings, expose private routes, fabricate structured data or rely on robots directives for confidentiality.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://nextjs.org/docs/app/guides/production-checklist
