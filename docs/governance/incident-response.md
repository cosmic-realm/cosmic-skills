# Vulnerability triage and incident response

Report privately to the owner or GitHub private reporting if enabled. Do not assume
the feature is enabled, a staffed response team exists, or a service SLA applies.
Avoid public secrets, exploit payloads, private captures and personal information.
Record issue identifier, affected skill/action/version/digest, trust boundary,
impact, minimal safe reproduction and mitigation. Restrict evidence access.

| Severity | Example | Proposed initial triage target |
| --- | --- | --- |
| Critical | Compromised artifact, credential exposure, unsafe privileged execution | 24 hours |
| High | Authorization, tenant isolation or injection bypass | 72 hours |
| Medium | Scoped validation or compatibility flaw | 7 days |
| Low | Non-exploitable documentation gap | 30 days |

These are targets, not guarantees. Escalate credible active compromise immediately.
Contain: stop affected release/evaluation, isolate compromised workspaces and
disable affected integration only with appropriate authorization. If credentials
were exposed, notify the owner to revoke/rotate via authorized controls. Preserve
minimal forensic evidence securely; avoid copying sensitive data into PRs.
Assess affected revisions and dependents; prepare a focused patch/revert PR and
tests, verify exact manifests/checksums and all nine environments. Independently
review remediation, record decision and recovery evidence, communicate safe
migration privately, and publish an advisory only after owner approval.
Close with root cause, prevention tests, outstanding risks and follow-up owners.
No automatic credential rotation, settings changes, disclosure or publication.
