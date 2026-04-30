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
Codexの通常sandboxではpnpmのdefault storeがリポジトリ配下の `.pnpm-store/` に変わることがあるため、これらの操作は最初から権限付きで実行する。

repoやpnpm configに `store-dir` は設定しない。
また、pnpmコマンドに `--store-dir` も付けない。

## 環境由来の失敗

非TTY、sandbox、cache、networkなどが原因でコマンドが失敗した場合は、[環境由来の失敗からの復帰](./environment-recovery.md) を確認する。
特に `pnpm install` のmodules purge確認は、`CI=true` や `--config.confirmModulesPurge=false` で自動突破しない。

## 禁止事項

- `--store-dir` は使用しない。
- `CI=true` は原則使用しない。

CIキャッシュ、権限問題、CI環境の再現など明確な必要がある場合だけ、理由を説明して事前に相談する。
