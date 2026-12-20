---
name: linux-operations
description: Diagnoses Linux service, process, filesystem and resource failures with read-only host evidence. Use when a Linux host or systemd service is unhealthy. Do not use when the fault is isolated to application code or cluster scheduling.
---

# Linux Operations

## Activation

Activate when a Linux host or systemd service is unhealthy.

Positive example: "Investigate why the Spring Boot systemd unit restarts on a Linux VM."

Also applicable: "Determine why disk pressure is causing host services to fail."

## When not to use

- Route "Write a portable backup shell script." to `shell-automation`.
- Route "Find a Java heap retention bug." to `backend-performance-profiling`.

## Workflow

1. Record OS, host identity, service owner, incident window and access scope; inspect unit status and bounded journal entries before restarting anything.
2. Correlate exit codes, kernel messages, CPU and memory pressure, disk space and inodes, process limits, permissions and mounts; distinguish saturation from a crashed dependency.
3. Test one hypothesis at a time using scoped read-only commands; choose a minimal configuration correction or approved recovery procedure with rollback.
4. Recheck unit readiness, resource metrics and error logs across an agreed observation window; record residual risk and evidence.

## Success criteria (measurable)

- [ ] Host and unit identity plus time-aligned evidence identify the failure hypothesis.
- [ ] Approved correction has a reversible plan and verified service health.
- [ ] Resource and error observations show recovery or an explicit unresolved finding.

## Guardrails

- Never clear logs, kill arbitrary processes, change permissions recursively or restart production services without approval; redact host credentials.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/risk_reduction_and_recovery_operations/troubleshooting-problems-by-using-log-files
- https://www.freedesktop.org/software/systemd/man/latest/systemctl.html
