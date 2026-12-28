"""The rendered planes of an arena (o/<arena>-<plane>.png, node render.mjs) as the pictures the game loads.

    python pack.py ice garden       -> ../duel/arenas/<arena>/{back,main,near,ground}.webp and card.webp (its picture in the menu)
"""
import sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
OUT = HERE.parent / "duel" / "arenas"
QUALITY = {"back": 84, "main": 84, "near": 80, "ground": 82}


def pack(arena):
    out = OUT / arena
    out.mkdir(parents=True, exist_ok=True)
    total = 0
    for plane, quality in QUALITY.items():
        im = Image.open(HERE / "o" / f"{arena}-{plane}.png")
        if plane == "back":
            im = im.convert("RGB")
        to = out / f"{plane}.webp"
        im.save(to, quality=quality, method=6, alpha_quality=90)
        total += to.stat().st_size
    # its picture in the menu: the middle of the whole, what an upright phone shows of it too
    whole = Image.open(HERE / "o" / f"{arena}.png").convert("RGB").crop((140, 40, 1908, 1035))
    whole.resize((640, 360), Image.LANCZOS).save(out / "card.webp", quality=82, method=6)
    print(arena, total // 1024, "KB")


for name in sys.argv[1:] or ["ice", "garden", "pool", "banquet", "bridge"]:
    pack(name)
