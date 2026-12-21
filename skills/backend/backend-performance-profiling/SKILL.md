---
name: backend-performance-profiling
description: Profiles Java backend CPU, memory, GC, threads, database access and latency using reproducible load and measurement. Use when investigating slow or resource-heavy services. Do not use when the task is isolated SQL query tuning or LLM token-cost optimization.
---

# Backend Performance Profiling

## Activation
Measure a representative workload and identify the bottleneck before optimizing.

Positive example: “A Java service has high p95 latency and memory pressure; identify the bottleneck with measurements.”

## When not to use
- Do not activate for tuning one known slow SQL query; use mysql-query-optimization.
- Do not activate for reducing LLM prompt tokens; use ai-token-optimization.

## Workflow
1. Define workload, environment, dataset, JVM version/options, warmup and measurement window.
2. Establish baseline throughput, p50/p95/p99 latency, error rate, CPU, heap, allocation rate, GC pause, thread counts and dependency latency.
3. Use Java Flight Recorder, async-profiler, heap dumps, thread dumps, Micrometer/Actuator and traces as appropriate. Protect sensitive heap/thread dump contents.
4. Separate CPU-bound, lock contention, allocation/GC, blocking I/O, database, Redis, and network bottlenecks.
5. Inspect Hikari pool wait, active/idle connections, query plans, N+1 patterns, Redis latency, executor queue depth and downstream calls.
6. Change one factor at a time and keep workload constant. Avoid benchmarking debug builds or cold caches unless cold-start is the target.
7. Use microbenchmarks only for isolated code paths and avoid common benchmarking pitfalls.
8. Compare before/after under repeated runs and include error rate and resource cost, not latency alone.
9. Record profile evidence, root cause, chosen optimization, expected trade-offs and rollback trigger.

## Success criteria (measurable)
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Baseline and workload are reproducible.
- [ ] Profiling evidence identifies the bottleneck.
- [ ] One change is measured at a time.
- [ ] p95/p99 and errors are included.
- [ ] CPU, memory, database and pool saturation are considered.
- [ ] Optimization is retained only when measured improvement is meaningful.

## Guardrails
Do not optimize based on a single request or local stopwatch. Do not increase pool sizes without examining database capacity. Do not compare results from different workloads or configurations.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://docs.oracle.com/en/java/javase/21/troubleshoot/
- https://openjdk.org/projects/jfr/
- https://docs.spring.io/spring-boot/reference/actuator/metrics.html
