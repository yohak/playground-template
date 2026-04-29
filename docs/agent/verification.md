# 検証方針

## 基本方針

- 変更内容に応じて、必要な検証だけを実行する。
- 実行した検証と、あえて省略した検証の理由を完了報告で共有する。
- project単位の変更では、まず `pnpm --filter @projects/<project-name> test` を使って狭く検証する。
- shared config、template、gallery、`packages/*` を変更した場合は `pnpm test` と `pnpm build` も実行する。

## 完了条件

タスク完了時には、少なくとも次を満たす。

- 依頼された変更が反映されている。
- 変更内容に見合った検証が完了している。
- 関連するREADME、workflow、templateの更新が必要なら反映されている。
- 新しいprojectを追加した場合、`projects.manifest.json` とproject個別のtest scriptが更新されている。
- 共通ライブラリを追加または変更した場合、利用するprojectのimportとテストが更新されている。
