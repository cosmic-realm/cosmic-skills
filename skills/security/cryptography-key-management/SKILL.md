---
name: cryptography-key-management
description: Designs application cryptography and cryptographic key lifecycle using established algorithms and managed key services. Use when implementing encryption, integrity or key rotation for sensitive application data. Do not use when managing deployment secrets or storing passwords.
---

# Cryptography and Key Management

## Activation

Activate when implementing encryption, integrity or key rotation for sensitive application data.

Positive example: "Design envelope encryption for tenant documents with a managed KMS."

Also applicable: "Review key rotation strategy for encrypted application records."

## When not to use

- Route "Rotate deployment credentials in a secret store." to `infrastructure-secrets-management`.
- Route "Choose password hashing parameters." to `password-mfa-security`.

## Workflow

1. Identify data classification, threat model, confidentiality/integrity requirements, key ownership, trust boundaries and applicable constraints.
2. Select maintained cryptographic libraries and approved algorithms appropriate to use, including authenticated encryption for confidentiality and integrity; follow library guidance for nonce uniqueness and randomness.
3. Define key generation, access, separation by purpose, versioning, rotation, backup and revocation; ensure stored ciphertext metadata supports authorized decryption and migration, while limiting plaintext key exposure.
4. Test encryption/decryption, tampered ciphertext rejection, wrong-key failure and rotation using synthetic keys and data; document recovery and migration limitations.

## Success criteria (measurable)

- [ ] Algorithm, library, key purpose and lifecycle decisions are documented.
- [ ] Synthetic round-trip and integrity failure tests produce expected results.
- [ ] Rotation and key access policies preserve authorized access and deny unintended use.

## Guardrails

- Never invent cryptography, reuse nonces contrary to algorithm requirements, expose raw live keys, or perform irreversible rotation without recovery planning and approval.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html
- https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final
