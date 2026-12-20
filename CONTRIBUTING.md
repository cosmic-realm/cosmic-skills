# Contributing

Thanks for improving Cosmic Skills.

## Add or edit a skill

1. Create or update `skills/<domain>/<skill-name>/SKILL.md`.
2. Keep one skill focused on one recognizable engineering task.
3. Write a clear routing description with both a positive trigger and a negative boundary.
4. Include one realistic positive activation example and at least two negative examples, naming the related skill when useful.
5. Give a short workflow with version-aware, authoritative references.
6. Add at least three binary, evidence-based success criteria.
7. Keep the file below 1,200 estimated tokens. Move deep references/examples into separate files and load them only when needed.
8. Update `evals/routing-cases.json` when activation boundaries change.
9. Run `npm ci --ignore-scripts` and `npm test`; also run the routing fixtures against supported agent/model versions before proposing a release.
10. Update `registry/skills.json` entries and `packs/packs.json` membership. Update hashes by running `node scripts/verify.js --update` after reviewing the changes.

## Pull request checklist

- [ ] Name, folder, and frontmatter match.
- [ ] Description has a positive trigger and a negative boundary.
- [ ] At least one positive and two negative routing examples are present.
- [ ] Workflow is actionable and version-aware.
- [ ] Success criteria are measurable and have evidence paths.
- [ ] Context footprint is below 1,200 estimated tokens.
- [ ] Routing regression fixtures are updated where needed.
- [ ] `npm test` passes.

This repository is a curated set of instructions, not a substitute for official documentation, application tests, threat modelling, or human review.
