---
name: backend-architecture
description: Designs maintainable Java backend architecture, module boundaries, dependency direction, and production trade-offs. Use when creating or refactoring backend services, modules, or system boundaries. Do not use when the task is single-defect debugging or end-to-end distributed system design.
---

# Backend Architecture

## Activation
Establish constraints before choosing patterns.

Positive example: “Refactor a growing Spring application into clear modules with dependency boundaries.”

## When not to use
- Do not activate for fixing one reproducible production bug; use debugging-root-cause.
- Do not activate for designing a full distributed system from requirements; use system-design.

## Workflow
1. Read the existing project structure, build files, deployment topology, and tests before proposing a design.
2. Clarify functional requirements, quality attributes, scale assumptions, data ownership, consistency needs, and operational constraints. Record assumptions explicitly.
3. Prefer the smallest architecture that satisfies the constraints. For a new SaaS product, evaluate a modular monolith before microservices.
4. Define module boundaries around business capabilities and ownership, not technical layers alone. Keep domain rules independent of web, persistence, and external provider details.
5. Define inbound and outbound ports or interfaces where they create real isolation; avoid abstraction for its own sake.
6. Document synchronous calls, asynchronous events, transaction boundaries, failure modes, and data ownership.
7. Identify cross-cutting concerns: authentication, tenant context, observability, configuration, secrets, migrations, and resilience.
8. Create an architecture decision record for consequential choices, including alternatives and reversal cost.
9. Implement one vertical slice, test its boundary, then expand incrementally.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Dependencies point inward; domain logic does not depend on controllers or ORM details.
- [ ] Each module owns its data and public API.
- [ ] Transactions have explicit boundaries.
- [ ] No hidden cross-module repository access.
- [ ] Architecture matches actual deployment and team capacity.
- [ ] ADRs explain choices that are expensive to reverse.

## Guardrails
Do not split into microservices just because the product is called SaaS. Do not introduce event sourcing, CQRS, Kafka, or distributed transactions without a concrete requirement. Do not use diagrams as a substitute for executable tests of module boundaries.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.spring.io/spring-modulith/reference/
- https://martinfowler.com/articles/modular-monolith.html
