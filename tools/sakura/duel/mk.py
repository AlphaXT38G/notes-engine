"""Puts the four duels in one page: python mk.py (numpy and Pillow) -> duel.html, to open or serve.

Built on the animated samurai's page (../rig/mk.py makes it): its scene, its camera and its hits.
"""
import base64, io, json, os, subprocess, sys
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, "mk.py"], cwd=f"{here}/../rig", check=True)
read = lambda p: open(f"{here}/{p}", encoding="utf8").read()
rig = read("../rig/sakura-decoupe.html")
js = rig[rig.index("<script>") + 8:rig.index("</script>")]

def sub(a, b):
    global js
    assert js.count(a) == 1, (js.count(a), a[:80])
    js = js.replace(a, b)

# the ground of the side duel: the knoll turned flat, its deepest part
k = Image.open(f"{here}/../../../notes_engine/site/img/sakura/knoll.webp").convert("RGBA").rotate(-23, expand=True, resample=Image.BICUBIC)
k = k.crop(k.getbbox()).crop((300, 0, 1290, 235))
o = io.BytesIO(); k.save(o, "WEBP", quality=88, method=4)
sub("const IMG={", 'const IMG={"ground": "data:image/webp;base64,' + base64.b64encode(o.getvalue()).decode() + '", ')
# close to him, the view stops at the edge of the paintings; HX_: where he is on the screen
sub("const fx=mix(W/2,sx,kz)", "const fx=Math.min(mix(W/2,sx,kz),W-W/(2*Z)-4)")
sub("const at=(g,d)=>", "window.HX_=(W/2+(sx-fx)*Z)/W;const at=(g,d)=>")
# the fighters (skins.py makes them), decoded only when the fight is opened
b64 = lambda p: base64.b64encode(open(f"{here}/{p}", "rb").read()).decode()
skins = "const SKINS={" + ",".join(f'{n}:"data:image/webp;base64,{b64(f"skins/{n}.webp")}"' for n in ("ronin", "shiro", "akai", "tsuki")) + "},SHEET_P=" + read("skins/places.json") + ",PMETA=META;\n"
# the demo's own buttons, keys and loop give way to the duels'
sub("ov.onclick=()=>go(['iai','combo','jump','dash','guard'][Math.random()*5|0]);", "")
sub("addEventListener('keydown',e=>{const n=Object.keys(ACT)[+e.key-1];if(n)go(n)});", "")
sub("buildSam(N,META);", "window.PARTS_=N;P.ground=mask(I.ground,gr);buildSam(N,META);")
sub("zoom=1;window.READY=1;requestAnimationFrame(loop)})();", "boot()})();")
js = skins.replace("PMETA=META", "PMETA=" + json.dumps(json.load(open(f"{here}/../rig/parts/parts.json")))) + js.replace("(async()=>{const I={};", "let boot;(async()=>{const I={};") + "\n{\n" + "\n".join(read(f) for f in ("common.js", "stand.js", "parry.js", "rain.js", "fight/body.js", "fight/moves.js", "fight/engine.js", "fight/main.js")).replace("const boot=", "boot=") + "\n}\n"
open(f"{here}/duel.html", "w", encoding="utf8").write(read("page.html").replace("/*CSS*/", read("fight/fight.css")).replace("/*JS*/", js))
print("duel.html", os.path.getsize(f"{here}/duel.html") // 1024, "KB")
