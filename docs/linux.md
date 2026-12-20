# Linux

Install a supported Node.js LTS line (22, 24 or 26). In a fresh checkout:

```sh
npm ci --ignore-scripts
npm test
node bin/install.js --tool all-supported --skill tdd --dry-run
node bin/install.js --doctor --json
npm run package:smoke
```

Use a real project or home directory with normal user permissions. Do not
run the installer as root to bypass unsafe paths or permission errors.
Case-sensitive filesystems can contain case-colliding names; the installer
rejects them for portability. Remote Linux, containers and WSL have separate
homes and discovery contexts. See [compatibility](compatibility.md).
