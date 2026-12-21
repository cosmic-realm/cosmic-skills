# Shared skills

3 cross-domain engineering skills covering debugging, code review, and official documentation verification. Install the `shared` or `core` pack.

## Shared (`core`)

| Skill | Scope |
|---|---|
| [debugging-root-cause](debugging-root-cause/SKILL.md) | Finds root causes of backend defects through reproducible evidence, hypothesis testing, logs, traces, and minimal fixes. Use when a bug, regression, flaky test, or production incident occurs. Do not use when the task is greenfield architecture planning or pre-release readiness auditing. |
| [code-review](code-review/SKILL.md) | Reviews backend code changes for correctness, security, data integrity, performance, maintainability, and test quality. Use before merging or releasing changes. Do not use when the task is feature implementation or specialist API security assessment. |
| [docs-source-verification](docs-source-verification/SKILL.md) | Verifies technical decisions against current official documentation and version-specific release notes. Use when APIs, framework versions, security guidance, or cloud behaviour may have changed. Do not use when the task is general product planning or tasks with no external/version-sensitive claims. |

## Validation and routing

Each skill includes positive and negative routing examples, measurable success criteria, guardrails, context budget notes, and authoritative references. Static validation and installer tests do not demonstrate real agent activation accuracy.
