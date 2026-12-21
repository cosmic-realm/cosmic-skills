# Distribution engineering

## Offline candidate workflow
From a source checkout with npm development dependencies installed:
- `npm run release:validate`: check package identity, SemVer, lockfile, exact regular-file allowlist and catalog integrity.
- `npm run release:plan`: inspect candidate inventory and disabled publication state.
- `npm run release:build -- candidate`: create a new directory (must not exist) with two matching npm pack builds from independent staging directories, manifest, SHA256SUMS and runtime/development CycloneDX SBOM. No upload or publish.
- `npm run release:verify -- candidate`: compare archive bytes and file hashes against the current source checkout, verify SBOM checksums.
- `npm run release:sbom`: print separate inventories.
- `npm run release:smoke -- candidate`: verify then locally install the archive with scripts and network disabled; test adapters, profiles, safe upgrade/downgrade, interrupted upgrade recovery and uninstall using a synthetic prior-version fixture (not a historical registry release). Without a directory it creates and removes a temporary candidate.

Exact package paths preserve all existing released content; add new paths explicitly after review. Never add captures, logs or secrets. npm's normal exclusions are not enough. Source-only tests and development scripts may require npm ci in a checkout; the installed CLI has no runtime dependencies. Candidate bytes are reproducible within the same toolchain; SBOM metadata may include generation timestamps and is not a reproducibility target.

For upgrade/downgrade, retain a separately verified previous archive and install the selected local archive into a consumer project with npm install --offline --ignore-scripts. Invoke the selected version's CLI with --check-updates then --update. The installer preserves edited/foreign skills; never force without reviewing. On interruption stop all installers and use --recover. Transaction rollback is per target directory, not a distributed transaction across agents.

## Publication readiness (not authorized)
Verify registry name/ownership and release version uniqueness; review licenses, vulnerability reports and migration notes; confirm all CI results, artifact digest and independently reviewed behavior. Use a separately approved protected environment and npm trusted publishing OIDC on a supported hosted runner. Grant id-token: write only to an authorized dedicated publication job; no persistent token in PR CI. Sign/verify provenance against expected repository and workflow using GitHub artifact attestations or npm registry provenance where supported. SLSA build provenance describes source, builder and subject digest; unsigned local manifests do not establish source authenticity or SLSA compliance. Verify signatures before consumer use. No publication workflow is implemented.

References: https://semver.org/ ; https://docs.npmjs.com/cli/v11/configuring-npm/package-json/ ; https://docs.npmjs.com/cli/v11/commands/npm-sbom/ ; https://docs.npmjs.com/trusted-publishers/ ; https://docs.github.com/en/actions/reference/security/secure-use ; https://slsa.dev/spec/v1.2/build-provenance ; https://reproducible-builds.org/docs/definition/ .
