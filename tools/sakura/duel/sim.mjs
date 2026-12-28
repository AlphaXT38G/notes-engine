// The computer against itself, every pair, without the picture (quick): node sim.mjs [first/of] [fights per pair] [level 0-2] : who wins, how long, what is never used
// ONLY=goriki: his pairs only.  DMG=1: where each fighter's damage comes from, per fight (move:damage, S = in a staged move)
const T0 = Date.now();
import { open } from "../studies/cdp.mjs";
import { duel } from "./page.mjs";
const [part = "0/1", N = 6, LV = 1] = process.argv.slice(2),
  [a, n] = part.split("/").map(Number),
  b = await open({ w: 640, h: 360 });
await b.send("Page.addScriptToEvaluateOnNewDocument", {
  source: "window.ER=[];addEventListener('error',e=>ER.push(e.message+' @'+e.lineno+':'+e.colno))"
});
await duel(b);
const r =
  await b.ev(`const t00=performance.now();window.requestAnimationFrame=()=>0;window.BOT=1;let T=100,I=FIGHT.ids,P=[],R=[];for(let i=0;i<I.length;i++)for(let j=i;j<I.length;j++)P.push([I[i],I[j]]);P=P.filter(p=>!${JSON.stringify(process.env.ONLY || "")}||p[0]!==p[1]&&p.includes(${JSON.stringify(process.env.ONLY || "")}));const DM={},NF={};
 const U={};for(const [x,y] of P.filter((_,i)=>i%${n}===${a})){let w=0,t=0,bad=0,why='',stuck=0,c=0,sc={};const N=${N};for(let g=0;g<N;g++){const s=g%2;FIGHT.start(s?y:x,s?x:y,${LV});let k=0,ph='',best=0,h0=null;for(;k<60*240;k++){FIGHT.tick(T+=1/60);const m=FIGHT.me,h=FIGHT.him,d=DUEL();if(h0)[[m,h,1],[h,m,0]].forEach(([p,o,i])=>{const l=h0[i]-o.hp;if(l>0){const q=DM[p.id]=DM[p.id]||{},n=d.scene?'S-'+d.scene:p.mv?p.mv.key:'shot';q[n]=(q[n]||0)+l}});h0=[m.hp,h.hp];for(const p of[m,h]){if(![p.x,p.y,p.hp,p.ki].every(isFinite)||p.y>1||Math.abs(p.x)>9e3){bad++;why=why||[p.id,p.st,p.po,d.scene,p.x|0,p.y|0,p.hp].join(' ')}c=Math.max(c,p.combo);if(p.mv&&p.stT<1.5)(U[p.id]=U[p.id]||{})[p.mv.key]=1}if(d.scene)sc[d.scene]=1;if(m.hp<=0||h.hp<=0||d.phase!=='fight'&&d.phase!=='intro')break}if(k>=60*240)stuck++;const m=FIGHT.me,h=FIGHT.him,won=m.hp/m.max>h.hp/h.max;if(won!==!!s)w++;t+=k/60;NF[m.id]=(NF[m.id]||0)+1;NF[h.id]=(NF[h.id]||0)+1}
  R.push(x+' / '+y+': '+w+'-'+(N-w)+', '+Math.round(t/N)+' s, best combo '+c+(bad?' BAD '+bad+' ('+why+')':'')+(stuck?' STUCK '+stuck:'')+' ['+Object.keys(sc).join(' ')+']')}
 if(${+(process.env.DMG || 0)})for(const i in DM)R.push('dmg '+i+': '+Math.round(Object.values(DM[i]).reduce((a,b)=>a+b,0)/NF[i])+' = '+Object.entries(DM[i]).sort((a,b)=>b[1]-a[1]).slice(0,14).map(([k,v])=>k+':'+Math.round(v/NF[i])).join(' '));
 return R.join('\\n')+'\\nused '+Object.entries(U).map(([k,v])=>k+': '+Object.keys(v).length+' of '+Object.keys(FIGHT.moves?FIGHT.moves(k):{}).length).join(', ')+'\\n'+Math.round(performance.now()-t00)+' ms, errors '+[...new Set(ER)].join(' | ')`);
console.log("ready after", Date.now() - T0, "ms\n" + r, b.logs.join("|").slice(0, 400));
await b.close();
process.exit(0);
