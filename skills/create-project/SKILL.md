---
name: create-playground-project
description: このボイラープレートで新しい Vite playground project を作る。templates/vanilla を projects/YYYYMMDD-slug にコピーし、メタデータと軽い .spec.ts テストを整える。
---

# Playground Project 作成

この Skill は、このボイラープレートから作ったリポジトリに新しいスケッチ/project を追加するときに使う。

## 手順

1. repo root を確認し、`templates/vanilla`, `projects.manifest.json`, `pnpm-workspace.yaml` があることを確認する。
2. project ディレクトリ名を `YYYYMMDD-slug` として決める。
   - `YYYYMMDD` は現在のローカル日付を使う。
   - `slug` はユーザーの希望名を lowercase ASCII、数字、hyphen に正規化する。
   - 同名ディレクトリがすでにある場合は、別の slug をユーザーに確認する。
3. `templates/vanilla` を `projects/YYYYMMDD-slug` にコピーする。
4. placeholder を置換する。
   - `__PROJECT_NAME__` -> `YYYYMMDD-slug`
   - `__PROJECT_TITLE__` -> ユーザーの依頼から作った人間向け title
   - `package.json` の project 個別 test command も `projects/YYYYMMDD-slug/**/*.spec.ts` を指すことを確認する。
5. `projects.manifest.json` に以下を追加する。
   - `name`: `YYYYMMDD-slug`
   - `title`: 人間向け title
   - `date`: `YYYY-MM-DD`
   - `path`: `./projects/YYYYMMDD-slug/`
   - `tags`: 短い配列。指定がなければ `["vanilla", "sass"]`
6. テストは軽く、スケッチの近くに置く。
   - `.spec.ts` を優先する。
   - `src/main.spec.ts` に最低限の spec を追加または維持する。
   - root の Vitest は `happy-dom` で動くため、DOM assertion も気軽に使う。
7. 複数 project で使う処理は、project 内に増やし続けず `packages/shared` への切り出しを検討する。
8. 可能なら `mise exec -- pnpm fmt`, `mise exec -- pnpm test`, `mise exec -- pnpm --filter @projects/YYYYMMDD-slug test`, `mise exec -- pnpm build` を実行する。

## Framework メモ

標準テンプレートは Vanilla TypeScript + Sass。React や Astro は project 単位で後から追加してよいが、ユーザーが明示しない限りボイラープレートの baseline には追加しない。

## 共通ライブラリメモ

最初は project 内に置く。2つ以上の project で繰り返し使う処理は `packages/shared` に切り出す。まとまった用途を持つようになったら、`packages/canvas` や `packages/motion` のように domain package として分ける。

## コマンド実行メモ

この repo は `mise.toml` を基準に Node.js と pnpm を管理する。AI エージェント・クラウド・CI では、シェル初期化に依存しない `mise exec -- pnpm ...` を優先する。
