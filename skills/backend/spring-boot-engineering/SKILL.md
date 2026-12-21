---
name: spring-boot-engineering
description: Builds and reviews Spring Boot services using supported project versions, configuration, dependency injection, Actuator, and production conventions. Use for Spring Boot application implementation or upgrades. Do not use when the task is core Java language questions or dedicated Spring Security configuration.
---

# Spring Boot Engineering

## Activation
Inspect the project version first; Spring Boot 3.x and 4.x differ in APIs and dependencies.

Positive example: “Build a Spring Boot service with validated configuration, constructor injection, Actuator, and health probes.”

## When not to use
- Do not activate for general Java language or concurrency questions; use java-engineering.
- Do not activate for Spring Security filter-chain and authorization policy work; use spring-security-engineering.

## Workflow
1. Read the parent/plugin version, Java toolchain, dependency management, starters, and Spring documentation matching the project's exact major/minor line.
2. Keep configuration externalized. Use typed `@ConfigurationProperties` for grouped settings and validate required values at startup.
3. Prefer constructor injection and explicit bean boundaries. Avoid field injection and service-locator patterns.
4. Keep controllers thin: request validation, application service invocation, response mapping. Put business rules in application/domain layers.
5. Use Actuator intentionally. Expose only necessary endpoints and protect management interfaces separately.
6. Separate liveness from readiness. A liveness probe should not fail merely because a downstream database is temporarily unavailable.
7. Use profiles for environment-specific configuration, not as a substitute for secret management.
8. Add graceful shutdown, sensible timeouts, structured logs, metrics, traces, and health checks.
9. Verify startup, configuration binding, test slices, integration tests, and packaged artifact in CI.

## Success criteria (measurable)
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Exact Spring Boot version documented.
- [ ] No secrets committed or logged.
- [ ] Constructor injection used.
- [ ] Validation and error handling are consistent.
- [ ] Actuator exposure is restricted.
- [ ] Readiness/liveness reflect intended semantics.
- [ ] Dependency versions come from supported BOMs where possible.

## Guardrails
Do not copy examples from a different Spring major version without checking migration notes. Do not expose all Actuator endpoints publicly. Do not treat a green local startup as evidence of production readiness.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://docs.spring.io/spring-boot/reference/
- https://docs.spring.io/spring-boot/system-requirements.html
