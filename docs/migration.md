# Initial migration

Source: [backend-engineering-agent-skills](https://github.com/cosmic-realm/backend-engineering-agent-skills), commit `100a624a0742e1f79feabc46efa1e15940661fd3`.

The source tree contains 58 published skill files plus an authoring template. All 58 skill contents and their original directory checksums are preserved. Each has one canonical domain and retains its original topic-pack membership. The registry uses descriptions extracted from frontmatter to avoid stale metadata. The old split archive bundles and backend-specific setup instructions are excluded because the extracted skills are already present.

The installer preserves the original ownership manifest filename for compatibility with existing managed installations. Installed skill names remain unchanged. Existing edited or foreign files remain protected by default.

The first migration establishes structure and deterministic validation. Routing fixtures cover every skill; model-based evaluation and measured activation accuracy are future work. The existing platform paths are inherited from the source and have local filesystem tests. Live agent compatibility, Cursor, frontend skills and expanded QA coverage remain to be verified or added.
