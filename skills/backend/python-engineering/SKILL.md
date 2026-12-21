---
name: python-engineering
description: Implements Python packages, typed application code, virtual environments, asynchronous tasks and maintainable testing. Use when building Python backend modules or scripts. Do not use when the task is FastAPI route wiring or LangChain orchestration.
---

# Python Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Set up a Python service with typed configuration and reproducible dependencies".
Positive example: "Refactor a Python async worker with bounded concurrency".

## When not to use
- Route "Configure FastAPI path operations" to `fastapi-engineering`.
- Route "Build a LangChain tool calling agent" to `langchain-engineering`.

## Workflow
1. Inspect pyproject.toml, declared Python compatibility, dependency lock or constraints and CI; isolate dependencies in a virtual environment and use the existing tool.
2. Structure importable modules with explicit entry points; avoid import-time network calls. Model boundaries using types, dataclasses or the project validation library.
3. Use context managers for resources and explicit exception handling. In asyncio use cancellation-aware timeouts, semaphores and structured task lifetime; isolate blocking calls.
4. Test pure logic, I/O failures and async cancellation with the existing runner (pytest or unittest); mock external services and validate a clean environment install.
5. Measure memory and latency before changing algorithms; record platform-specific dependencies and source versions.

## Success criteria (measurable)
- [ ] Clean isolated install passes.
- [ ] Typing and unit tests cover failure paths.
- [ ] Async cancellation releases resources without leftover tasks.

## Guardrails
Never install arbitrary scripts or packages globally; never deserialize untrusted pickle or execute user strings. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://docs.python.org/3/library/venv.html
- https://docs.python.org/3/library/asyncio-task.html
- https://packaging.python.org/en/latest/tutorials/packaging-projects/
