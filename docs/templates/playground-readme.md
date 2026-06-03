# {{PLAYGROUND_TITLE}}

{{PLAYGROUND_DESCRIPTION}}

## セットアップ

```sh
mise install
pnpm install
pnpm hook:install
```

`pnpm hook:install` は任意。commit前の軽いlint/format漏れを防ぐため、有効化を推奨する。

このREADMEでは、人間が普段実行するコマンドとして `pnpm ...` と書く。AIエージェントや非対話環境では、必要に応じて `mise exec -- pnpm ...` に読み替えて実行する。

## projectを起動する

起動したいprojectのpackage名を `projects/*/package.json` の `name` で確認する。

```sh
pnpm --filter @projects/<project-name> dev
```

## 新しいprojectを追加する

Codexに次のように依頼する。

```text
docs/agent/workflows/create-project.md を読んで、新しいprojectを追加してください。
```

新しいprojectは `projects/YYYYMMDD-slug` に作成される。

## 依存関係を追加する

外部npm packageは、必要なprojectにだけ追加する。

```sh
pnpm add <package> --filter @projects/<project-name>
```

## 検証

```sh
pnpm test
pnpm lint
pnpm fmt:check
pnpm typecheck
pnpm build
```

`pnpm build` の成果物は `dist/projects/...` に出力される。

## 技術スタック

- Vite
- pnpm workspace
- TypeScript
- Sass
- Vitest

## 関連文書

- [Git hookの方針](./docs/git-hooks.md)
- [共通ライブラリ方針](./docs/shared-libraries.md)
- [import alias 方針](./docs/import-aliases.md)
- [project作成workflow](./docs/agent/workflows/create-project.md)
