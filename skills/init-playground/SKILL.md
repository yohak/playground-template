---
name: init-playground
description: コピー直後の Vite playground ボイラープレートを初期化する。package metadata、README の名前、sample project を残すかどうかを整える。
---

# Playground 初期化

この Skill は、ボイラープレートを新しいリポジトリへコピーした直後に使う。

## 手順

1. `package.json`, `README.md`, `projects.manifest.json`, `projects/00000000-sample` を確認する。
2. repo ディレクトリから playground 名が明らかでない場合は、ユーザーに確認する。
3. root `package.json` を更新する。
   - `name`: playground 名を slug 化したもの
   - `private: true` は維持する
4. `README.md` を更新する。
   - title は新しい playground 名に合わせる。
   - project 作成、test、build の簡潔な使い方は残す。
5. `projects/00000000-sample` を残すか削除するかをユーザーに確認する。
   - 残す場合は manifest entry を維持する。
   - 削除する場合は `projects/00000000-sample` を削除し、`projects.manifest.json` を `{ "projects": [] }` にする。
6. ユーザーが明示しない限り、git remote 設定や commit 作成は行わない。
7. 可能なら `mise exec -- pnpm fmt`, `mise exec -- pnpm test`, `mise exec -- pnpm build` を実行する。

## Project 作成

初期化後にスケッチを追加するときは、`create-playground-project` Skill を使って `projects/YYYYMMDD-slug` に追加する。

## コマンド実行メモ

この repo は `mise.toml` を基準に Node.js と pnpm を管理する。AI エージェント・クラウド・CI では、シェル初期化に依存しない `mise exec -- pnpm ...` を優先する。
