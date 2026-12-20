---
name: secure-serialization-deserialization
description: Hardens application parsing and object serialization with safe formats, schemas and resource bounds. Use when handling untrusted serialized objects or complex structured payloads. Do not use when designing API contracts generally or fuzzing a parser.
---

# Secure Serialization and Deserialization

## Activation

Activate when handling untrusted serialized objects or complex structured payloads.

Positive example: "Review a Java service that processes externally supplied structured data."

Also applicable: "Replace unsafe polymorphic object parsing with fixed typed schemas."

## When not to use

- Route "Design an OpenAPI contract for a new endpoint." to `api-contracts-openapi`.
- Route "Create a coverage-guided local parser fuzz target." to `security-fuzzing`.

## Workflow

1. Inventory untrusted parsers, formats, libraries, supported schemas and size/depth constraints; identify implicit type resolution and application trust boundaries.
2. Prefer simple data formats and explicit DTO/schema mapping; disable unsafe type instantiation and unnecessary external resource resolution using supported library settings.
3. Enforce allowed fields/types, depth, size and processing limits before expensive work; handle malformed input and unknown fields consistently, and isolate parsing where appropriate.
4. Test small synthetic valid, invalid, oversized and unexpected-type examples locally; verify safe errors, no unwanted side effects and bounded processing.

## Success criteria (measurable)

- [ ] Parser uses explicit schema/type policy and supported library settings.
- [ ] Malformed and oversized local samples fail safely within stated resource limits.
- [ ] Unexpected type handling and trusted format compatibility are documented.

## Guardrails

- Do not generate gadget chains, exploit samples for real targets or process untrusted arbitrary object streams outside isolation.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
