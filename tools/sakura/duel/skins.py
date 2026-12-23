"""The other fighters, out of the painted samurai's own parts: python skins.py -> skins/<who>.webp, skins/places.json

Nothing is drawn: the cloth is dyed (its light and folds kept), the hair is laid over the flat top of
the head from the painted locks, the hat is lacquered. The first fighter is the painting as it is.
"""
import json, os
import cv2, numpy as np
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
P = f"{here}/../rig/parts/"
META = json.load(open(P + "parts.json"))
load = lambda n: np.array(Image.open(f"{P}{n}.png").convert("RGBA")).astype(np.float32)
CLOTH = ("skirt", "skirtIn", "torso", "sleeveN", "sleeveR", "legL", "legR", "obi", "handN", "saya", "hilt")
WHO = {
    # cloth: its colour in the dark, the middle and the light; flower, lining: what the pinks and oranges become
    "shiro": dict(cloth=[(44, 44, 64), (190, 190, 206), (255, 253, 247)], gain=1.75, obi=dict(cloth=[(6, 5, 10), (38, 34, 48), (150, 140, 160)]), flower=(214, 40, 62), hair=[(74, 78, 98), (176, 180, 198), (255, 255, 255)], hat=None),
    "akai": dict(cloth=[(8, 4, 7), (98, 12, 22), (255, 122, 78)], gain=1.12, obi=dict(cloth=[(6, 5, 8), (30, 26, 32), (170, 130, 100)]), flower=(255, 190, 92), hair=None, hat=[(8, 7, 11), (44, 34, 42), (214, 150, 112)]),
    "tsuki": dict(cloth=[(3, 16, 26), (12, 84, 96), (170, 240, 218)], gain=1.2, obi=dict(cloth=[(60, 20, 40), (206, 110, 150), (255, 236, 240)], gain=1.7), flower=(255, 214, 232), hair=[(12, 8, 22), (52, 34, 74), (196, 160, 214)], hat=None),
}

def ramp(l, c):
    """light 0..1 -> the three colours"""
    c = np.array(c, np.float32); l = np.clip(l, 0, 1)[..., None]
    return np.where(l < .5, c[0] + (c[1] - c[0]) * l * 2, c[1] + (c[2] - c[1]) * (l * 2 - 1))

lum = lambda a: (a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11) / 255
def soft(a, s):
    """colours blurred inside the part only"""
    m = a[..., 3:] / 255
    return cv2.GaussianBlur(a[..., :3] * m, (0, 0), s) / np.maximum(cv2.GaussianBlur(m[..., 0], (0, 0), s), .02)[..., None]

def dye(a, w):
    b = soft(a, 5); s = soft(a, 1.2); l = lum(a)
    cool = np.clip((b[..., 2] - b[..., 0] + 34) / 26, 0, 1)
    pink = np.clip((s[..., 0] - s[..., 1] - 46) / 40, 0, 1) * np.clip((l - .2) / .15, 0, 1)
    cloth = ramp(np.power(np.clip(l * w["gain"], 0, 1), .82), w["cloth"])
    fl = np.array(w["flower"], np.float32) * np.clip(l * 1.55, .12, 1.12)[..., None]
    out = cloth * (1 - pink[..., None]) + fl * pink[..., None]
    # skin, straw and gold keep their paint
    keep = (1 - cool) * (1 - pink) * np.clip((b[..., 0] - b[..., 2] - 12) / 26, 0, 1)
    out = out * (1 - keep[..., None]) + a[..., :3] * keep[..., None]
    return np.dstack([np.clip(out, 0, 255), a[..., 3]])

def hair(h):
    """the flat top of the head covered with the locks painted under the hat's edge"""
    H, W = h.shape[:2]; out = h.copy()
    line = lambda x: 77 - x * .135                      # the hat's edge on the head
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    top = yy < line(xx) + 2
    # a rounder skull than the flat cut
    cx, cy = 92., 80.
    rr = np.hypot((xx - cx) / 88, (yy - cy) / 80); an = np.arctan2(cy - yy, xx - cx)
    # the locks run from the crown to the tie at the back: sampled around the crown in the painted patch
    u = np.clip(np.abs((an / np.pi * 2.0 + .1) % 2 - 1), 0, 1); v = np.clip(rr, 0, 1)
    sx = 92 + v * 54; sy = 76 + u * 42 + 6 * np.sin(v * 3)
    patch = cv2.remap(h, sx.astype(np.float32), sy.astype(np.float32), cv2.INTER_CUBIC)
    light = .74 + .5 * np.exp(-((rr - .62) / .2) ** 2) * np.clip(np.cos(an - 2.1), 0, 1)   # the moon on the crown
    edge = .97 + .012 * np.sin(an * 9)
    al = np.clip((edge - rr) * 40, 0, 1)
    m = top & (yy < 84)
    for c in range(3): out[..., c] = np.where(m, np.clip(patch[..., c] * light, 0, 255), out[..., c])
    out[..., 3] = np.where(m, al * 255, out[..., 3])
    # the join, softened
    band = np.exp(-((yy - line(xx)) / 5) ** 2)[..., None]; bl = cv2.GaussianBlur(out[..., :3], (0, 0), 2.2)
    ok = (h[..., 3:] > 200) | m[..., None]; out[..., :3] = np.where(ok, out[..., :3] * (1 - band * .8) + bl * band * .8, out[..., :3])
    return out

def tint_hair(a, c, whole=False):
    b = soft(a, 2.2); l = lum(a)
    k = np.clip((66 - (b[..., 0] - b[..., 2])) / 30, 0, 1) * np.clip((.46 - lum(np.dstack([b, a[..., 3]]))) / .12, 0, 1)
    if whole: k = np.ones_like(l)
    return np.dstack([a[..., :3] * (1 - k[..., None]) + ramp(np.power(np.clip(l * 1.7, 0, 1), .8), c) * k[..., None], a[..., 3]])

def smooth(a):
    """the tail of hair is speckled: evened out, its locks kept"""
    rgb = soft(a, 1.0); al = cv2.GaussianBlur(a[..., 3], (0, 0), .9)
    big = lambda x: cv2.resize(x, None, fx=2.6, fy=2.6, interpolation=cv2.INTER_CUBIC)
    a = np.dstack([big(rgb), big(al)]); a = np.clip(a, 0, 255)
    a[..., 3] = np.clip((a[..., 3] - 60) * 1.9, 0, 255)
    return a

# one picture for each fighter, his parts side by side; places.json says where each part is
W, H, GAP = 1024, 2048, 14
size = {n: (m[2], m[3]) for n, m in META.items()}
size["mane"] = tuple(int(round(v * 2.6)) for v in size["pony"])
places = {}; full = np.zeros((H // 8, W // 8), bool); full[(H - 200) // 8:] = True      # the bottom is the weapon's
for n in sorted(size, key=lambda n: -size[n][0] * size[n][1]):
    w8, h8 = -(-(size[n][0] + GAP) // 8), -(-(size[n][1] + GAP) // 8)
    y, x = next((y, x) for y in range(H // 8 - h8) for x in range(W // 8 - w8 + 1) if not full[y:y + h8, x:x + w8].any())
    full[y:y + h8, x:x + w8] = True; places[n] = [x * 8, y * 8, *size[n]]
os.makedirs(f"{here}/skins", exist_ok=True)
json.dump(places, open(f"{here}/skins/places.json", "w"))
for who, w in {"ronin": None, **WHO}.items():
    sheet = np.zeros((H, W, 4), np.uint8)
    for n in places:
        a = load("pony" if n == "mane" else n)
        if n == "mane": a = smooth(a)
        if w:
            if n in CLOTH: a = dye(a, {**w, **w.get(n, {})})
            elif n in ("hatF", "hatU") and w["hat"]:
                a = np.dstack([ramp(np.power(np.clip(lum(a) * 1.25, 0, 1), 1.25), w["hat"]), a[..., 3]])
            elif n == "head" and not w["hat"]: a = tint_hair(hair(a), w["hair"])
            elif n in ("pony", "mane") and w["hair"]: a = tint_hair(a, w["hair"], True)
        px, py, pw, ph = places[n]; a = a[:ph, :pw]
        sheet[py:py + a.shape[0], px:px + a.shape[1]] = np.clip(a, 0, 255).astype(np.uint8)
    Image.fromarray(sheet, "RGBA").save(f"{here}/skins/{who}.webp", quality=88, method=4)
    print(who, os.path.getsize(f"{here}/skins/{who}.webp") // 1024, "KB")
