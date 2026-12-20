---
name: centralized-logging
description: Designs centralized log capture, parsing, enrichment, search, access and retention for operational evidence. Use when configuring Loki, OpenSearch or log shipping infrastructure. Do not use when adding application log statements or tracing instrumentation.
---

# Centralized Logging

## Activation

Activate when configuring Loki, OpenSearch or log shipping infrastructure.

Positive example: "Design Fluent Bit collection and Loki retention for multi-tenant application logs."

Also applicable: "Troubleshoot duplicate or missing logs after changing a shipping configuration."

## When not to use

- Route "Add structured log statements and trace IDs to Java code." to `observability-opentelemetry`.
- Route "Design a general-purpose telemetry collector pipeline." to `observability-platform-engineering`.

## Workflow

1. Inventory log origins, formats, volumes, fields, tenant boundaries and retention requirements; distinguish operational, audit and sensitive logs.
2. Define parsing, timestamps, correlation IDs, low-cardinality stream labels, redaction and routing; select storage/index strategy and per-tenant authorization.
3. Configure buffering, backpressure, retry and retention controls with version-specific configuration; test malformed, duplicate and delayed events using synthetic logs.
4. Verify search, completeness, access denial and retention behavior; assess dropped events and resource use and document recovery and deletion procedures.

## Success criteria (measurable)

- [ ] Representative synthetic events are parseable, searchable and correlated.
- [ ] Sensitive test fields are redacted; cross-tenant access is denied in a test.
- [ ] Buffer behavior, retention and dropped-event visibility are documented and validated where possible.

## Guardrails

- Do not collect raw credentials, tokens or personal data unnecessarily; do not delete compliance logs or widen access without approval.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://grafana.com/docs/loki/latest/
- https://docs.fluentbit.io/manual/administration/buffering-and-storage
- https://docs.opensearch.org/latest/
