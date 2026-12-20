---
name: helm-packaging
description: Authors versioned Helm charts and environment values with render, upgrade and rollback validation. Use when packaging Kubernetes manifests as a reusable Helm chart. Do not use when direct workload troubleshooting or GitOps controller reconciliation.
---

# Helm Packaging

## Activation

Activate when packaging Kubernetes manifests as a reusable Helm chart.

Positive example: "Package a Spring Boot API as a reusable Helm chart with environment-specific values."

Also applicable: "Review a chart upgrade that changes a StatefulSet or CRD."

## When not to use

- Route "Debug a pod readiness failure." to `kubernetes-operations`.
- Route "Resolve Argo CD drift." to `gitops-delivery`.

## Workflow

1. Inspect installed Helm and Kubernetes versions, chart dependencies, values, existing releases and resource ownership.
2. Build clear templates, names, labels and values schema; pin dependencies, separate environment overrides and avoid embedding secret values.
3. Run dependency verification, lint and template render for representative values; validate manifests against target API versions, inspect diff and identify immutable fields and CRD lifecycle concerns.
4. Test install and upgrade in disposable namespace when authorized, verify readiness and release history, and plan rollback accounting for external data and hooks.

## Success criteria (measurable)

- [ ] Lint and representative renders pass; required values fail clearly when missing.
- [ ] Rendered objects match expected API, identity and security constraints.
- [ ] Upgrade diff and rollback limitations are documented with sandbox evidence if available.

## Guardrails

- Do not helm upgrade or uninstall production without approval; avoid assuming Helm rollback restores external data or CRDs.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://docs.helm.sh/docs/chart_best_practices/
- https://helm.sh/docs/helm/helm_template/
