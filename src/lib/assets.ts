export type Clip = {
  /** H.264 / 音声なし */
  video: string;
  /** 再生前と「視差効果を減らす」設定のときに見える静止画 */
  poster: string;
};

function clip(name: string): Clip {
  return { video: `/demo/${name}.mp4`, poster: `/demo/${name}.webp` };
}

/**
 * 素材を差し替えるときはこのファイルだけを触る。
 * `null` にすると `MediaFrame` が CSS モックを描画するので、ページは壊れない。
 * 映像は HomeRun リポジトリの README と同じもの。作り方は ASSETS.md を参照。
 */
export const assets = {
  demo: clip("hero") as Clip | null,

  // src/lib/features.ts の feature.id に対応する
  features: {
    rank: clip("rank"),
    stack: clip("stack"),
    find: clip("find"),
    jump: clip("jump"),
    grid: clip("grid"),
  } as Record<string, Clip | null>,

  actions: clip("actions") as Clip | null,

  // OGP 画像。1200x630。ASSETS.md を参照
  og: "/og.png",
};

/** 映像に映っている HomeRun のバージョン。撮り直したときだけ変える */
export const clipVersion = "1.4.0";

/** 映像の実寸法 (px)。読み込み前に確保する箱の比率になる */
export const clipSize = { width: 1600, height: 900 } as const;
