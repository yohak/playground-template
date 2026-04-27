---
name: create-playground-project
description: Create a new Vite playground project in this boilerplate by copying templates/vanilla into projects/YYYYMMDD-slug, updating project metadata, and adding a lightweight .spec.ts test.
---

# Create Playground Project

Use this skill when the user wants to add a new sketch/project to a repo created from this boilerplate.

## Workflow

1. Inspect the repo root and confirm `templates/vanilla`, `projects.manifest.json`, and `pnpm-workspace.yaml` exist.
2. Derive the project directory name as `YYYYMMDD-slug`.
   - Use the current local date for `YYYYMMDD`.
   - Slugify the requested name with lowercase ASCII, numbers, and hyphens.
   - If the directory already exists, ask for a different slug.
3. Copy `templates/vanilla` to `projects/YYYYMMDD-slug`.
4. Replace placeholders:
   - `__PROJECT_NAME__` -> `YYYYMMDD-slug`
   - `__PROJECT_TITLE__` -> a human-readable title from the user request
5. Update `projects.manifest.json` by appending:
   - `name`: `YYYYMMDD-slug`
   - `title`: human-readable title
   - `date`: `YYYY-MM-DD`
   - `path`: `./projects/YYYYMMDD-slug/`
   - `tags`: a short array, defaulting to `["vanilla", "sass"]`
6. Keep tests cheap and close to the sketch:
   - Prefer `.spec.ts` files.
   - Add or keep at least one basic spec in `src/main.spec.ts`.
   - Use DOM assertions freely; root Vitest runs with `happy-dom`.
7. Run `pnpm fmt`, `pnpm test`, and `pnpm build` when practical.

## Framework Notes

The default template is Vanilla TypeScript + Sass. React or Astro may be added later on a per-project basis, but do not add them to the boilerplate baseline unless the user explicitly asks.
