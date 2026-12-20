---
name: stream-processing
description: Designs stateful event-time transformations, windows, watermark and checkpoint recovery for real-time data pipelines. Use when processing streaming data with Kafka Streams, Flink or Spark. Do not use when creating backend queue-driven business workflows or database CDC connectors.
---

# Stream Processing

## Activation

Activate when processing streaming data with Kafka Streams, Flink or Spark.

Positive example: "Aggregate streaming sensor events into event-time windows with late data policy."

Also applicable: "Rehearse stateful stream processor restart and sink deduplication."

## When not to use

- Route "Design an asynchronous business workflow with outbox events." to `event-driven-backend`.
- Route "Configure Debezium database log capture." to `change-data-capture`.

## Workflow

1. Define event schema, partition key, ordering guarantees, event versus processing time, volume, late-arrival tolerance and sink contract.
2. Choose window/state model, watermark and late-event correction policy; estimate state retention, partition skew and checkpoint requirements for installed engine.
3. Define source replay, checkpoint/savepoint recovery, sink commit/idempotence, failure and backpressure handling; specify exact scope of any delivery guarantees.
4. Feed synthetic in-order, late, duplicate and out-of-order events, interrupt processing in isolation, restore checkpoint and reconcile output against expected windows.

## Success criteria (measurable)

- [ ] Event-time semantics and late data policy are explicit.
- [ ] Synthetic tests verify window results, duplicates and restart behavior.
- [ ] State size, lag and sink delivery limitations are documented.

## Guardrails

- Never replay live topics, reset offsets or generate unapproved load; do not claim exactly once beyond verified source/state/sink guarantees.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/
- https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/checkpointing/
- https://spark.apache.org/docs/latest/streaming/index.html
