---
name: spring-security-engineering
description: Configures Spring Security filter chains, request authorization, method security, JWT resource servers, session and CSRF protections. Use when implementing or reviewing Spring application security. Do not use when the task is social login provider integration or tenant data-isolation modelling.
---

# Spring Security Engineering

## Activation
Inspect the Spring Security version and current SecurityFilterChain configuration before changing access rules.

Positive example: “Configure Spring Security authorization, JWT resource-server validation, CSRF, and method security.”

## When not to use
- Do not activate for choosing and integrating a social/OIDC identity provider; use authentication-sso.
- Do not activate for tenant data model and isolation design; use saas-multi-tenancy.

## Workflow
1. Trace the full security chain and identify stateless API routes, browser/session routes, public endpoints, actuator routes, and internal service routes.
2. Prefer explicit `SecurityFilterChain` beans and clear request matchers. Avoid broad permit rules that accidentally shadow protected routes.
3. Separate authentication mechanisms from authorization policy. Use method security for business operations that need protection beyond URL routing.
4. For JWT resource servers, use Spring Security's supported decoder/validator. Validate issuer, audience, time claims, signature and allowed algorithms; configure trusted JWK sources and rotation.
5. Decide CSRF based on credential transport and browser behaviour. Cookie-authenticated browser flows generally need CSRF protection; do not disable it reflexively for every application.
6. Configure CORS narrowly with known origins, methods and headers. CORS is not access control.
7. Keep password encoders, session fixation protection, cookie flags, logout, authentication failure handling, and account lockout/rate limits explicit.
8. Map roles/authorities to domain permissions, tenant membership and object ownership. Re-check membership after revocation.
9. Write tests for every chain: anonymous, authenticated-but-forbidden, allowed role, wrong tenant, expired/invalid token, CSRF, CORS and actuator access.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Filter chain ordering and matchers are tested.
- [ ] Public routes are intentionally allowlisted.
- [ ] JWT issuer/audience/signature/expiry are validated.
- [ ] Method-level checks cover business operations.
- [ ] CSRF/CORS choices are justified by auth mechanism.
- [ ] Negative authorization tests are present.

## Guardrails
Do not write custom JWT verification. Do not use role names from untrusted request data. Do not globally disable CSRF without analysing cookie/browser authentication. Do not rely only on URL matchers for object-level authorization.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.spring.io/spring-security/reference/
- https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html
