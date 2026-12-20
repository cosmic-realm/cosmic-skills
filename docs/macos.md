# macOS

Use Node.js 22, 24 or 26 from a trusted installation. Run `npm ci --ignore-scripts`
and `npm test`. For a local project use:

```sh
node bin/install.js --tool cursor --dir "$HOME/Work/My Project" --pack frontend --dry-run
node bin/install.js --doctor --global
```

Many macOS volumes are case-insensitive and Unicode-normalizing. The installer
refuses ambiguous names rather than overwriting another folder. Use a real
existing project directory; do not point at a linked skill root. No elevated
permissions are needed. Remote sessions have separate environments.
See [compatibility](compatibility.md).
