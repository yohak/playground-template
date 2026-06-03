# Playground 初期化 workflow

このworkflowは、ボイラープレートを新しいリポジトリへコピーした直後に使う。

作業前に [コマンド実行方針](../command-policy.md) を読む。完了前には [検証方針](../verification.md) を確認する。

## 手順

1. `package.json`, `README.md`, `docs/templates/playground-readme.md`, `projects/00000000-sample` を確認する。
2. リポジトリディレクトリからplayground名が明らかでない場合は、ユーザーに確認する。
3. playground説明文をユーザーに確認する。
   - 初期化後の `README.md` 冒頭に入れる1-2文の説明として使う。
   - 目的や参加者に伝えたい前提が不明な場合は、推測で埋めずに確認する。
4. root `package.json` を更新する。
   - `name`: playground名をslug化したもの
   - `private: true` は維持する
5. `docs/templates/playground-readme.md` を元に `README.md` を全面的に書き換える。
   - `{{PLAYGROUND_TITLE}}`: playground名
   - `{{PLAYGROUND_DESCRIPTION}}`: ユーザーに確認した1-2文の説明
   - double underscore形式のplaceholderはMarkdown formatterが強調記法として変換するため使わない。
   - 初期化後READMEは、ボイラープレート説明ではなく既存リポジトリに参加する人向けの入口として書く。
   - テンプレート内の相対リンクは、root `README.md` に反映された後のパスとして扱う。
   - テンプレートにない汎用開発ガイドを追加しない。
6. `projects/00000000-sample` を残すか削除するかをユーザーに確認する。
   - 削除する場合は `projects/00000000-sample` を削除する。
7. git repositoryを初期化する。
   - `.git` がなければ `git init` を実行する。
   - すでに `.git` があれば何もしない。
   - remote設定やcommit作成は、この手順では行わない。
8. 実行環境と依存関係をインストールする。
   - `mise install` を実行し、`mise.toml` に従ってNode.jsとpnpmを用意する。
   - 続けて `mise exec -- pnpm install` を実行し、依存関係をインストールする。
   - Codexで実行する場合、pnpm store location mismatchを避けるため、`pnpm install` は最初から権限付きで実行する。
   - 初回はruntimeやpackage取得、user cache書き込みが発生する。
   - sandboxやnetwork制限で失敗した場合は、[環境由来の失敗からの復帰](../environment-recovery.md) を確認する。
   - `pnpm install` のmodules purge確認が出た場合は、コマンドで自動突破せずユーザーに確認する。
9. git hookを有効にするかユーザーに確認する。
   - 有効にする場合は `pnpm hook:install` を実行する。
   - 初回はhkのremote package取得とuser cache書き込みが発生する。
   - sandboxやnetwork制限で失敗した場合は、[環境由来の失敗からの復帰](../environment-recovery.md) を確認する。
   - 有効にしない場合は、後から `pnpm hook:install` で設定できることを伝える。
   - hookの詳しい方針は [Git hookの方針](../../git-hooks.md) を参照する。
10. ユーザーが明示しない限り、git remote設定やcommit作成は行わない。
11. 実行できる場合は、`mise exec -- pnpm fmt`, `mise exec -- pnpm test`, `mise exec -- pnpm build` を実行する。

## Project作成

初期化後にスケッチを追加するときは、[create-project workflow](./create-project.md) を使って `projects/YYYYMMDD-slug` に追加する。
