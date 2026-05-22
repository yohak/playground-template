# Vite 8 Playgroundボイラープレート

正式なプロジェクトにする前のスケッチを大量に作るための、コピーして使うVite 8 monorepoスターターです。

## 新しいPlaygroundを始める

このリポジトリを新しいリポジトリへコピーしてから、Codexに `docs/agent/workflows/init-playground.md` を読むよう依頼してください。

初期化workflowは、package名、このREADME、サンプルプロジェクトを残すかどうかを整えます。

## スケッチを作る

Codexに `docs/agent/workflows/create-project.md` を読むよう依頼してください。

新しいスケッチは `templates/vanilla` から `projects/YYYYMMDD-slug` へコピーされます。build結果は `dist/projects/YYYYMMDD-slug/` に出力されます。

rootの `pnpm build` は先に `dist` を削除してから、すべての `projects/*` の `build` scriptを実行します。distへ書き出すかどうかは、各projectの `package.json` の `scripts.build` で管理します。

共通ライブラリの方針は [docs/shared-libraries.md](./docs/shared-libraries.md) を参照してください。

git hookの方針は [docs/git-hooks.md](./docs/git-hooks.md) を参照してください。

## コマンド

```sh
mise install
pnpm install
pnpm hook:install
pnpm --filter @projects/<project-name> dev
pnpm test
pnpm --filter @projects/<project-name> test
pnpm lint
pnpm fmt:check
pnpm typecheck
pnpm typecheck:tsc
pnpm clean:dist
pnpm build
```

## 技術スタック

- Vite 8
- pnpm workspace
- Vanilla TypeScript with TypeScript 7 native preview
- Sass
- Vitest with happy-dom
- Oxlint and Oxfmt

`pnpm typecheck` は TypeScript 7 native preview の `tsgo` で実行します。
TS6/JavaScript実装で切り分ける場合は `pnpm typecheck:tsc` を使います。

ReactとAstroは初期構成には含めていません。必要になったプロジェクトにだけ追加してください。
