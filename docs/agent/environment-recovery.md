# 環境由来の失敗からの復帰

この文書は、エージェント、非TTY、sandbox環境でだけ露出しやすい失敗を扱う。
通常手順ではなく、コマンドが環境制約で失敗したときの復帰手順として読む。

## `pnpm install` がmodules purge確認で止まる

症状:

```text
ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY
```

原因:

`pnpm install` が `node_modules` の再作成確認を必要としているが、非TTY環境では確認プロンプトに答えられない。

対応:

- エージェントは自動突破しない。
- `CI=true` は使わない。
- `--config.confirmModulesPurge=false` も使わない。
- ユーザーにTTY環境で同じ `mise exec -- pnpm install` を再実行してもらう。

## `pnpm hook:install` がhkのfetch/cacheで失敗する

症状:

```text
failed to write cache file
HTTP fetch failed
```

原因:

`hk.pkl` はremote packageを参照しているため、初回実行ではnetwork accessとuser cacheへの書き込みが発生する。
sandbox環境では、このどちらかが制限されることがある。

対応:

- ユーザーがgit hook有効化を選んだ場合だけ復帰する。
- 同じ `mise exec -- pnpm hook:install` を権限付きで再実行する。
- hookを有効化しない選択なら、この失敗は無視して初期化を続ける。

## projectが空の状態でbuildに表示が出る

症状:

```text
No projects matched the filters
```

原因:

sample projectを削除し、まだprojectがない状態で `pnpm --filter '@projects/*' run build` が実行されている。

対応:

- exit codeが0なら失敗ではない。
- gallery buildが成功していれば、初期化直後の確認として許容する。
- exit codeが非0の場合は、別のbuild失敗として調査する。
