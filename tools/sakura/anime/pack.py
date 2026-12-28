"""The duel's pictures, from what export.mjs and bodies.mjs painted: python pack.py [scene|bodies] (Pillow)

scene: o/night/*.png -> ../duel/scene/*.webp, the planes of the duel's night, farthest first:
  clouds; far (the mountains, the slopes of the valley); peak (the pagoda on its rock, the near forest);
  tree; ground; and wind.png, what the wind moves in the tree (red), from the mask blossoms.png.
bodies: o/bodies/*.png -> ../duel/skins/<fighter>-<side>.webp and bodies.json (where their pieces and joints are).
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
    for who, sides in B["sheets"].items():
        for side in sides:
            save(Image.open(here / f"o/bodies/{who}-{side}.png").convert("RGBA"), skins / f"{who}-{side}.webp", 86)
    (skins / "bodies.json").write_text(json.dumps(B), encoding="utf-8", newline="\n")
