OUT=${2:-dev.html}; { cat <<'H'
<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sakura, maquette</title><style>
html,body{margin:0;height:100%;overflow:hidden;background:#1b1430}canvas#sc{position:fixed;inset:0;width:100vw;height:100vh;display:block}
#ld{position:fixed;inset:0;display:grid;place-items:center;color:#ffd6e6;font:600 18px Georgia,serif}
nav{position:fixed;left:16px;bottom:16px;display:flex;gap:8px;flex-wrap:wrap}button{font:600 14px system-ui;padding:10px 14px;border-radius:10px;border:1px solid #ffffff66;background:#2a1730d9;color:#fff;cursor:pointer}button:hover{background:#a8285e}button:focus-visible{outline:3px solid #ffd6e6}
</style></head><body><canvas id="sc"></canvas><div id="ld"></div><nav><button data-a="iai">Coup de sabre</button><button data-a="bow">Salut</button><button data-a="gust">Rafale</button><button data-a="night">Jour / nuit</button><button data-a="zoom">Zoom samouraï</button></nav><script>window.RES=1.5;
H
if [ -n "$1" ]; then cat $1; fi; cat a_lib.js a_paint.js b_far.js c_near.js c_paper.js d_sam.js e_main.js; echo '</script></body></html>'; } > $OUT
