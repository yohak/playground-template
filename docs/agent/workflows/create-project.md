# Playground Project作成 workflow

このworkflowは、このボイラープレートから作ったリポジトリに新しいスケッチ、つまりprojectを追加するときに使う。

作業前に [コマンド実行方針](../command-policy.md) を読む。完了前には [検証方針](../verification.md) を確認する。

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
   - `package.json` のproject個別test commandも `projects/YYYYMMDD-slug` を指すことを確認する。
   - 具体ファイルだけを指定する場合は、`projects/YYYYMMDD-slug/src/main.spec.ts` のように明示する。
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
   - `@packages/*` はsource aliasで解決するため、共通package用のworkspace dependencyは追加しない。
   - 詳しい方針は [共通ライブラリ方針](../../shared-libraries.md) を参照する。
   - import pathの書き方は [import alias 方針](../../import-aliases.md) を参照する。
8. 実行できる場合は、`mise exec -- pnpm fmt`, `mise exec -- pnpm test`, `mise exec -- pnpm --filter @projects/YYYYMMDD-slug test`, `mise exec -- pnpm build` を実行する。

## Frameworkメモ

標準テンプレートはVanilla TypeScript + Sass。ReactやAstroをproject単位で後から追加する場合でも、ユーザーが明示しない限りボイラープレートのbaselineには追加しない。
