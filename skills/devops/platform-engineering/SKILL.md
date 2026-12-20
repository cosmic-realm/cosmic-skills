---
name: platform-engineering
description: Designs internal developer platforms, service catalogs, golden paths and governed self-service infrastructure. Use when building reusable developer capabilities across teams. Do not use when configuring a single application pipeline or cluster.
---

# Platform Engineering

## Activation

Activate when building reusable developer capabilities across teams.

Positive example: "Design a self-service Spring Boot service template with ownership and deployment defaults."

Also applicable: "Define a platform API and measure adoption and developer friction."

## When not to use

- Route "Create build stages for one repository." to `ci-cd-pipeline-engineering`.
- Route "Upgrade the Kubernetes control plane." to `kubernetes-cluster-lifecycle`.

## Workflow

1. Interview developer teams and platform operators; identify repeated friction, users, ownership and existing tooling rather than starting with a portal.
2. Define service catalog metadata, supported golden paths, template versioning, APIs, access policies, support contracts and escape hatches.
3. Prototype an end-to-end sandbox request from service creation to CI and deployment, including failure diagnostics, least privilege and lifecycle cleanup.
4. Measure time-to-first-deploy, adoption, satisfaction and support load against baseline; prioritize iterations and document migration and deprecation policies.

## Success criteria (measurable)

- [ ] Catalog has owner, lifecycle and support contract for each capability.
- [ ] A representative self-service path works in a sandbox without broad credentials.
- [ ] Adoption and friction metrics have baseline and review owner.

## Guardrails

- Do not grant blanket admin or force migrations; approval gates must remain visible behind self-service workflows.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://tag-app-delivery.cncf.io/whitepapers/platforms/
- https://backstage.io/docs/features/software-catalog/
