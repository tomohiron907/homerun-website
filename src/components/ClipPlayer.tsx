"use client";

import { useEffect, useRef, useState } from "react";
import { clipSize, type Clip } from "@/lib/assets";

/**
 * A silent looping clip that plays only while it is on screen, so a page with
 * seven of them neither downloads nor decodes them all at once. With "Reduce
 * motion" on it waits for the play button instead of starting by itself.
 * (画面内にある間だけ再生する。視差効果を減らす設定では自動再生しない)
 */
export default function ClipPlayer({ clip, alt }: { clip: Clip; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  // null = the visitor has not touched the button, so visibility decides
  const choice = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);

  const visible = useRef(false);

  const loading = useRef(false);

  function sync() {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wanted =
      choice.current === "play" ||
      (choice.current === null && !reduced.matches);
    if (!visible.current || !wanted) {
      video.pause();
    } else if (video.src) {
      // Rejected when the browser blocks autoplay; the poster stays up.
      video.play().catch(() => {});
    } else {
      load(video);
    }
  }

  /**
   * Cloudflare's static assets ignore Range requests, and Safari stalls on a
   * video streamed without them, with no error to react to. The clips are under
   * 1 MB, so fetch the whole file and play that.
   * (Range非対応の配信だとSafariはエラーも出さずに止まるため、全体を読み込んでから渡す)
   */
  async function load(video: HTMLVideoElement) {
    if (loading.current) return;
    loading.current = true;
    try {
      const response = await fetch(clip.video);
      if (!response.ok) return;
      video.src = URL.createObjectURL(await response.blob());
      sync();
    } catch {
      // Offline or blocked: the poster stays up, and the button tries again.
    } finally {
      loading.current = false;
    }
  }

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      if (video.src) URL.revokeObjectURL(video.src);
    };
    // The handlers only read refs and the clip, which never changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggle() {
    choice.current = ref.current?.paused ? "play" : "pause";
    // The button can be reached while less than a third of the clip is showing.
    visible.current = true;
    sync();
  }

  return (
    <div className="relative">
      <video
        ref={ref}
        className="block h-auto w-full rounded-xl border border-gray-200 shadow-2xl"
        width={clipSize.width}
        height={clipSize.height}
        poster={clip.poster}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause clip" : "Play clip"}
        className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 fill-current">
          {playing ? (
            <path d="M4 3h3v10H4zM9 3h3v10H9z" />
          ) : (
            <path d="M5 3l8 5-8 5z" />
          )}
        </svg>
      </button>
    </div>
  );
}
