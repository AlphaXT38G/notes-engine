"""The site's images made from the cut parts (after rig.py and decor.py): site.py <site/img/sakura>

- body.webp: the samurai's 15 parts at half size on one sheet (one texture), a strip left free for
  the blade, which is drawn by the code; body.json: for each part, its place on the sheet and in
  the painting, to copy into SKB_SHEET (js/skbody.js);
- valley-back, valley-peak, valley-front: cropped (places printed, for SK_LAYERS, js/skscene.js);
- turf, sheet, tools: the painter's corner in three layers.
- wind.png: what the wind moves in the tree and on the knoll.
"""
import json, sys
import numpy as np
from PIL import Image

OUT = sys.argv[1]
M = json.load(open("parts/parts.json"))
W, H, PAD = 1024, 512, 6
half = {}
for n, (x, y, w, h) in M.items():
    im = Image.open(f"parts/{n}.png").convert("RGBa")
    half[n] = im.resize((round(w / 2), round(h / 2)), Image.LANCZOS)
half["blade"] = Image.new("RGBa", (256, 24))
sheet, place, free = Image.new("RGBa", (W, H)), {}, np.ones((H, W), bool)
for n in sorted(half, key=lambda n: -half[n].size[1]):  # the tallest first, each at the first free place
    w, h = half[n].size
    a = (~free).cumsum(0).cumsum(1)
    a = np.pad(a, ((1, 0), (1, 0)))
    ww, hh = w + PAD, h + PAD
    busy = a[hh:, ww:] - a[:-hh, ww:] - a[hh:, :-ww] + a[:-hh, :-ww]
    ys, xs = np.where(busy == 0)
    if not len(ys):
        sys.exit(f"no room for {n}")
    i = np.argmin(xs + ys * .2)
    x, y = int(xs[i]) + PAD // 2, int(ys[i]) + PAD // 2
    free[y - PAD // 2:y - PAD // 2 + hh, x - PAD // 2:x - PAD // 2 + ww] = False
    sheet.paste(half[n], (x, y))
    place[n] = [x, y, w, h] + (M[n] if n in M else [])
sheet.convert("RGBA").save(f"{OUT}/body.webp", quality=90, method=4)
json.dump(place, open("body.json", "w"))
print(json.dumps(place))
for src, dst in (("v_back", "valley-back"), ("v_peak", "valley-peak"), ("v_front", "valley-front")):
    im = Image.open(f"decor/{src}.webp").convert("RGBA")
    box = im.getchannel("A").point(lambda v: 255 if v > 6 else 0).getbbox()
    im.crop(box).save(f"{OUT}/{dst}.webp", quality=82, method=4)
    print(dst, im.size, box)
for src, dst, q in (("p_base", "turf", 72), ("p_sheet", "sheet", 86), ("p_top", "tools", 86)):
    im = Image.open(f"decor/{src}.webp").convert("RGBA")
    im.save(f"{OUT}/{dst}.webp", quality=q, method=4)
    print(dst, im.size)

# wind.png: where the wind moves the blossoms of the tree (red) and the grass of the knoll (green)
def weight(name, rule):
    a = np.asarray(Image.open(f"{OUT}/{name}.webp").convert("RGBA").resize((192, 128), Image.BOX)).astype(float)
    return np.clip(rule(a[..., 0], a[..., 1], a[..., 2]), 0, 1) * (a[..., 3] > 8)
ramp = lambda v, w: np.clip(v / w, 0, 1)
pink = weight("tree", lambda r, g, b: ramp(r - g - 40, 70) * ramp(b - g + 10, 40))
green = weight("knoll", lambda r, g, b: ramp(g - b - 12, 40) * ramp(g - r + 34, 30))
rgb = np.dstack([pink, green, np.zeros_like(pink)]) * 255
Image.fromarray(rgb.astype(np.uint8)).save(f"{OUT}/wind.png", optimize=True)
