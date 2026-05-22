# 環境由来の失敗からの復帰

この文書は、エージェント、非TTY、sandbox環境でだけ露出しやすい失敗を扱う。
通常手順ではなく、コマンドが環境制約で失敗したときの復帰手順として読む。

## pnpmのstore location mismatchが出る

この問題はpnpm特有のstore解決とCodex sandboxの組み合わせで起きる。
repo設定の不備として扱わず、Codexでpnpm storeに触る操作を実行するときの運用問題として扱う。

症状:

```text
ERR_PNPM_UNEXPECTED_STORE
```

原因:

既存の `node_modules` が参照しているpnpm storeと、現在の実行環境でpnpmが使おうとしているstoreが一致していない。
pnpmは通常、インストール対象と同じボリューム上にstoreを置こうとする。
人間のターミナルでは `/Volumes/DATA/.pnpm-store/v10` のようなボリューム直下のstoreを使えても、Codexの通常sandboxでは書き込み可能範囲の影響でリポジトリ配下の `.pnpm-store/` がdefault storeになることがある。

この状態で `pnpm install`, `pnpm add`, `pnpm up`, `pnpm remove` などを実行すると、既存の `node_modules/.modules.yaml` が記録しているstoreと、pnpmが今回使おうとするstoreがずれて失敗する。

対応:

- Codexでpnpm storeに触る操作は、通常sandboxで試さず最初から権限付きで実行する。
- repoに `.npmrc` を追加して `store-dir` を固定しない。
- pnpmコマンドに `--store-dir` を付けない。
- `CI=true` や `--config.confirmModulesPurge=false` で別の問題として突破しない。
- リポジトリ配下に生成された `.pnpm-store/` は成果物として扱わず、発見したらユーザーに共有する。
- `.pnpm-store/` は `.gitignore` に追加しない。誤生成を `git status` で検知できる状態にしておく。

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

sample projectを削除し、まだprojectがない状態で rootの `pnpm build` から `pnpm --filter '@projects/*' run build` が実行されている。

対応:

- exit codeが0なら失敗ではない。
- 初期化直後でprojectがない場合の確認として許容する。この場合、先に `dist` が削除されたまま残らないことがある。
- exit codeが非0の場合は、別のbuild失敗として調査する。
