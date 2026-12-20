---
name: gitops-delivery
description: Configures declarative GitOps reconciliation, environment promotion, drift handling and controller access for Kubernetes. Use when implementing Argo CD or Flux desired-state delivery. Do not use when creating Helm chart templates or progressive rollout analysis.
---

# GitOps Delivery

## Activation

Activate when implementing Argo CD or Flux desired-state delivery.

Positive example: "Configure a staging GitOps application and reviewed promotion to production."

Also applicable: "Investigate an out-of-sync Argo CD application without overwriting live state blindly."

## When not to use

- Route "Author Helm chart templates." to `helm-packaging`.
- Route "Define canary metric thresholds and traffic weights." to `progressive-delivery`.

## Workflow

1. Identify desired-state repository, cluster and namespace boundaries, controller version, sync policy and current ownership of resources.
2. Structure versioned environment declarations with immutable artifact references, scoped repository and cluster credentials and explicit dependency ordering.
3. Review desired versus live diff, reconcile drift through Git or an approved break-glass procedure; explain prune, self-heal and deletion semantics before enabling them.
4. Exercise reconciliation and rollback via reviewed desired-state changes in a sandbox; record health, sync revision, drift and controller permissions.

## Success criteria (measurable)

- [ ] Desired state contains traceable revisions and immutable artifact identity.
- [ ] Reconciliation diff and ownership are visible; authorized sandbox drift is detected.
- [ ] Rollback and prune risks are documented and verified within approved scope.

## Guardrails

- Never enable destructive prune or auto-sync against production without approval; do not store plaintext secrets in Git.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md
- https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/
- https://fluxcd.io/flux/concepts/
