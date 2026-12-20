---
name: docs-source-verification
description: Verifies technical decisions against current official documentation and version-specific release notes. Use when APIs, framework versions, security guidance, or cloud behaviour may have changed. Do not use when the task is general product planning or tasks with no external/version-sensitive claims.
---

# Docs Source Verification

## Activation
Prefer official, version-matched sources; distinguish documented facts from recommendations.

Positive example: “Confirm the current Spring Boot version supports a configuration property before changing production settings.”

## When not to use
- Do not activate for a task that does not depend on a version-sensitive technical claim.
- Do not activate to design the whole feature; use spec-driven-planning.

## Workflow
1. Identify exact product, version, runtime, and deployment environment.
2. Search official documentation, API references, standards, and release notes first.
3. Confirm examples match the project's version; inspect deprecation and migration notes.
4. Use source code or tests when documentation is ambiguous.
5. For security guidance, prefer OWASP, standards bodies, and vendor security docs.
6. Record URL, title, version/date if shown, and what claim it supports.
7. Cross-check high-impact or surprising claims with a second authoritative source.
8. Avoid relying on SEO blogs, copied snippets, or unmaintained Stack Overflow answers as the sole source.
9. Mark unknowns and recommend a proof-of-concept where sources do not settle the question.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Version and date context are clear.
- [ ] Official source backs implementation-specific claims.
- [ ] Release notes checked for breaking changes.
- [ ] Security recommendations cite authoritative guidance.
- [ ] Unsupported claims are labelled uncertain.

## Guardrails
Do not assume a search snippet is the full documentation. Do not present an old tutorial as current. Do not confuse preview/snapshot features with stable releases.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.spring.io/spring-boot/reference/
- https://dev.mysql.com/doc/
- https://redis.io/docs/latest/
- https://cheatsheetseries.owasp.org/
