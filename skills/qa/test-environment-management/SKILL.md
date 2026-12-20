---
name: test-environment-management
description: Plans and maintains reproducible QA environments, versioned dependencies, configuration, health checks and teardown. Use when provisioning or diagnosing a dedicated test environment. Do not use when the main task is fixture generation or setting up Java integration test slices.
---

# Test Environment Management

## Activation

Activate when provisioning or diagnosing a dedicated test environment.

Positive example: "Make a staging-like QA environment reproducible for the Spring Boot and React application."

Also applicable: "Repair test failures caused by incompatible database versions and missing service health checks."

## When not to use

- Route "Build anonymized or synthetic datasets with factories and cleanup." to `test-data-management`.
- Route "Implement Java integration tests using real containerized MySQL and Redis." to `testing-testcontainers`.

## Workflow

1. Document system-under-test version, topology, dependencies, flags, browser versions, secrets handling and production differences; identify isolation and permissions.
2. Provision version-pinned services using existing infrastructure tools, dedicated credentials and test namespaces; use readiness checks with bounded waits.
3. Configure real dependencies where correctness relies on their behavior and controlled substitutes where appropriate; record parity exceptions.
4. Seed only synthetic or approved sanitized fixtures, verify endpoints and health, and prevent accidental external side effects such as real payments or messages.
5. Run a smoke check from a clean setup, capture environment metadata, teardown owned resources and document reproducibility and costs.

## Success criteria (measurable)

- [ ] A clean setup with specified versions passes readiness and smoke checks.
- [ ] Environment isolation, allowed outbound integrations and known production differences are documented.
- [ ] Teardown is scoped to owned test resources and sensitive configuration is excluded from logs and artifacts.

## Guardrails

- Do not reuse production credentials, force destructive resets of shared environments or claim parity without verifying relevant differences.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://java.testcontainers.org/
- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
