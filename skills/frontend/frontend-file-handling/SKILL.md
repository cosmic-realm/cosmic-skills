---
name: frontend-file-handling
description: Implements file selection, uploads, progress, cancellation, previews and download UX. Use when building browser file workflows or diagnosing their lifecycle and feedback. Do not use when designing backend object storage or server-side file scanning.
---

# Frontend File Handling

## Activation

Activate when building browser file workflows or diagnosing their lifecycle and feedback.

Positive example: "Build a document-reading app upload flow with progress, cancel, validation and preview cleanup."

Also applicable: "Implement a transaction export download UI that handles expired signed URLs and failed requests."

## When not to use

- Route "Design server-side upload validation, malware scanning and signed storage access." to `file-storage-security`.
- Route "Implement ordinary JSON request and error mapping unrelated to files." to `frontend-api-integration`.

## Workflow

1. Inspect supported formats, sizes, upload and download contracts, privacy, progress capability and browser support.
2. Use labeled native file selection or an accessible drop zone; provide client-side size and type feedback while treating all file metadata as untrusted on the server.
3. Use supported transport for progress, abort and retries; distinguish pending, upload complete and processing complete, and prevent accidental duplicate uploads.
4. Preview appropriate file types safely, revoke object URLs after use, avoid rendering arbitrary active content and handle filenames and signed URLs without leaking them.
5. Test allowed and denied format, oversize, cancellation, interruption, duplicate submission, preview cleanup and download failure.

## Success criteria (measurable)

- [ ] File workflow states reflect actual transport or processing outcomes and cancellation is observable.
- [ ] Invalid file tests show client feedback and independent server rejection where applicable.
- [ ] Object URLs and handlers are released and previews or downloads do not expose another user's files.

## Guardrails

- Do not trust browser MIME or extension checks as a security boundary, execute active uploaded content or log signed URLs or private file contents.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications
- https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
