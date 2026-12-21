---
name: nodejs-engineering
description: Implements Node.js server runtimes, package setup, streams, asynchronous I/O and shutdown. Use when creating or debugging Node.js backend services or command-line runtime behavior. Do not use when the main task is Express middleware or browser JavaScript.
---

# Nodejs Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Build a Node.js worker that streams large files and exits cleanly".
Positive example: "Fix Node.js ESM and CommonJS module resolution".

## When not to use
- Route "Add Express route middleware" to `expressjs-engineering`.
- Route "Fix browser event handlers" to `javascript-engineering`.

## Workflow
1. Inspect package.json engines, packageManager, lockfile and module type; choose the supported Node version and use the committed package-manager lockfile with a frozen install.
2. Separate transport, services and persistence. Use explicit ESM or CommonJS boundaries and avoid mixed import conventions without interoperability tests.
3. Use asynchronous I/O and bounded concurrency; stream large payloads with backpressure and cancellation. Move measured CPU-heavy work off the event loop with bounded workers.
4. Validate configuration and inputs before starting; propagate errors without leaking secrets. Set request, connection and shutdown deadlines.
5. Handle SIGTERM by stopping new work, draining bounded inflight operations and closing pools. Test module loading, errors, cancellation and process shutdown using the project test runner.

## Success criteria (measurable)
- [ ] Locked clean install and declared runtime pass CI.
- [ ] Backpressure and timeout tests pass.
- [ ] Shutdown closes resources and process exits within deadline.

## Guardrails
Do not install unreviewed dependencies globally, expose environment variables, or use unbounded promises/worker pools. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop
- https://nodejs.org/api/stream.html
- https://nodejs.org/api/test.html
