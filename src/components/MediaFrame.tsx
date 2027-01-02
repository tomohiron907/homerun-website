import type { Clip } from "@/lib/assets";
import ClipPlayer from "./ClipPlayer";

type MediaFrameProps = {
  /** An entry from `src/lib/assets.ts`. `null` means it has not been supplied. */
  clip: Clip | null;
  alt: string;
  /** Drawn in place of the clip while it is `null`. */
  fallback: React.ReactNode;
};

/**
 * 素材の有無を吸収する唯一の場所。
 * ここだけが `assets.*` の null を見て CSS モックと実素材を切り替えるので、
 * 素材を差し替えるときに触るのは src/lib/assets.ts だけで済む。
 */
export default function MediaFrame({ clip, alt, fallback }: MediaFrameProps) {
  return clip ? <ClipPlayer clip={clip} alt={alt} /> : <>{fallback}</>;
}
