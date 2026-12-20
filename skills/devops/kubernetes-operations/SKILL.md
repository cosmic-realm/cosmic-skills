---
name: kubernetes-operations
description: Deploys and operates Java backend workloads on Kubernetes with probes, resources, rollout strategy, secrets, autoscaling and network controls. Use when creating or reviewing Kubernetes manifests. Do not use when the task is container image build instructions or CI workflow authoring.
---

# Kubernetes Operations

## Activation
Start from application runtime behaviour and SLOs, then select cluster resources.

Positive example: “Prepare Kubernetes Deployment, Service, probes, resource requests, and safe rollout settings for a Java API.”

## When not to use
- Do not activate for building a container image only; use devops-docker.
- Do not activate for configuring GitHub Actions deployment gates; use ci-cd-github-actions.

## Workflow
1. Inspect Kubernetes version, cluster policy, ingress/controller, secret provider, storage class, namespace strategy and existing Helm/Kustomize conventions.
2. Define Deployment, Service, ConfigMap/Secret references, ServiceAccount, resource requests/limits and PodDisruptionBudget where appropriate.
3. Configure readiness, liveness and startup probes according to application startup and dependency semantics. Avoid liveness probes that restart an otherwise healthy process during a downstream outage.
4. Run as non-root, use read-only root filesystem where possible, drop Linux capabilities, seccomp, and restricted Pod security settings.
5. Set graceful termination, `terminationGracePeriodSeconds`, and preStop only when needed. Coordinate app shutdown and load balancer draining.
6. Define rolling update strategy, `maxUnavailable`, `maxSurge`, and rollback/health checks.
7. Set CPU/memory requests and limits from measured workload; tune JVM container memory and avoid OOM restart loops.
8. Use workload identity/secret integration rather than static cloud keys. Apply network policies and least-privileged RBAC.
9. Verify rollout, autoscaling, events, logs, metrics, disruption behaviour, and rollback in a staging environment.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Probes reflect startup/readiness/liveness correctly.
- [ ] Pods run least-privileged.
- [ ] Resource requests/limits are measured and set.
- [ ] Secrets are not embedded in manifests or images.
- [ ] Rollout, disruption, autoscaling and rollback are tested.
- [ ] RBAC and network policy are least-privileged.

## Guardrails
Do not put credentials in ConfigMaps or plain committed manifests. Do not use `latest` image tags for controlled releases. Do not expose privileged containers or host namespaces without explicit security justification.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
- https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/
- https://kubernetes.io/docs/concepts/security/pod-security-standards/
