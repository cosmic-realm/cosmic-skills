# Installation security and recovery

The installer has no runtime dependencies. Development validation requires the
pinned YAML parser; run `npm ci --ignore-scripts` before `npm test`.

## Safety checks

- A selected project or home directory must exist and must not itself be a
  symbolic link. Its canonical path is the installation boundary; all paths
  beneath it are checked with lstat. Symbolic links and non-regular filesystem
  entries in selected sources or targets are rejected, including with --force.
- Registry names, paths and SHA-256 hashes are validated. Every selected source
  is verified before normal installs, forced installs, update checks, updates
  or dry runs. Uninstall does not depend on source files.
- All selected destinations are preflighted before any mutation. Malformed
  manifests are rejected, not silently discarded. The existing manifest name and
  checksum format remain compatible. Unknown valid ownership entries are retained.
- Identical managed installations are no-ops. User-owned/edited folders are
  preserved unless the user explicitly requests --force; uninstall removes only
  unchanged managed folders. Shared-root removal also requires
  `--confirm-shared-removal` after reviewing the consumers in `--dry-run`.
  Ownership remains directory-based, not agent-specific.
- Each destination directory uses a private transaction folder as an exclusive
  installer lock. All replacements are staged and checksummed before promotion.
  Old folders are renamed to backups; manifest publication uses a temporary file
  and same-filesystem rename, never writes through an existing manifest inode.
  A journal records original and intended state. Failed transactions roll back;
  successful ones discard temporary files.

## Recover after interruption

Stop all installers and agents that may modify the selected destination. Then run:

```sh
node bin/install.js --tool codex --dir /path/to/project --recover
# or for a global install
node bin/install.js --tool codex --global --recover
```

Use the same tool selection and scope as the interrupted installation. Recovery
rolls back an uncommitted journal, or finishes cleaning up a committed journal.
It refuses unexpected target/manifest contents; if it reports manual recovery
required, preserve the transaction folder and its backups, inspect them before
making edits, and do not delete the journal prematurely. A missing journal with
nonempty transaction folder also requires manual inspection. A dry run never
recovers or writes anything.

## Boundaries and limitations

Transactions are per distinct destination directory, not across multiple tool
locations. An earlier location can complete before a later location fails.
Replacing an existing directory requires multiple renames, so readers may observe
a brief absence; manifest publication is atomic on supported local filesystems.
This is process-interruption recovery, not a guarantee of durability against
power loss or network-filesystem failures. The installer assumes the checkout,
registry and selected destination are trusted and not concurrently modified by
hostile processes. Path checks and exclusive locks protect against preexisting
unsafe paths and cooperating installers; they are not an OS sandbox or a guarantee
against adversarial filesystem races. Checksums establish consistency with the
local registry, not cryptographic publisher authenticity.
