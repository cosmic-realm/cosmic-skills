---
name: observability-platform-engineering
description: Designs OpenTelemetry Collector topology and resilient telemetry pipelines with processing, sampling and export controls. Use when deploying or troubleshooting shared collectors or telemetry transport. Do not use when instrumenting application code or building specific dashboards.
---

# Observability Platform Engineering

## Activation

Activate when deploying or troubleshooting shared collectors or telemetry transport.

Positive example: "Design agent and gateway OpenTelemetry collectors with bounded queues and retries."

Also applicable: "Investigate dropped spans when the telemetry backend is temporarily unavailable."

## When not to use

- Route "Add tracing to Spring Boot HTTP handlers." to `observability-opentelemetry`.
- Route "Create PromQL monitoring dashboards." to `prometheus-grafana-monitoring`.

## Workflow

1. Map signals, producers, collectors, transport, destinations, tenancy, expected throughput and component availability in the installed distribution.
2. Choose agent/gateway topology, receivers, processors and exporters; set resource limits, batching, bounded retry/queue and persistence where supported; model loss and sampling tradeoffs.
3. Protect transport and receiver access, filter sensitive attributes and check tail-sampling routing consistency; validate pipeline config and collector self-telemetry.
4. Use synthetic traffic in an authorized sandbox to test normal flow, backend outage, restart and overload; inspect accepted, exported, refused and dropped telemetry and recovery.

## Success criteria (measurable)

- [ ] Signal routing and processing configuration validates against installed components.
- [ ] Queue and retry bounds plus expected loss behavior are documented.
- [ ] Synthetic tests record throughput, loss and recovery under exporter failure or are marked pending.

## Guardrails

- Do not send production telemetry to unapproved destinations or expose collectors publicly; no claim of exactly-once delivery without evidence.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://opentelemetry.io/docs/collector/architecture/
- https://opentelemetry.io/docs/collector/resiliency/
