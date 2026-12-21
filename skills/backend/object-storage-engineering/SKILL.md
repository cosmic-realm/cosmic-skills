---
name: object-storage-engineering
description: Implements S3-compatible object storage clients, private buckets, multipart transfers, lifecycle and tenant-scoped object operations. Use when integrating S3 or MinIO object storage. Do not use when the primary task is upload threat modeling or relational persistence.
---

# Object Storage Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Build a tenant-scoped S3-compatible multipart upload and download workflow".
Positive example: "Configure MinIO-compatible object keys and lifecycle rules".

## When not to use
- Route "Threat-model signed upload permissions" to `file-storage-security`.
- Route "Design relational document metadata schema" to `relational-data-modeling`.

## Workflow
1. Inspect SDK and storage provider/version; use supported endpoint/addressing and credential chain. Model opaque object keys with tenant ownership stored and authorized in the application.
2. Keep buckets private; use least privilege scoped to required prefixes/actions and server-side encryption. Avoid exposing provider credentials to browsers.
3. Issue short-lived scoped presigned requests after authorization; validate allowed size/type and object ownership on completion. Use unique keys, checksum verification and bounded multipart transfer.
4. Define lifecycle for incomplete uploads, versions/deletion and retention; reconcile database metadata and object state through idempotent cleanup, not a pretend cross-system transaction.
5. Test wrong tenant/key, expired URL, interrupted multipart upload, checksum mismatch, duplicate completion, provider outage and authorized delete against disposable storage or SDK mocks.

## Success criteria (measurable)
- [ ] Unauthorized object access and expired URLs fail.
- [ ] Multipart failure and cleanup are tested.
- [ ] Lifecycle and metadata reconciliation policy documented.

## Guardrails
Presigned URLs are bearer capabilities; do not log them, expose buckets publicly or delete live objects without approval. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html
