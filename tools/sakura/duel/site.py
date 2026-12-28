"""Makes the site's page of the samurai's duel: python site.py -> notes_engine/site/duel/.

Only the fighting game of fight/, without the three other tries: the pieces it needs of the animated
samurai's page (../rig/all.js, made by ../rig/mk.py), the sounds of common.js, then fight/*.js, in one
duel.js; the fighters (skins/) and the landscape (scene/), both drawn by ../anime/, as files.
js/skduel.js opens the page in a frame over the sakura screen. Never edit site/duel/ by hand.
"""
import json, re, shutil
from pathlib import Path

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
    "const tex=", "let sam_=", "const mul=", "let CLIP;", "const petals=", "const PET=", "const sm01=", "const ap=",
    "const NX=", "const cr=", "const P2=", "const U2=", "const quadBuf=", "const boughs="])
common = parts(read("common.js"), ["const rnd=", "let ac=", "let hiss=", "const noise=", "const tone=", "const SND=", "const kanji="])

# no antialiasing (the edges are in the pictures) and no WebGL worked out by the processor
a = "gl=cv.getContext('webgl',{alpha:false,antialias:true})"
assert rig.count(a) == 1
rig = rig.replace(a, "gl=cv.getContext('webgl',{alpha:false,antialias:false,failIfMajorPerformanceCaveat:true})")

# the ground is a tile that repeats: past its edge the wind reads the next one, not nothing
a = "c=tx(u+vec2(g+gust*1.5,abs(g)*.25)*m/sz);"
assert rig.count(a) == 1
rig = rig.replace(a, "vec2 q=u+vec2(g+gust*1.5,abs(g)*.25)*m/sz;q.x=fract(q.x);c=tx(q);")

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
addEventListener('keydown',e=>{if(e.ctrlKey&&!/^Control/.test(e.code)||e.metaKey||e.altKey)return;if(e.code==='Escape'){if(!G.esc())tell('leave');return}
 if(G.takes(e.code))e.preventDefault();else if(/^(Arrow|Space)/.test(e.code)&&!(e.code==='Space'&&e.target.tagName==='BUTTON'&&!G.playing()))e.preventDefault();audio();if(!e.repeat)G.key(e.code,true)});
addEventListener('keyup',e=>G.key(e.code,false));addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('pointerdown',audio);
cv.addEventListener('webglcontextlost',()=>tell('fail'));
window.FIGHT=G.api;window.DUEL=()=>G.state();
(async()=>{const I={};await Promise.all(Object.keys(IMG).map(async k=>{const i=new Image();i.src=IMG[k];await i.decode();I[k]=i;X[k]=tex(i)}));
 // the ground's grass moves, less and less towards its foot
 {const c=mk(4,64),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#fff');q.addColorStop(.3,'#fff');q.addColorStop(.55,'#000');g.fillStyle=q;g.fillRect(0,0,4,64);P.ground=tex(c)}
 await G.enter();requestAnimationFrame(tick);up=true;tell('ready')})().catch(e=>{console.error(e);tell('fail')});
"""
bodies = json.loads(read("skins/bodies.json"))
bodies = {k: {who: v for who, v in d.items() if (here / f"fight/{who}.js").exists()} for k, d in bodies.items()}
art = [who for who in bodies["rigs"] if (here / f"skins/{who}-front34-art.webp").exists()]  # who also has a drawing of his own
scene = sorted((here / "scene").glob("*.*"))  # the planes of the night, by ../anime/pack.py
data = ("const IMG=" + json.dumps({f.stem: "scene/" + f.name for f in scene})
        + ",SKIN=(id,side)=>id+'-'+side+'.webp',RIGS=" + json.dumps(bodies["rigs"]) + ",SHEETS=" + json.dumps(bodies["sheets"]) + ",WEAPS=" + json.dumps(bodies["weapons"]) + ",ART=" + json.dumps(art) + ";")
head = "// Made by tools/sakura/duel/site.py from tools/sakura/duel/fight/: change it there, not here.\n(()=>{\n'use strict';\n"
fight = "\n".join(read(f"fight/{n}.js") for n in ("effects", "body", "pose", "chain", "postures", "marks", *bodies["rigs"], "brush", "beam", "manga", "arts", "engine", "scenes", "sheets", "hud", "input", "menus", "arenas", "backdrops", "view", "main"))
js = head + "\n".join([data, core, rig, common, "{", fight, "}", boot]) + "})();\n"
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
