# Local verification evidence

Only commit the generated `verification-report.json` and `verification-report.md` after reviewing them. No raw Docker logs, credentials, hostnames, local paths, private benchmarks, or model outputs belong here. Evidence is self-reported; it cannot establish independent skill quality or complete host isolation.

## Integrated historical evidence

The original submitted report covers commit `dfc5f5de1f027671b2480caf9c73dc86e59c2fd2` (submission `fd0a1394d928d0b442b5533c037fc2e6ee7309d5`). Preserve both report files byte-for-byte. The evidence record binds their SHA-256 digests and the selected execution-critical source files. CI runs a strict offline reviewer:

```sh
node local-verification/evidence.js
node --test local-verification/runner.test.js local-verification/evidence.test.js
```

A passed review verifies the integrity and internal consistency of these submitted files, not the authenticity of telemetry, the truth of the host-security attestation, the configuration/nonce artifact hashes (the raw inputs were intentionally not retained), or all 272 skills' behavior. This is not a signature or an independent review. The original run predates the integration code; CI tests the new code, not a new laptop run. CPU/memory peaks are three sampled measurements, not a workload benchmark. Image cleanup indicates removal of a newly imported image or preservation of a preexisting one; it does not establish which occurred. Host-level network isolation was not independently verified.

Do not overwrite the accepted report or update the digest record merely to make CI pass. If a relevant execution input changes, review the change and obtain new evidence before accepting it; preserve the original evidence in Git history. Run the local verifier in a separate reviewed branch for any future submission. Other changes require their own regression validation, even when the selected runtime files still match. Independent review, private benchmark execution, paid evaluation, signing, release and publication remain gated separately. This evidence is not included in package distribution.
