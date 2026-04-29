# コマンド一覧

コマンドを実行する前に [command-policy.md](./command-policy.md) を読む。

## セットアップ

- `mise install`: `mise.toml` に従ってNode.jsとpnpmを用意する。
- `pnpm install`: 依存関係をインストールする。
- `pnpm hook:install`: hkのgit hookをこのリポジトリに設定する。

## 日常的に使うコマンド

- `pnpm dev:gallery`: project一覧のgalleryを起動する。
- `pnpm --filter @projects/<project-name> dev`: 個別projectを起動する。
- `pnpm test`: すべてのprojectの `.spec.ts` を実行する。
- `pnpm --filter @projects/<project-name> test`: 個別projectのテストだけを実行する。
- `pnpm lint`: code lintとstyle lintを実行する。
- `pnpm lint:code`: OxlintでJS/TSを検証する。
- `pnpm lint:styles`: StylelintでCSS/SCSSを検証する。
- `pnpm fmt`: Oxfmtで整形する。
- `pnpm fmt:check`: Oxfmtの整形確認を実行する。
- `pnpm typecheck`: TypeScriptの型チェックを実行する。
- `pnpm build`: galleryとすべてのprojectをbuildする。

## Git hook

- `pnpm hook:check`: hkで変更対象のlint/format checkを実行する。
- `pnpm hook:fix`: hkで変更対象のlint/format fixを実行する。

詳しい方針は [Git hookの方針](../git-hooks.md) を参照する。

## 補足: 品質ツール

- code lint: `oxlint`
- style lint: `stylelint`
- format: `oxfmt`
- git hook: `hk`
- test: `vitest`
- DOM stub: `happy-dom`
