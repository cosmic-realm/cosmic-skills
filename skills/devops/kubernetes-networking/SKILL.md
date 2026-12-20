---
name: kubernetes-networking
description: Diagnoses Kubernetes service discovery, CNI connectivity, ingress and Gateway API routing with network policy boundaries. Use when a Kubernetes workload has a DNS, routing, service exposure or policy failure. Do not use when the fault is general host TLS or ordinary workload deployment.
---

# Kubernetes Networking

## Activation

Activate when a Kubernetes workload has a DNS, routing, service exposure or policy failure.

Positive example: "Trace why a service in one namespace cannot reach another namespace service."

Also applicable: "Design Gateway API routing and namespace network isolation for two SaaS services."

## When not to use

- Route "Debug a VM certificate chain." to `networking-dns-tls`.
- Route "Fix deployment readiness probes." to `kubernetes-operations`.

## Workflow

1. Identify cluster context, namespaces, CNI, DNS, ingress or Gateway controller versions, source pod and intended destination; read Services, EndpointSlices and relevant events.
2. Compare selectors, endpoints, port mappings, DNS response and network policies from an approved source; distinguish controller configuration from data-plane connectivity.
3. Inspect relevant route status, references, TLS termination and controller capability; design least-access policy with explicit DNS and required egress rather than blanket allow rules.
4. Validate manifests and test authorized allowed and denied flows in sandbox; record observed route status, probe point and rollback path.

## Success criteria (measurable)

- [ ] Service endpoints and route/controller status match intended resources.
- [ ] Allowed and denied flows have separate observed outcomes.
- [ ] Policy and routing changes are scoped and have a rollback plan.

## Guardrails

- Do not expose private workloads or disable network policies/TLS to debug; use only authorized diagnostic pods and targets.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://kubernetes.io/docs/concepts/services-networking/
- https://gateway-api.sigs.k8s.io/
- https://kubernetes.io/docs/concepts/services-networking/network-policies/
