---
name: performance-load-testing
description: Designs and runs bounded load, stress, spike and soak tests using k6, JMeter or equivalent tools. Use when verifying system throughput, latency and reliability under an agreed workload. Do not use when profiling a single application's internals or injecting infrastructure faults.
---

# Performance Load Testing

## Activation

Activate when verifying system throughput, latency and reliability under an agreed workload.

Positive example: "Measure transaction API latency and errors under agreed normal and peak traffic in a dedicated QA environment."

Also applicable: "Design a bounded soak test for a scheduled integration service with defined resource and error thresholds."

## When not to use

- Route "Investigate JVM CPU, memory and database bottlenecks in a Java service." to `backend-performance-profiling`.
- Route "Inject a controlled infrastructure fault to test recovery." to `chaos-engineering`.

## Workflow

1. Obtain authorized target, workload model, environment capacity, test accounts, rate budget, time limits, stop thresholds and monitoring; choose load type from the test objective.
2. Derive representative request mix, concurrency or arrival rate, duration and ramp profile from evidence; distinguish protocol checks from browser-level performance.
3. Use version-matched k6 or JMeter workloads, validate response correctness and predeclare throughput, latency percentiles and error limits against agreed SLOs.
4. Start with a small smoke workload, monitor system and generator saturation, ramp within the approved budget, stop safely on threshold breach, and clean test data.
5. Report actual achieved load, duration, p50 and relevant tail latency, error rates, resource observations and differences from production; compare like-for-like runs.

## Success criteria (measurable)

- [ ] Test scope, workload assumptions, limits, stop conditions and target SLOs are recorded before execution.
- [ ] Response correctness and quantitative thresholds have actual measured results; generator limits and failed intervals are visible.
- [ ] Test run remains within authorized capacity and cleanup and recovery are verified.

## Guardrails

- Do not load test third-party or production systems without explicit authorization, extrapolate beyond measured workload or hide errors in averages.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://grafana.com/docs/k6/latest/testing-guides/api-load-testing/
- https://grafana.com/docs/k6/latest/using-k6/thresholds/
- https://jmeter.apache.org/usermanual/best-practices.html
