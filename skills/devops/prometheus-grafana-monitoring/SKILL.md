---
name: prometheus-grafana-monitoring
description: Builds and validates infrastructure and service metrics, PromQL rules and operational dashboards. Use when creating Prometheus scraping, query or Grafana monitoring configuration. Do not use when instrumenting application traces or defining on-call alert routing.
---

# Prometheus and Grafana Monitoring

## Activation

Activate when creating Prometheus scraping, query or Grafana monitoring configuration.

Positive example: "Create a dashboard for request latency, error rate, saturation and node health."

Also applicable: "Diagnose why a recording rule gives misleading rates after a restart."

## When not to use

- Route "Instrument Spring Boot application traces." to `observability-opentelemetry`.
- Route "Define escalation and paging policy." to `alerting-oncall-engineering`.

## Workflow

1. Inventory existing metric names, types, units, labels, scrape topology and expected cardinality; check access and retention constraints.
2. Configure targets and relabeling, verify scrape health; use rate for counters, appropriate histogram aggregation and explicit missing-data behavior, avoiding unbounded tenant/user labels.
3. Build dashboard panels with stated units, windows, grouping and symptom/saturation context; version recording rules and use promtool validation and query fixtures when available.
4. Compare panels and queries to representative known traffic and restart conditions; verify data sources, resource usage, access permissions and rollout.

## Success criteria (measurable)

- [ ] Expected targets are healthy or failures are visible with reason.
- [ ] Query fixtures cover counter resets, missing samples and label aggregation.
- [ ] Dashboard panels have units, window, ownership and bounded label cardinality.

## Guardrails

- Do not expose metric endpoints or include credentials/PII in labels; avoid expensive unbounded queries against production.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://prometheus.io/docs/practices/instrumentation/
- https://prometheus.io/docs/prometheus/latest/querying/basics/
- https://grafana.com/docs/grafana/latest/dashboards/
