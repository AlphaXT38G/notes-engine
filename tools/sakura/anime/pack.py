"""The duel's pictures, from what export.mjs and bodies.mjs painted: python pack.py [scene|bodies] (Pillow)

scene: o/night/*.png -> ../duel/scene/*.webp, the planes of the duel's night, farthest first:
  clouds; far (the mountains, the slopes of the valley); peak (the pagoda on its rock, the near forest);
  tree; ground; and wind.png, what the wind moves in the tree (red), from the mask blossoms.png.
bodies: o/bodies/*.png -> ../duel/skins/<fighter>-<side>.webp and bodies.json (where their pieces and joints are).
  bodies <fighter>...: only theirs; bodies <fighter> art: only the drawing that is his alone (bodies.mjs --art), put into the site at once.
../duel/site.py copies them into the site.
"""
import json
import sys
from pathlib import Path
from PIL import Image

here = Path(__file__).parent
only = set(sys.argv[1:])
night = here / "o/night"

def save(im, to, quality=82):
    im.save(to, quality=quality, alpha_quality=92, method=6)
    print(to.name, im.size, to.stat().st_size // 1024, "KB")

# pixel art (Tick's own: tick-art.js) keeps its pixels: nothing lost, and each opaque or empty
def save_pixels(im, to):
    im.putalpha(im.getchannel("A").point(lambda v: 255 * (v > 127)))
    im.save(to, lossless=True, quality=100, method=6)
    print(to.name, im.size, to.stat().st_size // 1024, "KB, lossless")

if not only or "scene" in only:
    scene = here / "../duel/scene"
    scene.mkdir(exist_ok=True)
    # a plane of the drawing's box (1536 x 1024), several layers in one picture: [layer, x, y, w, h]
    def plane(layers, box, k):
        x0, y0, w, h = box
        im = Image.new("RGBA", (round(w * k), round(h * k)))
        for name, x, y, lw, lh in layers:
            p = Image.open(night / f"{name}.png").convert("RGBA").resize((round(lw * k), round(lh * k)), Image.LANCZOS)
            im.alpha_composite(p, (round((x - x0) * k), round((y - y0) * k)))
        return im
    save(plane([["clouds", 0, 0, 1536, 700]], (0, 0, 1536, 700), 1.25), scene / "clouds.webp")
    save(plane([["mountains", 0, 330, 1536, 440], ["valley-back", 0, 343, 1536, 681]], (0, 330, 1536, 694), 4 / 3), scene / "far.webp")
    save(plane([["valley-peak", 160, 239, 1100, 760], ["valley-front", 0, 639, 1536, 385]], (0, 239, 1536, 785), 1.5), scene / "peak.webp", 84)
    save(Image.open(night / "tree.png").convert("RGBA").resize((2048, 1067), Image.LANCZOS), scene / "tree.webp")
    save(Image.open(night / "ground.png").convert("RGBA"), scene / "ground.webp")
    r = Image.open(here / "o/day/blossoms.png").convert("RGBA").getchannel("A").resize((192, 100), Image.BOX)
    Image.merge("RGB", (r, r.point(lambda v: 0), r.point(lambda v: 0))).save(scene / "wind.png", optimize=True)

bodies = here / "o/bodies/bodies.json"
if bodies.exists() and (not only or "bodies" in only):
    B, skins = json.loads(bodies.read_text(encoding="utf-8")), here / "../duel/skins"
    skins.mkdir(exist_ok=True)
    who_only, site = only & set(B["sheets"]), here / "../../../notes_engine/site/duel"
    for who, sides in B["sheets"].items():
        if who_only and who not in who_only:
            continue
        for side in sides:
            if "art" not in only:
                save(Image.open(here / f"o/bodies/{who}-{side}.png").convert("RGBA"), skins / f"{who}-{side}.webp", 86)
            own = here / f"o/bodies/{who}-{side}-art.png"
            if own.exists():
                to = skins / f"{who}-{side}-art.webp"
                if who == "tick":
                    save_pixels(Image.open(own).convert("RGBA"), to)
                else:
                    save(Image.open(own).convert("RGBA"), to, 86)
                if "art" in only:  # straight into the game, to try it
                    (site / to.name).write_bytes(to.read_bytes())
    if "art" not in only:
        there = skins / "bodies.json"
        if who_only and there.exists():  # one fighter packed again changes nothing of the others, who may have been drawn since
            old = json.loads(there.read_text(encoding="utf-8"))
            for part in B:
                for who in who_only & set(B[part]):
                    old[part][who] = B[part][who]
            B = old
        there.write_text(json.dumps(B), encoding="utf-8", newline="\n")
