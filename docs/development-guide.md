# 開発ガイド

## この文書の役割

この文書では、日常的なコマンド実行と検証の運用ルールを定める。

## 開発環境

- Node.jsとpnpmの実行環境は `mise.toml` を基準に管理する。
- 初回セットアップでは `mise install` を実行する。
- 依存関係のインストールは `mise exec -- pnpm install` を利用する。
- git hookを有効にする場合は、依存関係のインストール後に `pnpm hook:install` を実行する。
- ターミナルで `mise activate` を済ませていれば `pnpm ...` だけでも実行できる。
- AIエージェント、クラウド、CIでは、シェル初期化に依存しない `mise exec -- pnpm ...` を優先する。

この文書では、簡潔さのため、以降のコマンド例を `pnpm ...` と表記する。必要に応じて `mise exec -- pnpm ...` に読み替える。

## コマンド実行の前提

- ターミナル操作は、人間が普段実行する自然なコマンドを前提にする。
- `--store-dir` は使用禁止。CIキャッシュや権限問題など、明確な必要がある場合のみ、理由を説明して事前に相談する。
- `CI=true` は原則使用禁止。CI環境の再現が必要な場合のみ、理由を説明して事前に相談する。

## 日常的に使うコマンド

- `pnpm dev:gallery`: project一覧のgalleryを起動する。
- `pnpm hook:install`: hkのgit hookをこのリポジトリに設定する。
- `pnpm hook:check`: hkで変更対象のlint/format checkを実行する。
- `pnpm hook:fix`: hkで変更対象のlint/format fixを実行する。
- `pnpm --filter @projects/<project-name> dev`: 個別projectを起動する。
- `pnpm test`: すべてのprojectの `.spec.ts` を実行する。
- `pnpm --filter @projects/<project-name> test`: 個別projectのテストだけを実行する。
- `pnpm lint`: Oxlintを実行する。
- `pnpm lint:styles`: StylelintでCSS/SCSSを検証する。
- `pnpm fmt`: Oxfmtで整形する。
- `pnpm fmt:check`: Oxfmtの整形確認を実行する。
- `pnpm typecheck`: TypeScriptの型チェックを実行する。
- `pnpm build`: galleryとすべてのprojectをbuildする。

## 品質ツール

このリポジトリでは、TypeScriptにはOxc、CSS/SCSSにはStylelintを使う。

- code lint: `oxlint`
- style lint: `stylelint`
- format: `oxfmt`
- git hook: `hk`
- test: `vitest`
- DOM stub: `happy-dom`

git hookの詳しい方針は [docs/git-hooks.md](./git-hooks.md) を参照する。

## 検証方針

- 変更内容に応じて、必要な検証だけを実行する。
- 実行した検証と、あえて省略した検証の理由を完了報告で共有する。
- project単位の変更では、まず `pnpm --filter @projects/<project-name> test` を使って狭く検証する。
- shared config、template、gallery、`packages/*` を変更した場合は `pnpm test` と `pnpm build` も実行する。

## 完了条件

タスク完了時には、少なくとも次を満たす。

- 依頼された変更が反映されている。
- 変更内容に見合った検証が完了している。
- 関連するREADME、Skill、templateの更新が必要なら反映されている。
- 新しいprojectを追加した場合、`projects.manifest.json` とproject個別のtest scriptが更新されている。
- 共通ライブラリを追加または変更した場合、利用するprojectの依存関係とテストが更新されている。
