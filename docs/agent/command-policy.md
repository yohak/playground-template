# コマンド実行方針

このリポジトリは `mise.toml` を基準にNode.jsとpnpmを管理する。

## 基本方針

- ターミナル操作は、人間が普段実行する自然なコマンドを前提にする。
- AIエージェント、クラウド、CIでは、シェル初期化に依存しない `mise exec -- pnpm ...` を優先する。
- ターミナルで `mise activate` を済ませていれば `pnpm ...` だけでも実行できる。
- 文書内のコマンド例は簡潔さのため `pnpm ...` と書く。必要に応じて `mise exec -- pnpm ...` に読み替える。

## セットアップ

- Node.jsとpnpmの実行環境は `mise install` で用意する。
- 依存関係のインストールは `mise exec -- pnpm install` を利用する。
- git hookを有効にする場合は、依存関係のインストール後に `pnpm hook:install` を実行する。

## pnpm storeに触る操作

`pnpm install`, `pnpm add`, `pnpm up`, `pnpm remove` など、`node_modules` やpnpm storeに触る操作では、人間のターミナルと同じpnpm default storeを使う。
Codexの通常sandboxではpnpmのdefault storeがリポジトリ配下の `.pnpm-store/` に変わることがあるため、これらの操作は `store-dir` で回避せず、最初から人間に権限を要求し、承認後に実行する。

`store-dir` は使用しない。
`--store-dir`, `pnpm config set store-dir`, `.npmrc` の `store-dir` 設定、sandbox内・リポジトリ配下・`/tmp` への一時store作成も禁止する。

## ロックファイルの扱い

`pnpm-lock.yaml` などのロックファイルは、依存関係管理コマンドが更新する生成物として扱う。
AIエージェントはロックファイルを手で編集しない。

ロックファイルに差分が必要な場合は、依存関係の変更内容に対応する `mise exec -- pnpm install`, `mise exec -- pnpm add ...`, `mise exec -- pnpm up ...`, `mise exec -- pnpm remove ...` などのコマンドで再生成する。
依存関係を変更していないのにロックファイル差分が出た場合は、原因を確認し、必要性を説明できない差分は含めない。

## 環境由来の失敗

非TTY、sandbox、cache、networkなどが原因でコマンドが失敗した場合は、[環境由来の失敗からの復帰](./environment-recovery.md) を確認する。
特に `pnpm install` のmodules purge確認は、`CI=true` や `--config.confirmModulesPurge=false` で自動突破しない。

## 禁止事項

- `--store-dir` は使用しない。
- `pnpm config set store-dir` や `.npmrc` の `store-dir` 設定を使用しない。
- `CI=true` は原則使用しない。
- ロックファイルを手で編集しない。

CIキャッシュ、権限問題、CI環境の再現など明確な必要がある場合だけ、理由を説明して事前に相談する。
