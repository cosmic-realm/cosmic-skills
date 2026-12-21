---
name: devops-docker
description: Containerizes Java backend services using reproducible multi-stage builds, non-root runtime, health checks, and secure image practices. Use when creating or reviewing Dockerfiles and Compose environments. Do not use when the task is Kubernetes cluster operations or CI pipeline design.
---

# Devops Docker

## Activation
Optimize for reproducibility, minimal privileges, observability, and simple operations.

Positive example: “Create a secure multi-stage Dockerfile for a Spring Boot app with a non-root runtime and health checks.”

## When not to use
- Do not activate for cluster scheduling, ingress, or Kubernetes rollout policy; use kubernetes-operations.
- Do not activate for GitHub Actions build/deploy automation; use ci-cd-github-actions.

## Workflow
1. Inspect build tool, JDK target, runtime dependencies, ports, filesystem writes, and startup command.
2. Use multi-stage builds to keep build tools out of runtime images. Pin base image tags or digests according to update policy.
3. Run as a non-root user; make only required directories writable. Avoid privileged mode and unnecessary Linux capabilities.
4. Keep secrets out of Docker build arguments, image layers, and committed Compose files. Inject them at runtime from a secret store.
5. Use `.dockerignore` to exclude `.git`, build outputs, credentials, and local files.
6. Configure JVM memory/container awareness and graceful shutdown.
7. Add health checks or rely on orchestrator probes with correct semantics.
8. Use Compose for local dependencies with health conditions and named volumes, not as a production security boundary.
9. Scan images, generate SBOM/provenance if required, and test the actual built image in CI.

- For Node.js and Python services, use lockfile-driven multi-stage builds, keep development dependencies and compilers out of runtime, and verify non-root shutdown. In Compose declare dependency health checks, local-only bindings where needed and named volumes; application retry still handles runtime outages.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Runtime image contains only required artifacts.
- [ ] Process runs non-root.
- [ ] No secrets in image layers.
- [ ] Base images and dependencies have an update strategy.
- [ ] Health and shutdown behaviour are valid.
- [ ] Image is scanned and tested.

## Guardrails
Do not use `latest` as a reproducibility strategy. Do not mount the Docker socket into application containers. Do not bake environment-specific configuration or secrets into images.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.docker.com/build/building/multi-stage/
- https://docs.docker.com/build/building/best-practices/
- https://docs.docker.com/engine/security/
- https://docs.docker.com/compose/how-tos/startup-order/
