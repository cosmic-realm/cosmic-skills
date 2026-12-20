# Windows

Use PowerShell or Command Prompt with Node.js 22, 24 or 26, and a fresh Git
checkout (canonical LF bytes are enforced by .gitattributes).

```powershell
npm ci --ignore-scripts
npm test
node bin/install.js --tool copilot --dir "C:\Work\My Project" --skill tdd --dry-run
node bin/install.js --doctor --global --json
```

Home is resolved by Node, normally USERPROFILE. Use the native Windows client
with a Windows home; WSL clients normally resolve Linux homes. Do not use
symlinks or junctions to bridge the two. Use the installed npm .cmd shim when
PowerShell policy blocks scripts. Path collisions, locked files and malformed
manifests fail closed; consult [recovery](installation-security.md).
Symlink tests may skip if the runner cannot create file links; the new junction
regression is mandatory on Windows. Actual vendor activation is unverified.
