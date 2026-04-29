# Git hookの方針

このリポジトリでは、Git hookの管理に `hk` を使う。

## 目的

- 人間がコードを書くときのlint/formatの実行漏れを防ぐ。
- commit前に、stage済みファイルだけを対象に自動fixを実行する。
- fix後もエラーが残る場合は、commitを止める。

## pre-commitで実行すること

pre-commitでは、軽いlint/formatだけを扱う。

- `oxfmt`: JS/TS/JSON/CSS/SCSS/HTML/Markdownのformat
- `oxlint --fix`: JS/TSのlint fix
- `stylelint --fix`: CSS/SCSSのlint fix

hookでは `stash = "git"` を使う。部分stageしている場合でも、unstaged変更を退避してからstage済みファイルに対して処理する。

## pre-commitで実行しないこと

pre-commitには、重い検証を含めない。

- `pnpm typecheck`
- `pnpm test`
- `pnpm build`

これらは手動確認やCI向けの検証として扱う。

## セットアップ

hookは自動ではinstallしない。使う場合は明示的に設定する。

```sh
pnpm hook:install
```

初回実行では、hkのremote package取得とuser cache書き込みが発生する。
エージェントやsandbox環境で失敗した場合は、[環境由来の失敗からの復帰](./agent/environment-recovery.md) を参照する。

コピー直後の初期化では、 `init-playground` workflowがhookを有効にするか確認し、希望された場合だけ `pnpm hook:install` を実行する。

## 手動実行

変更対象だけ確認する:

```sh
pnpm hook:check
```

変更対象だけfixする:

```sh
pnpm hook:fix
```

リポジトリ全体を確認する:

```sh
pnpm hook:check --all
```

リポジトリ全体をfixする:

```sh
pnpm hook:fix --all
```

## 通常の検証との関係

`hk` は、commit前の軽い安全網として使う。

リポジトリ全体の品質確認は、従来どおり次のコマンドで行う。

```sh
pnpm lint
pnpm fmt:check
pnpm typecheck
pnpm test
pnpm build
```
