# Agent Docs

このディレクトリは、エージェントが必要なときに最小限だけ読むための文書を置く。

## 場面別に読むもの

- コマンドを実行する前に [command-policy.md](./command-policy.md) を読む。
- 使うコマンドを探すときは [commands.md](./commands.md) を読む。
- 完了前には [verification.md](./verification.md) を読む。
- 非TTY、sandbox、cache、networkなど環境由来の失敗が出たら [environment-recovery.md](./environment-recovery.md) を読む。
- 定型作業を行うときは [workflows/](./workflows/README.md) から該当するworkflowを読む。
- import pathやalias設定を確認・変更するときは [import alias 方針](../import-aliases.md) を読む。

## 自然言語の依頼から選ぶworkflow

ユーザーがworkflow名を明示しなくても、次の依頼では該当するworkflowを読む。

- 「リポジトリを初期化したい」「このテンプレートを新しいリポジトリとして使い始めたい」「コピー直後のセットアップをしたい」
  - [init-playground.md](./workflows/init-playground.md) を読む。
- 「プロジェクトを新規で作りたい」「新しいスケッチを追加したい」「projects配下に追加したい」
  - [create-project.md](./workflows/create-project.md) を読む。

どのworkflowに該当するか迷う場合は、[workflows/README.md](./workflows/README.md) を確認する。

## 人間も読む文書

次の文書は、エージェント専用ではなく人間も読む運用文書として扱う。

- [Git hookの方針](../git-hooks.md)
- [共通ライブラリ方針](../shared-libraries.md)
- [import alias 方針](../import-aliases.md)

## 追加方針

汎用的な開発ガイドは作らない。新しい情報を追加するときは、読み手と場面がはっきりした小さな文書に分ける。
