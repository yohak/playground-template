---
name: init-playground
description: コピー直後のVite playgroundボイラープレートを初期化する。package metadata、READMEの名前、sample projectを残すかどうかを整える。
---

# Playground 初期化

このSkillは、ボイラープレートを新しいリポジトリへコピーした直後に使う。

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
6. git hookを有効にするかユーザーに確認する。
   - 有効にする場合は `pnpm hook:install` を実行する。
   - 有効にしない場合は、後から `pnpm hook:install` で設定できることを伝える。
7. ユーザーが明示しない限り、git remote設定やcommit作成は行わない。
8. 実行できる場合は、`mise exec -- pnpm fmt`, `mise exec -- pnpm test`, `mise exec -- pnpm build` を実行する。

## Project作成

初期化後にスケッチを追加するときは、`create-playground-project` Skillを使って `projects/YYYYMMDD-slug` に追加する。

## コマンド実行メモ

このリポジトリは `mise.toml` を基準にNode.jsとpnpmを管理する。AIエージェント・クラウド・CIでは、シェル初期化に依存しない `mise exec -- pnpm ...` を優先する。
