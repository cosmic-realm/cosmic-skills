# Backend skills

15 skills for Java, Spring Boot, SaaS, API contracts, background processing, and algorithms. Install the `backend` domain pack or a topic pack (`java`, `spring`, `saas`, `dsa`, or `devops`).

## Java (`java`)

| Skill | Scope |
|---|---|
| [java-engineering](java-engineering/SKILL.md) | Applies modern Java language, concurrency, collections, JVM, and maintainability practices. Use when writing, reviewing, or optimizing Java application code. Do not use when the task is Spring framework configuration or ORM persistence mapping. |

## Spring (`spring`)

| Skill | Scope |
|---|---|
| [spring-boot-engineering](spring-boot-engineering/SKILL.md) | Builds and reviews Spring Boot services using supported project versions, configuration, dependency injection, Actuator, and production conventions. Use for Spring Boot application implementation or upgrades. Do not use when the task is core Java language questions or dedicated Spring Security configuration. |
| [spring-data-jpa](spring-data-jpa/SKILL.md) | Implements Spring Data JPA and Hibernate persistence safely, including entity modelling, transactions, fetching, pagination, and query performance. Use when changing ORM mappings or database access code. Do not use when the task is standalone SQL performance tuning or general Spring Boot configuration. |
| [rest-api-design](rest-api-design/SKILL.md) | Designs versionable, secure, consistent REST APIs with validation, pagination, problem details, idempotency, and OpenAPI contracts. Use when adding or changing HTTP endpoints. Do not use when the task is API vulnerability assessment or contract-only documentation work. |
| [transaction-design](transaction-design/SKILL.md) | Defines correct transaction boundaries, isolation, locking, retries, and consistency for Spring and relational database workflows. Use when implementing multi-step writes or concurrent business operations. Do not use when the task is read-only query tuning or event-consumer architecture. |
| [integration-resilience](integration-resilience/SKILL.md) | Integrates third-party APIs with timeouts, retries, circuit breakers, idempotency, bulkheads, and error mapping. Use for payment, identity, notification, scheduling, or external service integrations. Do not use when the task is event-broker architecture or API contract design without an external dependency. |
| [event-driven-backend](event-driven-backend/SKILL.md) | Designs asynchronous backend workflows with event contracts, outbox, idempotent consumers, ordering, retries, and dead-letter handling. Use when adding queues, streams, or event-driven integrations. Do not use when the task is cron-style jobs or synchronous external API calls. |
| [api-contracts-openapi](api-contracts-openapi/SKILL.md) | Defines and validates OpenAPI contracts for backend REST APIs, including schemas, security schemes, error responses and compatibility. Use when publishing or evolving APIs. Do not use when the task is database schema design or API vulnerability assessment. |
| [background-jobs-scheduling](background-jobs-scheduling/SKILL.md) | Designs reliable scheduled and background jobs in Spring with locking, retries, idempotency, time zones, job state and observability. Use for scheduled integrations, CMS publishing, billing runs, cleanup, or async processing. Do not use when the task is event-stream architecture or ordinary synchronous request handling. |

## SaaS (`saas`)

| Skill | Scope |
|---|---|
| [saas-multi-tenancy](saas-multi-tenancy/SKILL.md) | Designs tenant-aware SaaS data isolation, organization membership, context propagation, quotas, provisioning, and lifecycle operations. Use for B2B SaaS or multi-organization features. Do not use when the task is single-tenant application design or subscription entitlement modelling alone. |
| [saas-cms-builder](saas-cms-builder/SKILL.md) | Plans a configurable multi-tenant CMS builder with content schemas, revisions, publishing workflows, media, permissions, and extensibility. Use when designing a CMS or no-code page/content platform. Do not use when the task is static website implementation or isolated upload/storage security. |
| [rate-limiting-quotas](rate-limiting-quotas/SKILL.md) | Designs secure API rate limits and per-tenant SaaS quotas using Redis atomic counters, token buckets, burst handling, and fair usage controls. Use for public APIs, multi-tenant backends, and paid plans. Do not use when the task is authentication flows or tenant data-isolation architecture. |
| [subscription-entitlements](subscription-entitlements/SKILL.md) | Models SaaS plans, subscriptions, trials, billing state, entitlements, feature limits, and webhook-driven lifecycle changes. Use when implementing subscription-based SaaS access control. Do not use when the task is authentication implementation or rate limits unrelated to plans. |

## Data Structures and Algorithms (`dsa`)

| Skill | Scope |
|---|---|
| [dsa-java](dsa-java/SKILL.md) | Solves and explains data structures and algorithms in Java with complexity analysis, edge cases, and test-driven verification. Use for DSA practice, interviews, or algorithm implementation. Do not use when the task is database modelling or ordinary backend feature implementation. |

## Performance Profiling (`devops`)

| Skill | Scope |
|---|---|
| [backend-performance-profiling](backend-performance-profiling/SKILL.md) | Profiles Java backend CPU, memory, GC, threads, database access and latency using reproducible load and measurement. Use when investigating slow or resource-heavy services. Do not use when the task is isolated SQL query tuning or LLM token-cost optimization. |

## Validation and routing

Each skill includes positive and negative routing examples, measurable success criteria, guardrails, context budget notes, and authoritative references. Static validation and installer tests do not demonstrate real agent activation accuracy.
