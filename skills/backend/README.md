# Backend skills

22 skills for Java, Spring Boot, SaaS, Node.js, Python, messaging, object storage, API contracts, background processing, and algorithms. Install the `backend` domain pack or a topic pack (`java`, `spring`, `saas`, `dsa`, `devops`, or `essential-technology-foundation`).

## Java (`java`)

| Skill | Scope |
|---|---|
| [java-engineering](java-engineering/SKILL.md) | Use for language, concurrency, collections, JVM. Do not use when Spring configuration or ORM persistence mapping. |

## Spring (`spring`)

| Skill | Scope |
|---|---|
| [spring-boot-engineering](spring-boot-engineering/SKILL.md) | Use for configuration, dependency, injection, Actuator, upgrades. Do not use when Java language questions or Spring Security configuration. |
| [spring-data-jpa](spring-data-jpa/SKILL.md) | Use for JPA/Hibernate ORM mappings, fetching, transactions, query performance. Do not use when standalone SQL performance tuning or Spring Boot config. |
| [rest-api-design](rest-api-design/SKILL.md) | Use for secure, APIs, pagination, idempotency, OpenAPI, HTTP, endpoints. Do not use when API vulnerability assessment or contract-only documentation. |
| [transaction-design](transaction-design/SKILL.md) | Use for locking, retries, consistency, relational, multi-step, writes, concurrent. Do not use when read-only query tuning or event-consumer architecture. |
| [integration-resilience](integration-resilience/SKILL.md) | Use for timeouts, circuit, breakers, bulkheads, payment, notification, scheduling. Do not use when event-broker architecture or API contract design. |
| [event-driven-backend](event-driven-backend/SKILL.md) | Use for outbox, idempotent, consumers, ordering, dead-letter, queues, streams. Do not use when cron-style jobs or synchronous external API. |
| [api-contracts-openapi](api-contracts-openapi/SKILL.md) | Use for REST, schemes, error, responses, publishing, evolving, APIs. Do not use when database schema design or API vulnerability assessment. |
| [background-jobs-scheduling](background-jobs-scheduling/SKILL.md) | Use for zones, observability, scheduled, CMS, publishing, billing, async. Do not use when event-stream architecture or synchronous request handling. |

## SaaS (`saas`)

| Skill | Scope |
|---|---|
| [saas-multi-tenancy](saas-multi-tenancy/SKILL.md) | Use for membership, context, propagation, quotas, provisioning, B2B, multi-organization. Do not use when single-tenant design or subscription entitlement modelling. |
| [saas-cms-builder](saas-cms-builder/SKILL.md) | Use for configurable, revisions, publishing, media, extensibility, no-code, page/content. Do not use when static website implementation or upload/storage security. |
| [rate-limiting-quotas](rate-limiting-quotas/SKILL.md) | Use for atomic, counters, buckets, burst, fair, backends, paid. Do not use when authentication flows or tenant data-isolation architecture. |
| [subscription-entitlements](subscription-entitlements/SKILL.md) | Use for subscriptions, trials, billing, limits, webhook-driven, subscription-based, SaaS. Do not use when authentication implementation or rate limits to. |

## Data Structures and Algorithms (`dsa`)

| Skill | Scope |
|---|---|
| [dsa-java](dsa-java/SKILL.md) | Use for algorithms, complexity, edge, test-driven, practice, interviews, algorithm. Do not use when database modelling or backend feature implementation. |

## Essential Technology Foundation (`essential-technology-foundation`)

| Skill | Scope |
|---|---|
| [nodejs-engineering](nodejs-engineering/SKILL.md) | Use for runtimes, package, setup, streams, shutdown, Node.js, command-line. Do not use when Express middleware or browser JavaScript. |
| [expressjs-engineering](expressjs-engineering/SKILL.md) | Use for Express.js, middleware, request, proxy, Express, HTTP, handlers. Do not use when generic Node process or FastAPI endpoints. |
| [python-engineering](python-engineering/SKILL.md) | Use for packages, typed, virtual, environments, asynchronous, testing, scripts. Do not use when FastAPI route wiring or LangChain orchestration. |
| [fastapi-engineering](fastapi-engineering/SKILL.md) | Use for routes, Pydantic, injection, ASGI, lifespan, persistence, endpoints. Do not use when Python language code or identity provider administration. |
| [rabbitmq-engineering](rabbitmq-engineering/SKILL.md) | Use for queue, delivery, publisher, confirms, consumers, retry, AMQP. Do not use when broker-neutral event contracts or Kafka partition processing. |
| [kafka-engineering](kafka-engineering/SKILL.md) | Use for Apache, topic, producer, offsets, partitions, rebalancing, message. Do not use when processing event-time windows or RabbitMQ queues. |
| [object-storage-engineering](object-storage-engineering/SKILL.md) | Use for S3-compatible, private, buckets, multipart, transfers, S3, MinIO. Do not use when upload threat modeling or relational persistence. |

## Performance Profiling (`devops`)

| Skill | Scope |
|---|---|
| [backend-performance-profiling](backend-performance-profiling/SKILL.md) | Use for CPU, memory, GC, threads, latency, investigating, resource-heavy. Do not use when SQL query tuning or LLM token-cost optimization. |

## Validation and routing

Each skill includes positive and negative routing examples, measurable success criteria, guardrails, context budget notes, and authoritative references. Static validation and installer tests do not demonstrate real agent activation accuracy.
