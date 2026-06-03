# Vite 8 Playgroundボイラープレート

正式なプロジェクトにする前のスケッチを大量に作るためにコピーして使うVite 8 monorepoスターター。

## 新しいPlaygroundを始める

このリポジトリを新しいリポジトリへコピーしてから、Codexに `docs/agent/workflows/init-playground.md` を読むよう依頼する。

初期化workflowでは、package名の更新、サンプルプロジェクトの扱い、初期化後READMEの整備を扱う。

初期化後のREADMEは [docs/templates/playground-readme.md](./docs/templates/playground-readme.md) を元に、そのplaygroundへ参加する人向けの入口として全面的に書き換える。

## スケッチを作る

Codexに `docs/agent/workflows/create-project.md` を読むよう依頼する。

新しいスケッチは `templates/vanilla` から `projects/YYYYMMDD-slug` へコピーされる。buildの成果物は `dist/projects/YYYYMMDD-slug/` に出力される。

rootの `pnpm build` は、先に `dist` を削除してから、すべての `projects/*` の `build` scriptを実行する。distへ書き出すかどうかは、各projectの `package.json` の `scripts.build` で管理する。

共通ライブラリの方針は [docs/shared-libraries.md](./docs/shared-libraries.md) を参照する。

git hookの方針は [docs/git-hooks.md](./docs/git-hooks.md) を参照する。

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

`pnpm typecheck` は TypeScript 7 native preview の `tsgo` で実行する。
TS6/JavaScript実装で切り分ける場合は `pnpm typecheck:tsc` を使う。

ReactとAstroは初期構成には含めていない。必要になったプロジェクトにだけ追加する。
