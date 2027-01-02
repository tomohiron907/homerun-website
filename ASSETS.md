# ASSETS — LP の素材

## 映像 7 本

HomeRun リポジトリの README にある動く画像（`.github/assets/*.webp`）と同じもの。
サンプルのファイルで 1.4.0 の画面を動かして撮ってあり、実名や実際のファイル名は映らない。
LP では容量を抑えるため、H.264 の mp4 と、静止画（中間のフレーム）の webp に変換して置く。

| `public/demo/` | 使う場所 |
|---|---|
| `hero` | ヒーローの直下 |
| `rank` `stack` `find` `jump` `grid` | `Features` の 5 項目（`src/lib/features.ts` の `id` と対応） |
| `actions` | `Actions` |

- 1600×900 / 25fps / 音声なし / 1 本 1 MB 未満
- Cloudflare の静的配信は Range リクエストに対応しておらず、直接再生すると Safari で止まる。`ClipPlayer` が全体を読み込んでから再生するので、1 本 1 MB 程度までに抑える
- 画面に入っている間だけ再生する。「視差効果を減らす」設定では自動再生しない（`ClipPlayer`）
- パスは `src/lib/assets.ts` に集約。`null` にすると CSS モックに戻る
- README の画像を撮り直したら、こちらも作り直して `assets.ts` の `clipVersion` を合わせる

### 作り直し方

ffmpeg はアニメーション WebP を読めないことがあるので、Pillow でフレームを取り出して渡す。

```bash
python3 scripts/clips.py ../HomeRun/.github/assets
```

---

## D. ブランド素材

| ファイル | サイズ | 用途 | 備考 |
|---|---|---|---|
| `public/og.png` | 1200×630 | OGP / Twitter Card | SNS シェア時のカード画像。**未提供だと画像なしのカードになる** |
| `src/app/icon.png` | 256×256 | ブラウザタブ | **投入済み**。Next の file convention（`<link rel="icon">` が自動で入る）。`favicon.ico` は不要 |
| `src/app/apple-icon.png` | 180×180 | iOS ホーム画面 | **投入済み**。同じく file convention |

> `public/icon.png` は置かないこと。app-dir 側の `icon.png` と URL (`/icon.png`) が
> 衝突し、静的ホスト上でどちらが配信されるか決まらなくなる。

**`og.png` に入れる内容の推奨**: 白背景に「HomeRun」のワードマーク、
サブコピー "Keyboard-first file browser for macOS"、`h j k l` のキーキャップ。
LP のヒーローと同じトーンにする。SNS のプレビューは小さく表示されるので、
文字は大きく・要素は少なく。

**現状**: `public/og.png` は投入済み。再生成の手順は `scripts/og.md` を参照
（`scripts/og.html` を Chrome ヘッドレスで 1200×630 撮影しているだけ）。
ヒーローの文言を変えたら og も撮り直すこと。

**未提供のときの見え方**: `assets.og` は `/og.png` を指したままなので、
**ファイルが無いと OGP 画像が 404 になる**。他の素材と違い null フォールバックが無いので、
og.png だけは公開前に必ず用意すること（`RELEASE-CHECKLIST.md` にも記載）。
