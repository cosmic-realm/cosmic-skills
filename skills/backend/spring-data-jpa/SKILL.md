---
name: spring-data-jpa
description: Implements Spring Data JPA and Hibernate persistence safely, including entity modelling, transactions, fetching, pagination, and query performance. Use when changing ORM mappings or database access code. Do not use when the task is standalone SQL performance tuning or general Spring Boot configuration.
---

# Spring Data Jpa

## Activation
Inspect JPA provider, dialect, schema migrations, and transaction model first.

Positive example: “Map JPA entities and tune Hibernate fetching, transactions, pagination, and repository queries.”

## When not to use
- Do not activate for raw MySQL EXPLAIN/index tuning independent of ORM mapping; use mysql-query-optimization.
- Do not activate for general Spring bean/configuration work; use spring-boot-engineering.

## Workflow
1. Model entities around persistence invariants; keep DTOs separate from entities and never serialize managed entities directly from controllers.
2. Use explicit ownership for relationships. Avoid unnecessary bidirectional mappings and eager relationships.
3. Define transaction boundaries in application services. Understand proxy behaviour and self-invocation before relying on `@Transactional`.
4. Avoid N+1 queries by measuring query counts and using fetch joins, entity graphs, projections, or batch fetching where appropriate.
5. Page large result sets. Use stable ordering and consider keyset pagination for deep, high-volume traversal.
6. For bulk updates/deletes, account for persistence-context staleness and entity callbacks.
7. Treat lazy loading outside transaction boundaries deliberately. Do not solve it by globally switching all relationships to EAGER.
8. Keep schema evolution in Flyway/Liquibase; avoid production reliance on `ddl-auto=update`.
9. Use integration tests against the real database engine/version via Testcontainers for dialect-sensitive behaviour.

- Inspect Hibernate ORM version and mapping ownership before using cascade or orphan removal. Test lazy associations with transaction boundaries, optimistic version conflicts, N+1 query counts and pagination; choose entity graphs or projections without blindly enabling eager loading.

## Success criteria (measurable)
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] DTO mapping prevents accidental lazy-loading and data exposure.
- [ ] No unexplained N+1 queries.
- [ ] Relationships and cascade rules are intentional.
- [ ] Transaction scope matches business operation; where versioned writes are used, a stale write fails without overwriting newer data.
- [ ] Pagination is deterministic.
- [ ] Migration scripts are forward-safe and reviewed.

## Guardrails
Do not use `findAll()` for unbounded tables. Do not use cascade remove across aggregate boundaries. Do not rely on an in-memory database to validate MySQL-specific SQL or locking behaviour.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://docs.spring.io/spring-data/jpa/reference/
- https://hibernate.org/orm/documentation/
- https://docs.hibernate.org/orm/current/userguide/html_single/Hibernate_User_Guide.html
