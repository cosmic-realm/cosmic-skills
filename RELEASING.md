# Release policy

No registry publication, public GitHub release, tag creation, paid model evaluation or signing is authorized by candidate preparation. Package metadata intentionally sets private: true. The repository has no publishing workflow or credentials.

Use a clean checkout and Node 24 / npm 11 for canonical builds. CI builds once on Linux, then verifies and installs the same archive in all nine environments. Local dirty builds are explicitly uncommitted (null source commit). Never treat unsigned manifests or checksums as authentication. See [release guide](docs/release/engineering.md).

Version policy: SemVer 2.0.0; patch fixes, minor compatible enhancements, major incompatible changes (0.x remains developmental). Never reuse released versions. The internal candidate is 0.2.0-rc.1. Confirm registry identity and ownership, migration notes, independent evaluation and security review before any separately approved release. Remove the private guard only in a specifically reviewed future change.
