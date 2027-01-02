# homerun-website

**HomeRun** のランディングページ。CrossLayer LLC 名義で `homerun.crosslayer.co.jp` に公開する。

HomeRun は「ホームポジションのまま、コンピュータの中を走り回る」をコンセプトにした
macOS 向けのキーボードファーストなファイルブラウザ（`../HomeRun`, Tauri v2 + React）。

- **ページの文言は英語のみ** — 英語圏の macOS パワーユーザー向け
- **このリポジトリのドキュメントは日本語** — 書くのは日本語話者なので

## セットアップ

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 静的書き出し → out/
npm run lint
```

Node 24 / Next.js 16（Turbopack）/ React 19 / Tailwind v4 / TypeScript 5。

> ⚠️ Next.js 16 は学習データ時点から破壊的変更が入っている。App Router のコードを書く前に
> `node_modules/next/dist/docs/` の該当ガイドを読むこと（詳細は `AGENTS.md`）。

## 構成

```
src/
  app/
    layout.tsx          メタデータ・OGP・JSON-LD (SoftwareApplication)
    page.tsx            LP 本体（各セクションを並べるだけ）
    privacy/page.tsx    プライバシーポリシー
    globals.css         CrossLayer 共通トークン + キーキャップ/歩行アニメ
  lib/
    site.ts             URL・数値の唯一の出どころ。TODO(release) はここだけ
    assets.ts           映像パス。null = 未提供 → CSS モックにフォールバック
    features.ts         機能・同梱アクション・FAQ のデータ。HomeRun の README と内容を合わせる
  components/           Nav Hero Demo Features Actions More Config Install OpenSource FAQ Footer
                        + Kbd GitHubButton DownloadButton AppWindow MediaFrame ClipPlayer
public/CNAME            homerun.crosslayer.co.jp
```

### 触る場所の原則

| やりたいこと | 触るファイル |
|---|---|
| URL・バージョンなどを変える | `src/lib/site.ts` **だけ** |
| 画像・動画を差し込む | `src/lib/assets.ts` **だけ**（`public/` に置いた上で） |
| 機能の説明文・キーバインド・FAQ を直す | `src/lib/features.ts` |
| 見た目を直す | `src/components/*` |

- **素材の有無を分岐するのは `MediaFrame` 1 か所だけ。** 各セクションで `assets.x ? ... : ...` を
  書かない。素材が届いたときに触るのが `assets.ts` だけで済まなくなる

## デプロイ

Cloudflare Workers の静的アセット機能で `out/` を配信する。設定は `wrangler.jsonc`。
Git 連携（push で自動）か `npm run deploy`（`next build && wrangler deploy`）のどちらか。
GitHub Pages 用の workflow と `public/CNAME` は削除済み。

Cloudflare の Next.js フレームワークプリセットは **使ってはいけない**。
あれは OpenNext で SSR を Workers 上に載せる仕組みで、`.next/standalone` を要求するが、
このサイトは `output: "export"` なのでそれを生成しない（デプロイが必ず失敗する）。

**`main` に push すると自動で公開される。** 公開する前に、次の順で済ませること。

1. HomeRun から試用期限を外した版をリリースし、`src/lib/site.ts` の `version` を合わせる
2. `tomohiron907/HomeRun` をパブリックにする（非公開のままだと GitHub へのリンクが 404 になる）

## ドキュメント

| ファイル | 内容 |
|---|---|
| [`ASSETS.md`](./ASSETS.md) | 映像と OGP 画像の仕様、作り直し方 |
| [`RELEASE-CHECKLIST.md`](./RELEASE-CHECKLIST.md) | 公開までに残っている作業。プレースホルダ・DNS・法務・アプリ側 |
| [`AGENTS.md`](./AGENTS.md) / [`CLAUDE.md`](./CLAUDE.md) | コーディングエージェント向けのルール |

関連リポジトリ: `../HomeRun`（アプリ本体・販売ドキュメント）、
`../CrossLayer-website`（コーポレートサイト。ここから LP に送客する）
