---
name: frontend-security
description: Reviews browser trust boundaries, DOM injection, client-visible secrets, storage, content security and cross-origin interactions. Use when implementing or remediating frontend browser security controls. Do not use when the primary task is the backend threat model or login UX.
---

# Frontend Security

## Activation

Activate when implementing or remediating frontend browser security controls.

Positive example: "Audit a React document viewer for untrusted HTML, unsafe links and sensitive browser storage."

Also applicable: "Review a frontend deployment for leaked environment secrets, frame exposure and CSP violations."

## When not to use

- Route "Perform a backend threat model across services and databases." to `application-security`.
- Route "Implement session expiry and login navigation behavior." to `frontend-authentication`.

## Workflow

1. Map untrusted data sources to DOM sinks, URL handling, browser storage, cross-origin messaging and third-party scripts; identify sensitive data and real trust boundaries.
2. Prefer safe text rendering and vetted sanitization only for required rich content; constrain URL schemes and validate message origin, source and schema.
3. Inspect build artifacts and storage for secrets or unnecessary personal data; evaluate cookie and CSRF requirements with backend owners.
4. Review CSP, frame protection and CORS at the actual serving layer; test staged policy changes and avoid weakening protections for convenience.
5. Use controlled regression fixtures for unsafe content, malicious URLs and untrusted messages; document verified issues, severity and remediation evidence.

## Success criteria (measurable)

- [ ] Tests demonstrate untrusted input remains inert in affected rendering paths and unsafe URLs or messages are rejected.
- [ ] Client artifacts and persistent storage contain no newly introduced credentials or unauthorized sensitive data.
- [ ] Actual response headers and cross-origin behavior match the reviewed policy or exceptions are documented.

## Guardrails

- Never execute untrusted scripts, expose live secrets, disable CSP or CORS protections wholesale, or use a UI check as backend authorization.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
