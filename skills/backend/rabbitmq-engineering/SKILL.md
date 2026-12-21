---
name: rabbitmq-engineering
description: Implements RabbitMQ AMQP topology, queue delivery, publisher confirms, bounded consumers and retry policies. Use when configuring RabbitMQ or Spring AMQP. Do not use when designing broker-neutral event contracts or Kafka partition processing.
---

# Rabbitmq Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Configure RabbitMQ exchanges and quorum queues for an order worker".
Positive example: "Implement Spring AMQP publisher confirms and manual acknowledgements".

## When not to use
- Route "Design a broker-neutral transactional outbox" to `event-driven-backend`.
- Route "Tune Kafka consumer partition offsets" to `kafka-engineering`.

## Workflow
1. Inspect RabbitMQ and client version; document exchange type, routing keys, bindings, queue durability and ownership. Select quorum queues when replicated durable delivery is required and supported.
2. Publish persistent messages for durable work, use publisher confirms and mandatory return handling for unroutable events; persist outbox when database and publish must agree.
3. Set bounded prefetch and consumer concurrency. Acknowledge only after durable side effects, use idempotency keys, handle redelivery and reconnect without sharing channel delivery tags.
4. Set explicit retry budget and delay strategy; route exhausted/poison events to a DLQ and test replay with authorization and deduplication. Prefer operational policies for mutable settings.
5. For Spring AMQP inspect RabbitTemplate confirm/return callbacks and listener container ack mode; configure least-privilege vhosts, TLS, recovery and metrics. Test broker restart, unroutable and duplicate delivery using isolated infrastructure.

## Success criteria (measurable)
- [ ] Topology and unroutable outcomes tested.
- [ ] Confirmed publish and durable consumer ack tests pass.
- [ ] Retry budget, DLQ and replay are documented and tested.

## Guardrails
Confirms are not consumer acknowledgements; no exactly-once claim. Never purge live queues, create infinite requeue loops or use default admin credentials. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://www.rabbitmq.com/docs/confirms
- https://www.rabbitmq.com/docs/quorum-queues
- https://docs.spring.io/spring-amqp/reference/
