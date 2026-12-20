# Sources and verification policy

This project keeps its skill instructions as project-maintained `SKILL.md` files. Each skill should direct the coding agent to current, authoritative references when a task depends on version-sensitive behavior.

## Source hierarchy

Prefer sources in this order:

1. Official language, framework, vendor, and standards documentation (for example Java, Spring, MySQL, Redis, Docker, Kubernetes, OpenTelemetry, OAuth/OIDC, and OWASP).
2. Maintainer-owned repositories and implementation guides.
3. Reputable engineering references where official documentation does not explain a practical pattern.
4. Community discussions only as supporting context, never as the sole authority for security or correctness claims.

## Verification expectations

- Check the documentation for the version actually used by the project.
- Cite the exact documentation or standard in implementation notes when a decision depends on it.
- Do not invent framework APIs, configuration keys, security guarantees, benchmarks, or compatibility claims.
- For security guidance, prefer OWASP, vendor security docs, and normative specifications.
- Distinguish a recommended pattern from a hard requirement.
- Require tests and a human review for changes affecting authentication, authorization, tenant isolation, migrations, billing, secrets, or production infrastructure.

## Maintenance

This repository's `registry/skills.json` records its skill catalogue and integrity checks. The verifier ensures the expected folders and metadata are present and that recorded hashes match. Passing that check verifies file integrity only; it does not prove every engineering recommendation is correct for every application.
