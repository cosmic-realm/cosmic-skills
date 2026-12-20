---
name: background-jobs-scheduling
description: Designs reliable scheduled and background jobs in Spring with locking, retries, idempotency, time zones, job state and observability. Use for scheduled integrations, CMS publishing, billing runs, cleanup, or async processing. Do not use when the task is event-stream architecture or ordinary synchronous request handling.
---

# Background Jobs Scheduling

## Activation
Assume jobs may overlap, restart, run late, or execute more than once.

Positive example: “Implement a safe nightly billing reconciliation job with locking, retries, idempotency, and timezone handling.”

## When not to use
- Do not activate for event streaming with durable event contracts; use event-driven-backend.
- Do not activate for a synchronous REST request that needs no background execution.

## Workflow
1. Classify the job: recurring schedule, delayed one-off, queue consumer, or long-running workflow. Use the simplest suitable mechanism.
2. Define schedule timezone, daylight-saving behaviour, missed-run policy, concurrency policy and expected duration. Prefer UTC for persisted instants and explicit business time zones for schedules.
3. Make each job idempotent using durable business keys or job records. Do not rely only on an in-memory flag.
4. Prevent unwanted overlap with a database lease/lock or scheduler coordination mechanism; define lease expiry and crash recovery.
5. Process large batches in bounded chunks with checkpoints, rate limits and backpressure.
6. Use bounded retries for transient errors and a terminal failed state/manual replay path for poison work.
7. Carry tenant scope from trusted job metadata and re-check permissions where delayed execution may outlive membership.
8. Expose job status, duration, attempts, backlog, last success, next run, and failure reason without logging secrets.
9. Test duplicate invocation, restart, DST boundary, late run, lock expiry, partial completion, and retry exhaustion.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Job schedule and timezone are explicit.
- [ ] Overlap and missed-run policies are documented.
- [ ] Work is idempotent and restartable.
- [ ] Lock/lease has crash recovery.
- [ ] Retries, failure state and replay are operational.
- [ ] Tenant authorization and monitoring are included.

## Guardrails
Do not assume `@Scheduled` runs once across a cluster. Do not keep all job state in memory. Do not retry permanently invalid data forever. Avoid long single transactions for large batches.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.spring.io/spring-framework/reference/integration/scheduling.html
- https://docs.spring.io/spring-batch/reference/
