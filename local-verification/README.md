# One-command Windows verification

Run from a clean, trusted checkout of this branch with Docker Desktop already running in Linux-container mode and Git installed:

```powershell
.\scripts\local-sandbox-verify.ps1
```

Use a normal, non-administrator PowerShell session. Do not change execution policy or security settings to make the script run. If blocked, stop and report the reason. Approve the official portable Node ZIP and locked npm dependency by typing DOWNLOAD. This setup uses network access only for those downloads; the regression suite is offline in design (host network is not forcibly disabled). The container has no network. Confirm host security coverage and type DEPLOY separately before importing and launching the fixed benign probe. If host security cannot be established, do not deploy.

Node and dependencies are placed in a temporary Git archive snapshot; your installed Node, global config, working-tree dependencies, and Docker/WSL settings remain untouched. The probe is a checksum-pinned static x86-64 executable built from the merged PR22 source. It is imported directly, without a registry/base image or external compiler on the laptop. The bundle is not independently signed or reproducibly verified; review source and manifest before trusting it. It is not part of the published package. The existing PR22 supervisor enforces a single probe, 1 CPU, 1024 MiB memory, 64 PIDs, read-only root, no network, no bind mounts, non-root UID, bounded output, timeout and ownership-checked cleanup. These safeguards do not prove resistance to container escapes.

The script writes only the two review reports under `reports/local-verification` and deletes temporary setup files. Declined or failed stages are recorded as such. Review the reports before manually adding and pushing them. No agent, model, live evaluation, release or package publication is invoked. If cleanup fails, stop and inspect only the owned probe resources; never globally prune Docker.

For the integrated historical evidence, run `node local-verification/evidence.js` (no downloads, Docker, or model calls). See [evidence review and limitations](../reports/local-verification/README.md). Future laptop runs should use a separate branch so that the accepted evidence is not silently overwritten.
