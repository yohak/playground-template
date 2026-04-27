---
name: init-playground
description: Initialize a freshly copied Vite playground boilerplate repo by renaming package metadata, updating README identity, and deciding whether to keep or remove the sample project.
---

# Init Playground

Use this skill immediately after the boilerplate has been copied into a new repository.

## Workflow

1. Inspect `package.json`, `README.md`, `projects.manifest.json`, and `projects/00000000-sample`.
2. Ask for the playground name if it is not clear from the repo directory.
3. Update root `package.json`:
   - `name`: slugified playground name
   - keep `private: true`
4. Update `README.md`:
   - Title should match the new playground name.
   - Keep the concise usage instructions for creating projects, testing, and building.
5. Ask whether to keep or remove `projects/00000000-sample`.
   - If keeping it, leave its manifest entry intact.
   - If removing it, delete `projects/00000000-sample` and set `projects.manifest.json` to `{ "projects": [] }`.
6. Do not configure git remotes or create commits unless the user explicitly asks.
7. Run `pnpm fmt`, `pnpm test`, and `pnpm build` when practical.

## Project Creation

After initialization, use the `create-playground-project` skill to add sketches under `projects/YYYYMMDD-slug`.
