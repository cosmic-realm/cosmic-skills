---
name: frontend-performance
description: Measures and optimizes browser loading, interaction latency, rendering and resource budgets. Use when profiling frontend performance or addressing Core Web Vitals and bundle regressions. Do not use when the task is backend execution profiling or configuring a build without measured performance issues.
---

# Frontend Performance

## Activation

Activate when profiling frontend performance or addressing Core Web Vitals and bundle regressions.

Positive example: "Profile a slow SaaS dashboard and improve interaction latency and loading without changing behavior."

Also applicable: "Investigate poor LCP and layout shifts on a public Next.js page."

## When not to use

- Route "Optimize slow Java database request execution on the backend." to `backend-performance-profiling`.
- Route "Fix a bundler alias and public asset path." to `frontend-build-tooling`.

## Workflow

1. Collect representative route, device, network and workload baselines using field metrics where available and repeatable lab traces; distinguish actual bottlenecks.
2. Audit request waterfalls, bundle composition, render commits, long tasks, media and layout shifts; prioritize by measured impact.
3. Apply targeted changes such as critical resource prioritization, appropriate code splitting, stable image dimensions, fewer unnecessary renders or virtualization.
4. Preserve behavior and accessibility, avoid unmeasured blanket memoization and use framework-version-specific recommendations only after checking docs.
5. Repeat the same benchmark and regression tests; report before/after values and limits. For field Web Vitals, assess p75 on mobile and desktop separately with targets LCP 2.5 s, INP 200 ms and CLS 0.1 or better.

## Success criteria (measurable)

- [ ] Before and after measurements use documented comparable conditions and demonstrate the targeted effect or explain why not.
- [ ] Critical journey behavior and accessibility regression checks pass.
- [ ] Web Vitals or a relevant performance budget is recorded; lab-only evidence is labeled and field data gaps are explicit.

## Guardrails

- Do not promise a universal score, hide work from measurement, report synthetic scores as real-user data or sacrifice accessibility to improve a metric.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://web.dev/articles/vitals
- https://nextjs.org/docs/app/guides/production-checklist
- https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md
