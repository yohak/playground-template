# Vite 8 Playground Boilerplate

A copy-ready monorepo starter for making lots of small Vite sketches before a project becomes formal.

## Start A New Playground

Copy this repository into a new repo, then ask Codex to use `skills/init-playground/SKILL.md`.

The init skill renames the package, updates this README, and helps decide whether to keep or remove the sample project.

## Create A Sketch

Ask Codex to use `skills/create-project/SKILL.md`.

New sketches are copied from `templates/vanilla` into `projects/YYYYMMDD-slug`, added to `projects.manifest.json`, and built to `dist/projects/YYYYMMDD-slug/`.

## Commands

```sh
pnpm install
pnpm dev:gallery
pnpm test
pnpm lint
pnpm fmt:check
pnpm typecheck
pnpm build
```

## Stack

- Vite 8
- pnpm workspace
- Vanilla TypeScript
- Sass
- Vitest with happy-dom
- Oxlint and Oxfmt

React and Astro are intentionally not part of the baseline. Add them only to projects that need them.
