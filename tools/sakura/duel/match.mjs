// Two fighters play by themselves: node match.mjs <out> <a> <b> <seconds> [w h]. Or one scene: SCENE=super|finish|throw
import { open, sleep } from "../studies/cdp.mjs";
import { duel } from "./page.mjs";
const [out, a, c, sec, w = 1280, h = 720] = process.argv.slice(2),
  b = await open({ w: +w, h: +h });
await b.send("Page.addScriptToEvaluateOnNewDocument", {
  source:
    "window.ER=[];addEventListener('error',e=>ER.push(e.message+' @'+e.lineno+':'+e.colno));addEventListener('unhandledrejection',e=>ER.push('promise '+(e.reason&&e.reason.stack||e.reason)))"
});
await duel(b);
if (process.env.PICK) {
  await sleep(900);
  await b.shot(out + "-pick.jpg");
}
await b.ev(
  `window.LOG={};window.BAD=0;window.F=0;window.W=0;FIGHT.start('${a}','${c}',2);let l=performance.now();window.DT=[];(function f(){F++;const n=performance.now();DT.push(n-l);l=n;const s=DUEL();if(s){for(const k of[s.a,s.b,s.scene&&'scene '+s.scene])if(k)LOG[k]=(LOG[k]||0)+1;if([s.mx,s.hx,s.my,s.hy,s.me].some(v=>v!==v))BAD++;W=Math.max(W,s.combo)}requestAnimationFrame(f)})();return 1`
);
if (process.env.SCENE) {
  await sleep(1900);
  const n = process.env.SCENE;
  await b.ev(
    `FIGHT.him.x=300;FIGHT.me.x=-300;${n === "finish" ? "FIGHT.him.hp=0;FIGHT.phase='finish';" : ""}FIGHT.startScene(FIGHT.me,'${n === "super" ? a : n}',{dmg:100});return 1`
  );
  for (let i = 0; i < 8; i++) {
    await sleep(+(process.env.STEP || 300));
    await b.shot(`${out}-${i}.jpg`);
  }
} else {
  await b.ev("window.BOT=1;return 1");
  const t0 = Date.now();
  let i = 0;
  while (Date.now() - t0 < sec * 1000) {
    await sleep(2100);
    await b.shot(`${out}-${i++}.jpg`);
    if ((await b.ev("return DUEL().phase")) === "over") break;
  }
}
console.log(
  a,
  c,
  await b.ev(
    "const d=DT.slice(30).sort((x,y)=>x-y);return JSON.stringify({s:DUEL(),bad:BAD,maxCombo:W,med:+d[d.length>>1].toFixed(1),p95:+d[d.length*.95|0].toFixed(1),ER:[...new Set(ER)],log:Object.keys(LOG).sort().join(' ')})"
  ),
  b.logs.join("|").slice(0, 400)
);
await b.close();
process.exit(0);
