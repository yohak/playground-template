# 共通ライブラリ方針

このリポジトリでは、複数のprojectで使う処理を `packages/*` に置く。

## 判断基準

- 1つのprojectだけで使う処理は、そのprojectの `src` に置く。
- 2つ以上のprojectで使う処理は、 `packages/shared` への切り出しを検討する。
- 用途が明確になってきた処理は、 `packages/<domain>` として分ける。

## `packages/shared`

`packages/shared` には、projectをまたいで使う小さな関数や型を置く。

対象の例:

- DOM helper
- math utility
- color utility
- random utility
- asset loader
- animation helper

公開用packageではないため、独立したbuildは持たせない。ViteとVitestがTypeScript sourceを直接読む。

## 依存の追加

共通packageを使うprojectの `package.json` にworkspace dependencyを追加する。

```json
{
  "dependencies": {
    "@packages/shared": "workspace:*"
  }
}
```

import例:

```ts
import { clamp } from "@packages/shared";
```

## 避けること

- gallery用の `src` に共通コードを置かない。
- 最初から細かくpackageを分けすぎない。
- 1つのprojectでしか使っていない処理を早すぎる段階で共通化しない。
