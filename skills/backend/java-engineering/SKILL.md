---
name: java-engineering
description: Applies modern Java language, concurrency, collections, JVM, and maintainability practices. Use when writing, reviewing, or optimizing Java application code. Do not use when the task is Spring framework configuration or ORM persistence mapping.
---

# Java Engineering

## Activation
Follow the language and runtime version already declared by the project.

Positive example: “Refactor Java concurrency and collection code while preserving behavior and improving maintainability.”

## When not to use
- Do not activate for Spring Boot Actuator, configuration, or bean lifecycle concerns; use spring-boot-engineering.
- Do not activate for Hibernate entity mapping and fetch plans; use spring-data-jpa.

## Workflow
1. Inspect `pom.xml` or `build.gradle`, toolchain, compiler release, and CI JDK. Never assume the newest language feature is available.
2. Prefer clear, immutable data modelling where practical; use records for suitable data carriers and sealed types only when they clarify a closed domain.
3. Use generics and collection interfaces correctly. Choose data structures based on operation complexity and memory, not habit.
4. Use streams for clear transformations, not for complicated control flow or side effects.
5. Handle nullability deliberately; validate at boundaries and use Optional primarily for return values where it improves clarity.
6. For concurrency, identify shared mutable state, visibility, cancellation, timeouts, and executor lifecycle. Prefer established concurrency primitives over hand-built synchronization.
7. For virtual threads, verify runtime support and blocking-call characteristics; do not assume they make CPU-bound code faster.
8. Profile before optimizing. Inspect allocation, GC, lock contention, and CPU with representative workloads.
9. Add tests for boundary values, exceptional paths, and concurrency invariants.

- Prefer the existing Maven or Gradle wrapper; check wrapper distribution provenance and toolchain. Inspect effective POM or dependency graph, use dependency management/locking where supported, and run the project-defined verify/check lifecycle. Do not bypass tests to hide dependency conflicts.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Compiler and runtime versions match CI and production.
- [ ] No unsafe shared mutable state or swallowed exceptions.
- [ ] Resources are closed with try-with-resources.
- [ ] Thread pools and executors have bounded capacity and lifecycle.
- [ ] Performance claims have profiler or benchmark evidence.

## Guardrails
Avoid premature micro-optimizations, parallel streams on request paths, unbounded executors, catching `Throwable`, and blocking the common ForkJoinPool. Keep framework code and domain logic distinguishable.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.oracle.com/en/java/
- https://dev.java/learn/
- https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
- https://docs.gradle.org/current/userguide/dependency_locking.html
