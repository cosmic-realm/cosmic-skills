---
name: kafka-engineering
description: Implements Apache Kafka topic, producer and consumer reliability, offsets, partitions and rebalancing. Use when configuring Kafka clients or Spring Kafka message transport. Do not use when processing event-time windows or RabbitMQ queues.
---

# Kafka Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Configure Kafka producers and consumer groups for tenant order events".
Positive example: "Fix Kafka consumer offset commits during a rebalance".

## When not to use
- Route "Design event-time watermarks" to `stream-processing`.
- Route "Configure RabbitMQ dead lettering" to `rabbitmq-engineering`.

## Workflow
1. Inspect broker/client versions and topic ownership; select partitions, keys, replication and retention based on ordering scope, throughput and recovery needs.
2. Configure producer acknowledgements and compatible idempotence settings; bound delivery time and retries. Use transactional outbox when publishing committed database state.
3. Use stable consumer groups, commit offsets after durable processing and account for poll interval, rebalances and duplicate deliveries; use idempotent external writes.
4. If consuming/producing within Kafka, evaluate transactions and read_committed with version-appropriate configuration; do not extend Kafka transaction guarantees to arbitrary databases.
5. Document schema compatibility, replay strategy, poison event quarantine and ACL/TLS/SASL. Test restart/rebalance, duplicates, incompatible schema and lag using an isolated broker.

## Success criteria (measurable)
- [ ] Per-key order and duplicate/rebalance tests pass.
- [ ] Offset and retry policies documented.
- [ ] Broker authentication and bounded replay validated.

## Guardrails
Do not delete topics, reset production offsets or increase retention without approval; no end-to-end exactly-once claims without evidence. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://kafka.apache.org/documentation/
- https://docs.spring.io/spring-kafka/reference/
