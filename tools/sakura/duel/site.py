"""Makes the site's page of the samurai's duel: python site.py (Pillow) -> notes_engine/site/duel/.

Only the fighting game of fight/, without the three other tries: the pieces it needs of the animated
samurai's page (../rig/all.js, made by ../rig/mk.py), the sounds of common.js, then fight/*.js, in one
duel.js; the fighters and the ground as files, the landscape read from the site's own img/sakura/.
js/skduel.js opens the page in a frame over the sakura screen. Never edit site/duel/ by hand.
"""
import io, json, re, shutil
from pathlib import Path
from PIL import Image

here = Path(__file__).parent
site = here / "../../../notes_engine/site"
out = site / "duel"
out.mkdir(exist_ok=True)
read = lambda p: (here / p).read_text(encoding="utf-8")

def parts(text, starts):
    """The top-level statements of a file that begin so (they go on until the next one)."""
    lines, got = text.split("\n"), []
    for s in starts:
        i = [n for n, l in enumerate(lines) if l.startswith(s)]
        assert len(i) == 1, (s, len(i))
        j = i[0] + 1
        while j < len(lines) and not re.match(r"(const|let|function|//|\(|[A-Za-z_.]+\()", lines[j]):
            j += 1
        got += lines[i[0]:j]
    return "\n".join(got)

rig = parts(read("../rig/all.js"), [
    "const BW=", "const mk=", "const R=", "const cl=", "const cv=", "const VS=", "const FS=", "const pr=", "gl.bindBuffer(", "const U=",
    "const tex=", "let sam_=", "const mask=", "const mul=", "let CLIP;", "const petals=", "const PET=", "const sm01=", "const ap=", "const REST=", "const EZ=", "const ik=",
    "const SH=", "const fkSam=", "const NX=", "const cr=", "const netW=", "const P2=", "const U2=", "const quadBuf=", "const PUFF=", "const boughs="])
common = parts(read("common.js"), ["const rnd=", "const S=", "let ac=", "const noise=", "const tone=", "const SND=", "const kanji="])

# no antialiasing (the edges are in the pictures) and no WebGL worked out by the processor
a = "gl=cv.getContext('webgl',{alpha:false,antialias:true})"
assert rig.count(a) == 1
rig = rig.replace(a, "gl=cv.getContext('webgl',{alpha:false,antialias:false,failIfMajorPerformanceCaveat:true})")

core = """
// ── The page around the game: its loop, its keys, its loading, what it tells the site ──
const tell=what=>{if(parent!==window)parent.postMessage({duel:what},'*')};
// until it is ready, any error (no WebGL...) gives the page back
let up=false;addEventListener('error',()=>{if(!up)tell('fail')});
const GAMES={},kan=document.getElementById('kanji');let tickRaw=0;
"""
boot = """
const G=GAMES.profil;let lastN=0;
const tick=n=>{requestAnimationFrame(tick);const t=n/1000,dt=Math.min(.04,t-lastN||.016);tickRaw=t-lastN;lastN=t;if(!document.hidden)G.scene(t,dt)};
document.getElementById('back').onclick=()=>{if(!(G.playing()&&G.esc()))tell('leave')};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Escape'){if(!G.esc())tell('leave');return}
 if(/^(Arrow|Space)/.test(e.code)&&!(e.code==='Space'&&e.target.tagName==='BUTTON'&&!G.playing()))e.preventDefault();audio();if(!e.repeat)G.key(e.code,true)});
addEventListener('keyup',e=>G.key(e.code,false));addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('pointerdown',audio);
cv.addEventListener('webglcontextlost',()=>tell('fail'));
window.FIGHT=G.api;window.DUEL=()=>G.state();
(async()=>{const I={};await Promise.all(Object.keys(IMG).map(async k=>{const i=new Image();i.src=IMG[k];await i.decode();I[k]=i;X[k]=tex(i)}));
 const pk=(r,g,b)=>cl((r-g-40)/70)*cl((b-g+10)/40),gr=(r,g,b)=>cl((g-b-12)/40)*cl((g-r+34)/30);
 P.tree=mask(I.tree,pk);P.ground=mask(I.ground,gr);await G.enter();requestAnimationFrame(tick);up=true;tell('ready')})().catch(e=>{console.error(e);tell('fail')});
"""
IDS = ("ronin", "shiro", "akai", "tsuki")
data = ("const IMG=" + json.dumps({"sky": "../img/sakura/sky.webp", "mountains": "../img/sakura/mountains.webp", "tree": "../img/sakura/tree.webp", "ground": "ground.webp"})
        + ",SKINS=" + json.dumps({n: f"{n}.webp" for n in IDS})
        + ",SHEET_P=" + read("skins/places.json").strip() + ",PMETA=" + json.dumps(json.loads(read("../rig/parts/parts.json"))) + ",SITE=true;")
head = "// Made by tools/sakura/duel/site.py from tools/sakura/duel/fight/: change it there, not here.\n(()=>{\n'use strict';\n"
fight = "\n".join(read(f"fight/{n}.js") for n in ("body", "moves", "engine", "main"))
js = head + "\n".join([data, core, rig, common, "{", fight, "}", boot]) + "})();\n"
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

# the knoll turned flat, its deepest part
k = Image.open(site / "img/sakura/knoll.webp").convert("RGBA").rotate(-23, expand=True, resample=Image.BICUBIC)
k.crop(k.getbbox()).crop((300, 0, 1290, 235)).save(out / "ground.webp", quality=88, method=4)
for n in IDS:
    shutil.copyfile(here / f"skins/{n}.webp", out / f"{n}.webp")
print("site/duel:", sum(f.stat().st_size for f in out.iterdir()) // 1024, "KB, duel.js", (out / "duel.js").stat().st_size // 1024, "KB")
