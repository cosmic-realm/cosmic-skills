---
name: file-storage-security
description: Implements secure SaaS file and media uploads, object storage access, validation, signed URLs, tenant isolation, and lifecycle controls. Use for CMS assets, documents, exports, or user uploads. Do not use when the task is relational data modelling or CMS workflow design without file handling.
---

# File Storage Security

## Activation
Treat file names, MIME types, metadata and file contents as untrusted.

Positive example: “Secure tenant-owned document uploads with validation, private object storage, and short-lived signed URLs.”

## When not to use
- Do not activate for generic relational data modelling; use mysql-schema-design.
- Do not activate for general CMS content schema and publishing workflow design; use saas-cms-builder.

## Workflow
1. Define allowed file categories, maximum size, retention, public/private status, tenant ownership and processing requirements.
2. Validate extension, declared content type, detected file signature and parser behaviour; do not trust the client MIME header alone.
3. Generate server-side object keys. Normalize names and prevent path traversal, overwrite, and cross-tenant collisions.
4. Enforce tenant and object authorization before upload, download, delete, copy, preview, or signed-URL creation. Prefixes alone are not authorization.
5. Store private files in private buckets/containers. Issue short-lived, narrowly scoped signed URLs only after authorization.
6. Apply malware scanning or content disarm/reconstruction when threat model and infrastructure support it. Quarantine pending files before publication.
7. Strip sensitive metadata where appropriate, process images/documents in sandboxed workers, and limit decompression bombs/zip expansion.
8. Use encryption in transit and at rest, least-privilege storage identities, access logging, lifecycle rules and backups.
9. Test malicious extensions, mismatched MIME, oversized files, traversal, duplicate names, expired URL, tenant A/B access and deletion propagation.

## Success criteria (measurable)
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Server generates storage keys.
- [ ] File content/type/size are validated.
- [ ] Private objects require authorization.
- [ ] Signed URLs are time-limited and operation-scoped.
- [ ] Tenant isolation covers object key, metadata and retrieval.
- [ ] Quarantine, scanning and retention policies are defined.

## Guardrails
Do not serve user uploads directly from an executable web root. Do not rely on random object names for access control. Do not expose raw storage credentials or permanent public URLs for private content.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/
