# Lightweight local offline sandbox

## Scope and deployment boundary

PR #22 introduces an actual Docker create/inspect/start/monitor/cleanup supervisor,
a small fixed C isolation probe, and a laptop profile (Intel i5-5250U, 4 logical
CPUs, 8 GB host RAM, approximately 3.78 GiB Docker RAM). No provider clients,
arbitrary agent commands, private tasks, credentials, live model evaluation,
package signing or publication are enabled. No personal laptop is changed by CI.
The existing P7 and PR #21 rehearsal and release gates remain unchanged.

The probe image contains one static binary, with no shell or model/runtime.
A trusted Linux x86-64 compiler builds it; a deterministic single-file tar is
imported into the local Docker Engine (no registry pulls or arbitrary build
context). The local immutable image ID and source/binary digest references
are recorded; a separately reviewed trusted builder is still required before
deploying on the laptop. Image labels alone are not provenance verification.
The Dockerfile describes the same scratch image. A Node 24 benchmark image
and agent/provider broker are deliberately NOT built in this increment.

## Twelve workstreams

1. Preflight: explicit allowlisted local Docker endpoint, Linux daemon, CPU/RAM,
   seccomp and CPU/memory/swap/process limits. No remote daemon or automatic
   installation. Host security and WSL virtualization remain external checks.
2. Profile: one logical CPU, 1 GiB RAM, no additional swap, 64 PIDs, 256 MiB work
   and 64 MiB tmpfs, 120 s timeout, 16 KiB total output, concurrency one.
3. Reproducible image recipe and immutable local image ID (compiler version
   affects binary identity; not a claim of cross-toolchain reproducible bytes).
4. Supervisor: fixed entrypoint, create, inspect, attach, inspect state, cleanup.
5. Host isolation: no bind mounts, Docker socket, devices, port publishing,
   privileged mode, host IPC/PID namespace or GPU.
6. Network disabled: none driver; benign probe examines loopback-only interfaces.
7. Verify actual UID, caps, no-new-privileges, seccomp, read-only root, tmpfs
   flags/write/delete and selected absent host paths. This is not an escape test.
8. Exclusive operator lock; no retry or stale lock removal; one container per run.
9. Bounded challenge over stdin and exact small result on stdout; no archive
   extraction, arbitrary command, secret or agent-provided artifact accepted.
10. Additive validation integrated into prior governance and CI; existing 144
    synthetic sessions remain synthetic and are not relabeled as Docker results.
11. Bounded sampled CPU/memory/process metrics, wall deadline, exit and OOM
    checks; force-remove only label-and-ID matched container, verify absence.
12. Mock transport regression across nine OS/Node combinations; actual fixed
    Docker probe on hosted Linux candidate job, distinct from laptop evidence.

## Usage and approval

`npm run sandbox:validate` is offline and does not contact Docker.
`npm run sandbox:preflight -- npipe:////./pipe/dockerDesktopLinuxEngine` is a
read-only daemon suitability check; use only after laptop audit approval.
On a separately approved laptop deployment, a trusted operator must first
obtain and independently verify the image ID and binary from a trusted builder.
Only then use `npm run sandbox:probe -- --approved-offline-probe LOCAL_ENDPOINT IMAGE_ID`.
The explicit flag is a caller confirmation, not proof of external authorization.
The CLI validates the supplied image metadata but cannot authenticate a malicious
local image or daemon; never run an arbitrary image. No automatic pull/import
on the laptop. `sandbox:ci-probe` is restricted to a hosted-Linux CI marker
and imports only a locally compiled fixed probe; environment flags are not a
security boundary. This command is not intended for the laptop.

The trusted host owns the Docker daemon, lock, temporary builder directory and
grader. A failed cleanup retains the lock; preserve logs/evidence and investigate
manually before considering recovery. Crash recovery, persistent cross-user
locking, host OS security and real workload isolation must be verified before
a live pilot; Docker alone is not a hard security boundary for hostile code.
Resource sampling is best-effort runtime evidence, not proof of a hard peak;
the actual cgroup limits are inspected. An unavailable sample fails the probe.
No arbitrary untrusted workload or private benchmark execution is supported.

Windows 10 security coverage, WSL/Hyper-V discrepancy, local daemon identity,
image transfer/custody and independent isolation review are still prerequisites.
Do not modify Docker Desktop settings, install WSL distributions, or deploy an
image on a personal machine without separate approval.

## References

- https://docs.docker.com/reference/cli/docker/container/create/
- https://docs.docker.com/reference/cli/docker/container/stats/
- https://docs.docker.com/reference/cli/docker/image/import/
- https://docs.docker.com/engine/security/seccomp/
- https://docs.docker.com/build/building/base-images/
- https://docs.docker.com/desktop/features/wsl/
