# Playground 初期化 workflow

このworkflowは、ボイラープレートを新しいリポジトリへコピーした直後に使う。

作業前に [コマンド実行方針](../command-policy.md) を読む。完了前には [検証方針](../verification.md) を確認する。

## 手順

1. `package.json`, `README.md`, `projects.manifest.json`, `projects/00000000-sample` を確認する。
2. リポジトリディレクトリからplayground名が明らかでない場合は、ユーザーに確認する。
3. root `package.json` を更新する。
   - `name`: playground名をslug化したもの
   - `private: true` は維持する
4. `README.md` を更新する。
   - titleは新しいplayground名に合わせる。
   - project作成、test、buildの簡潔な使い方は残す。
5. `projects/00000000-sample` を残すか削除するかをユーザーに確認する。
   - 残す場合はmanifest entryを維持する。
   - 削除する場合は `projects/00000000-sample` を削除し、`projects.manifest.json` を `{ "projects": [] }` にする。
6. git repositoryを初期化する。
   - `.git` がなければ `git init` を実行する。
   - すでに `.git` があれば何もしない。
   - remote設定やcommit作成は、この手順では行わない。
7. 実行環境と依存関係をインストールする。
   - `mise install` を実行し、`mise.toml` に従ってNode.jsとpnpmを用意する。
   - 続けて `mise exec -- pnpm install` を実行し、依存関係をインストールする。
   - Codexで実行する場合、pnpm store location mismatchを避けるため、`pnpm install` は最初から権限付きで実行する。
   - 初回はruntimeやpackage取得、user cache書き込みが発生する。
   - sandboxやnetwork制限で失敗した場合は、[環境由来の失敗からの復帰](../environment-recovery.md) を確認する。
   - `pnpm install` のmodules purge確認が出た場合は、コマンドで自動突破せずユーザーに確認する。
8. git hookを有効にするかユーザーに確認する。
   - 有効にする場合は `pnpm hook:install` を実行する。
   - 初回はhkのremote package取得とuser cache書き込みが発生する。
   - sandboxやnetwork制限で失敗した場合は、[環境由来の失敗からの復帰](../environment-recovery.md) を確認する。
   - 有効にしない場合は、後から `pnpm hook:install` で設定できることを伝える。
   - hookの詳しい方針は [Git hookの方針](../../git-hooks.md) を参照する。
9. ユーザーが明示しない限り、git remote設定やcommit作成は行わない。
10. 実行できる場合は、`mise exec -- pnpm fmt`, `mise exec -- pnpm test`, `mise exec -- pnpm build` を実行する。

## Project作成

初期化後にスケッチを追加するときは、[create-project workflow](./create-project.md) を使って `projects/YYYYMMDD-slug` に追加する。
