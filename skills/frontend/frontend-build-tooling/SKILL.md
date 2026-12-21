---
name: frontend-build-tooling
description: Configures frontend bundlers, build scripts, browser targets, environment modes and assets. Use when repairing Vite or framework build output, dependency resolution or production configuration. Do not use when diagnosing measured browser runtime performance or deployment infrastructure.
---

# Frontend Build Tooling

## Activation

Activate when repairing Vite or framework build output, dependency resolution or production configuration.

Positive example: "Fix a Vite app that works locally but fails when served from a subpath."

Also applicable: "Review frontend build configuration so production assets and public environment variables are correct."

## When not to use

- Route "Measure slow interaction latency and optimize a large UI bundle." to `frontend-performance`.
- Route "Configure workflow permissions and automate a deployment pipeline." to `ci-cd-github-actions`.

## Workflow

1. Inspect lockfile, package manager, Node version, bundler version, scripts, browser targets and deployed base path; reproduce using the documented build.
2. Align aliases and module resolution with TypeScript and the runtime; preserve existing package manager and lockfile.
3. Treat bundled environment values as public; validate required configuration and keep server secrets outside client builds.
4. Configure assets, code splitting and source maps according to hosting and debugging policy; verify output and browser compatibility.
5. Build from a clean dependency install, preview production output at the target path and exercise route refresh, asset loads and environment-specific behavior.

- Detect the existing npm, pnpm or Yarn lockfile and packageManager field; use the matching frozen/CI install and avoid producing competing lockfiles. For Vite inspect env exposure, proxy configuration, build target and bundle output; never embed server secrets in client variables.

## Success criteria (measurable)

- [ ] Documented clean install, typecheck and production build succeed with the selected toolchain.
- [ ] Production preview resolves routes and assets at the intended base path.
- [ ] Search or inspect client artifacts for sensitive config, and verify target browser support.

## Guardrails

- Do not inject server secrets into client environment variables, disable failing checks broadly or publish source maps with sensitive content without review.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://vite.dev/guide/
- https://vite.dev/guide/build
- https://vite.dev/guide/env-and-mode
- https://docs.npmjs.com/cli/commands/npm-ci
- https://pnpm.io/cli/install
- https://yarnpkg.com/cli/install
