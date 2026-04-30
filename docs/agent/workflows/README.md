# Agent Workflows

このディレクトリには、このテンプレート専用の作業手順を置く。

## Skillではなくworkflowとして扱う理由

Skillは、Codexにインストールして複数のリポジトリで再利用する能力拡張として扱う。

Workflowは、このリポジトリの構造や運用に強く依存する作業手順として扱う。

このテンプレートの初期化やproject追加は、`templates/vanilla`、`projects.manifest.json`、`pnpm-workspace.yaml` などの構造に依存する。そのため、インストール可能なSkillではなく、このリポジトリ内のworkflowとして管理する。

## 使い方

エージェントは、ユーザーがworkflow名を明示しなくても、自然言語の依頼から該当するworkflowを選ぶ。

- [init-playground.md](./init-playground.md): コピー直後のリポジトリを初期化する。
- [create-project.md](./create-project.md): 新しいplayground projectを追加する。

## 依頼例

- 「リポジトリを初期化したい」
- 「このテンプレートを新しいリポジトリとして使い始めたい」
- 「コピー直後のセットアップをしたい」
  - [init-playground.md](./init-playground.md) を読む。
- 「プロジェクトを新規で作りたい」
- 「新しいスケッチを追加したい」
- 「projects配下に追加したい」
  - [create-project.md](./create-project.md) を読む。

「新しいプロジェクト」が、playground内のproject追加ではなく別リポジトリの初期化を指す可能性がある場合は、ユーザーに確認する。

## 追加方針

- YAML front matterに頼らず、本文とリンクで導線を作る。
- 共通の実行ルールは各workflowに重複させず、[command-policy.md](../command-policy.md) を参照する。
- 完了前の検証方針は [verification.md](../verification.md) を参照する。
- workflowは1つの作業に絞り、汎用的な開発ガイドにしない。
