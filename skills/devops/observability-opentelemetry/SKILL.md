---
name: observability-opentelemetry
description: Adds useful logs, metrics, and distributed traces to Java/Spring services with OpenTelemetry and production-safe telemetry design. Use when instrumenting or debugging service health. Do not use when the task is JVM profiling or full release-readiness audit.
---

# Observability Opentelemetry

## Activation
Instrument business outcomes and failure modes while protecting sensitive data.

Positive example: “Add correlated traces, useful metrics, and structured logs to diagnose a Spring service in production.”

## When not to use
- Do not activate for optimizing JVM CPU/heap using profilers; use backend-performance-profiling.
- Do not activate for a full pre-production release gate; use production-readiness.

## Workflow
1. Define service name, environment, version, deployment identity, and resource attributes.
2. Start with supported auto-instrumentation where it provides value; add manual spans/metrics around business operations that automatic instrumentation cannot explain.
3. Propagate trace context across HTTP and messaging boundaries.
4. Use structured logs with trace/span IDs and correlation IDs. Keep high-cardinality identifiers out of metric labels.
5. Define RED metrics (rate, errors, duration), saturation indicators, JVM, pool, queue, database, and cache metrics.
6. Define SLOs and alert on user-visible symptoms rather than every low-level fluctuation.
7. Configure sampling and exporter batching with cost/latency in mind.
8. Redact secrets, tokens, request bodies, and unnecessary personal data before export.
9. Test telemetry output and dashboards in a staging-like environment; document collector/exporter dependencies.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Traces cross key service boundaries.
- [ ] Metrics have bounded cardinality.
- [ ] Logs are structured and correlated.
- [ ] Alerts are tied to user impact/SLOs.
- [ ] Sensitive data is redacted.
- [ ] Telemetry exporter outage does not break business requests.

## Guardrails
Do not put user IDs, email addresses, tenant IDs, raw URLs, or arbitrary exception text into metric labels. Do not assume more logs always means better observability.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://opentelemetry.io/docs/languages/java/
- https://opentelemetry.io/docs/concepts/instrumentation/
