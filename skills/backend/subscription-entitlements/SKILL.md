---
name: subscription-entitlements
description: Models SaaS plans, subscriptions, trials, billing state, entitlements, feature limits, and webhook-driven lifecycle changes. Use when implementing subscription-based SaaS access control. Do not use when the task is authentication implementation or rate limits unrelated to plans.
---

# Subscription Entitlements

## Activation
Keep billing state, product entitlements, and authorization separate but consistently connected.

Positive example: “Model SaaS plans, trials, subscription lifecycle, webhook updates, and feature entitlements.”

## When not to use
- Do not activate for implementing sign-up, login, or SSO; use authentication-sso.
- Do not activate for general request throttling independent of plan entitlements; use rate-limiting-quotas.

## Workflow
1. Model plan definitions, immutable plan versions, price/currency/interval, trial rules, subscription state, invoices/payment references, and tenant ownership.
2. Define entitlement keys and values (boolean, quantity, feature tier) separately from UI plan names. Resolve effective entitlements server-side.
3. Handle subscription lifecycle transitions explicitly: trial, active, past due, grace, paused, canceled, expired. Define what users can access at each state.
4. Treat payment-provider webhooks as untrusted until signature and replay checks pass. Persist event IDs for deduplication and process asynchronously.
5. Make webhook handlers idempotent and tolerant of duplicate and out-of-order events; reconcile against provider state for ambiguous transitions.
6. Never trust frontend claims of paid status or plan name. Check entitlement at the backend operation boundary.
7. Design upgrades/downgrades, proration, seat changes, cancellation and failed payment policies with product/business owners. Do not invent policy.
8. Keep provider secrets and payment data out of logs; use provider-hosted payment collection or tokenization to reduce PCI scope.
9. Audit entitlement changes and test revoked, past-due, concurrent seat, webhook retry and plan-version migration cases.

- For Stripe or Razorpay, inspect the authorized provider API and webhook version; verify signatures over the original request bytes with the correct secret, persist provider event IDs, reconcile authoritative subscription/payment state, and test delayed, duplicate and out-of-order events with test-mode fixtures. Grant entitlements only after verified state transition; never initiate live charges without approval.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Plan versions and entitlements are explicit.
- [ ] Backend enforces each protected feature.
- [ ] Lifecycle states and grace rules are documented.
- [ ] Webhooks are verified, deduplicated and replay-safe.
- [ ] Provider reconciliation exists.
- [ ] Payment secrets and sensitive card data are not stored/logged unnecessarily.

## Guardrails
Do not authorize solely from frontend state or JWT claims that outlive billing changes. Do not hardcode business policy for failed payments or refunds. Do not process webhook side effects before signature verification.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.stripe.com/billing/subscriptions/overview
- https://docs.stripe.com/webhooks
- https://razorpay.com/docs/webhooks
