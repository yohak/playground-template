# import alias 方針

この文書は、TypeScriptのimport pathを書くとき、またはalias設定を変更するときに読む。
共通化するかどうかの判断は [共通ライブラリ方針](./shared-libraries.md) を参照する。

## 基本方針

projectやtemplate自身の `src` 内を参照するときは `@/` を使う。

```ts
import { renderSketch } from "@/main";
```

package自身の `src` 内を参照するときは、package-local aliasとして `#/*` を使う。

```ts
import { clamp } from "#/math.ts";
```

`packages/*` に置いた共通packageを参照するときは `@packages/<name>` を使う。

```ts
import { formatSketchTitle } from "@packages/shared";
```

import元の境界は次のように読む。

- `@/foo`: 現在のprojectまたはtemplateの `src/foo`
- `#/foo.ts`: 現在のpackageの `src/foo.ts`
- `@packages/shared`: リポジトリ内の `packages/shared/src/index.ts`

## 公開入口

共通packageは、原則として `src/index.ts` から公開したものだけを利用する。
package内部の個別ファイルへ直接 import したくなった場合は、まず `src/index.ts` のexportを見直す。

## 追加alias

このリポジトリでは、別package向けに `~`, `$` などの追加aliasを作らない。

`#/*` はpackage-local aliasとしてだけ使う。別packageやprojectから `#/*` で参照しない。
package間の参照は `@packages/*` に寄せる。

## 避けること

- `../../packages/shared/src/...` のような相対パスで共通package内部を直接参照しない。
- `@packages/shared/foo` のように共通package内部のファイルを直接参照しない。
- `packages/*` 内で `@/foo` を使わない。
