"""Makes the site's page of the samurai's duel: python site.py -> notes_engine/site/duel/.

Only the fighting game, without the three other tries: fight/*.js in one duel.js, in the order below; the fighters (skins/) and the landscape (scene/), both drawn by ../anime/, as files.
js/skduel.js opens the page in a frame over the sakura screen. Never edit site/duel/ by hand.
"""
import json, re, shutil
from pathlib import Path

here = Path(__file__).parent
site = here / "../../../notes_engine/site"
out = site / "duel"
out.mkdir(exist_ok=True)
read = lambda p: (here / p).read_text(encoding="utf-8")

bodies = json.loads(read("skins/bodies.json"))
bodies = {k: {who: v for who, v in d.items() if (here / f"fight/{who}.js").exists()} for k, d in bodies.items()}
art = [who for who in bodies["rigs"] if (here / f"skins/{who}-front34-art.webp").exists()]  # who also has a drawing of his own
scene = sorted((here / "scene").glob("*.*"))  # the planes of the night, by ../anime/pack.py
data = ("const IMG=" + json.dumps({f.stem: "scene/" + f.name for f in scene})
        + ",SKIN=(id,side)=>id+'-'+side+'.webp',RIGS=" + json.dumps(bodies["rigs"]) + ",SHEETS=" + json.dumps(bodies["sheets"]) + ",WEAPS=" + json.dumps(bodies["weapons"]) + ",ART=" + json.dumps(art) + ";")
head = "// Made by tools/sakura/duel/site.py from tools/sakura/duel/fight/: change it there, not here.\n(()=>{\n'use strict';\n"
fight = "\n".join(read(f"fight/{n}.js") for n in ("effects", "body", "pose", "chain", "postures", "marks", *bodies["rigs"], "brush", "beam", "manga", "arts", "engine", "scenes", "sheets", "hud", "input", "menus", "arenas", "backdrops", "view", "main"))
js = head + "\n".join([data, read("fight/page.js"), read("fight/base.js"), "{", fight, "}", read("fight/boot.js")]) + "})();\n"
js = re.sub(r"\n +", "\n", js)  # the page does not need the indentation (a text on several lines loses it too)
(out / "duel.js").write_text(js, encoding="utf-8", newline="\n")

css = re.search(r"<style>(.*?)</style>", read("page.html"), re.S)[1]
css = "\n".join(l for l in css.split("\n") if re.match(r"(html,|canvas|#kanji|button|#back|\[hidden)", l)).replace("[hidden]", read("fight/fight.css") + "\n[hidden]")
css = re.sub(r"(?<![\w-])inset:0(?![\w.])", "top:0;right:0;bottom:0;left:0", css)  # inset: too new for older phones
# min() and clamp() (Chromium 79): the same rule before it with the first of their values
first = lambda v: re.sub(r"\b(?:min|clamp)\(([^,()]+),(?:[^()]|\([^()]*\))*\)", r"\1", v)
css = re.sub(r"([\w-]+):([^:;{}]*\b(?:min|clamp)\([^:;{}]*)", lambda m: f"{m[1]}:{first(m[2])};{m[0]}", css)
assert "inset:" not in css, css[css.index("inset:") - 80:][:120]
(out / "index.html").write_text(f"""<!DOCTYPE html>
<!-- Made by tools/sakura/duel/site.py: the samurai's duel, opened by js/skduel.js -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>The samurai's duel</title>
<style>{css}</style></head>
<body><canvas id="sc"></canvas><canvas id="ov"></canvas><div id="kanji" aria-hidden="true"></div><button id="back" type="button">← Leave</button>
<script src="duel.js"></script></body></html>
""", encoding="utf-8", newline="\n")

for f in list(out.glob("*.webp")):
    f.unlink()
for who, sides in bodies["sheets"].items():
    for side in sides:
        shutil.copyfile(here / f"skins/{who}-{side}.webp", out / f"{who}-{side}.webp")
        if who in art:
            shutil.copyfile(here / f"skins/{who}-{side}-art.webp", out / f"{who}-{side}-art.webp")
if (out / "arenas").exists():
    shutil.rmtree(out / "arenas")
shutil.copytree(here / "arenas", out / "arenas")  # the other places, by ../arenas/pack.py
(out / "scene").mkdir(exist_ok=True)
for f in (out / "scene").iterdir():
    f.unlink()
for f in scene:
    shutil.copyfile(f, out / "scene" / f.name)
