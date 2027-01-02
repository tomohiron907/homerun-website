"""HomeRun の README の動く画像 (WebP) を、LP 用の mp4 と静止画に変換する。

使い方: python3 scripts/clips.py <HomeRun の .github/assets>
必要なもの: Pillow, ffmpeg
"""

import subprocess
import sys
from pathlib import Path

from PIL import Image

NAMES = ["hero", "rank", "stack", "find", "jump", "grid", "actions"]
FPS = 25

src = Path(sys.argv[1])
out = Path(__file__).resolve().parent.parent / "public/demo"
out.mkdir(parents=True, exist_ok=True)

for name in NAMES:
    clip = Image.open(src / f"{name}.webp")
    encoder = subprocess.Popen(
        ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
         "-s", f"{clip.width}x{clip.height}", "-r", str(FPS), "-i", "-", "-an",
         "-vf", "format=yuv420p", "-c:v", "libx264", "-preset", "medium",
         "-crf", "24", "-tune", "animation", "-movflags", "+faststart",
         str(out / f"{name}.mp4")],
        stdin=subprocess.PIPE,
    )
    elapsed = written = 0
    for i in range(clip.n_frames):
        clip.seek(i)
        clip.load()
        elapsed += clip.info["duration"]
        frame = clip.convert("RGB")
        if i == clip.n_frames // 2:
            frame.save(out / f"{name}.webp", quality=78, method=6)
        # WebP はフレームごとに表示時間が違うので、一定の fps に並べ直す
        while written * 1000 / FPS < elapsed - 1:
            encoder.stdin.write(frame.tobytes())
            written += 1
    encoder.stdin.close()
    if encoder.wait() != 0:
        sys.exit(f"{name}: ffmpeg failed")
    print(f"{name}: {written / FPS:.1f}s")
