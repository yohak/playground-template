---
name: create-playground-project
description: このボイラープレートで新しいVite playground projectを作る。templates/vanillaをprojects/YYYYMMDD-slugにコピーし、メタデータと軽い.spec.tsテストを整える。
---

# Playground Project作成

このSkillは、このボイラープレートから作ったリポジトリに新しいスケッチ（project）を追加するときに使う。

## 手順

1. リポジトリルートを確認し、`templates/vanilla`, `projects.manifest.json`, `pnpm-workspace.yaml` があることを確認する。
2. projectディレクトリ名を `YYYYMMDD-slug` として決める。
   - `YYYYMMDD` は現在のローカル日付を使う。
   - `slug` はユーザーの希望名をlowercase ASCII、数字、hyphenに正規化する。
   - 同名ディレクトリがすでにある場合は、別のslugをユーザーに確認する。
3. `templates/vanilla` を `projects/YYYYMMDD-slug` にコピーする。
4. placeholderを置換する。
   - `__PROJECT_NAME__` -> `YYYYMMDD-slug`
   - `__PROJECT_TITLE__` -> ユーザーの依頼から作った人間向けtitle
   - `package.json` のproject個別test commandも `projects/YYYYMMDD-slug/**/*.spec.ts` を指すことを確認する。
5. `projects.manifest.json` に以下を追加する。
   - `name`: `YYYYMMDD-slug`
   - `title`: 人間向けtitle
   - `date`: `YYYY-MM-DD`
   - `path`: `./projects/YYYYMMDD-slug/`
   - `tags`: 短い配列。指定がなければ `["vanilla", "sass"]`
6. テストは軽く、スケッチの近くに置く。
   - `.spec.ts` を優先する。
   - `src/main.spec.ts` に最低限のspecを追加または維持する。
   - rootのVitestは `happy-dom` で動くため、DOM assertionも気軽に使う。
7. 複数projectで使う処理は、project内に増やし続けず `packages/shared` への切り出しを検討する。
8. 実行できる場合は、`mise exec -- pnpm fmt`, `mise exec -- pnpm test`, `mise exec -- pnpm --filter @projects/YYYYMMDD-slug test`, `mise exec -- pnpm build` を実行する。

## Frameworkメモ

標準テンプレートはVanilla TypeScript + Sass。ReactやAstroをproject単位で後から追加する場合でも、ユーザーが明示しない限りボイラープレートのbaselineには追加しない。

## 共通ライブラリメモ

最初はproject内に置く。2つ以上のprojectで繰り返し使う処理は `packages/shared` に切り出す。まとまった用途を持つようになったら、`packages/canvas` や `packages/motion` のようにdomain packageとして分ける。

## コマンド実行メモ

このリポジトリは `mise.toml` を基準にNode.jsとpnpmを管理する。AIエージェント・クラウド・CIでは、シェル初期化に依存しない `mise exec -- pnpm ...` を優先する。
