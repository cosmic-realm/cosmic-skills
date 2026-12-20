---
name: password-mfa-security
description: Designs secure local authentication, password storage, passkeys, MFA enrollment and recovery controls. Use when implementing password authentication, MFA or account recovery. Do not use when integrating an external identity provider or managing session expiry.
---

# Password and MFA Security

## Activation

Activate when implementing password authentication, MFA or account recovery.

Positive example: "Add passkey enrollment and safe recovery to a SaaS account."

Also applicable: "Upgrade password storage and review MFA reset controls."

## When not to use

- Route "Connect an existing enterprise SSO provider." to `authentication-sso`.
- Route "Fix browser session invalidation." to `session-security`.

## Workflow

1. Establish identity risk, current credential store, authenticator options, recovery pathways and accessibility requirements; select appropriate assurance targets.
2. Use maintained password hashing and credential libraries, versioned work factors and secure random salts; prefer phishing-resistant authenticators when suitable and design migration without plaintext passwords.
3. Define enrollment, reauthentication, step-up, recovery, rate limits and security notifications; require appropriate identity proof for sensitive MFA changes and avoid weaker recovery bypasses.
4. Test valid and invalid credentials, enrollment, recovery and revoked authenticators using synthetic accounts; verify throttling, safe errors and absence of sensitive log values.

## Success criteria (measurable)

- [ ] Stored credentials use approved hashing or authenticator mechanisms with parameters recorded.
- [ ] Enrollment and recovery require authorized identity evidence; denied cases are tested.
- [ ] Credential and recovery secrets never appear in logs or test artifacts.

## Guardrails

- Do not request existing passwords or OTPs, test against real users, or weaken recovery controls for convenience.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://csrc.nist.gov/pubs/sp/800/63/b/4/final
- https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html
