// Blows as they land, on screen: node blow.mjs <out.jpg> <key> <fighter>...   one line each: the images from the one that hits (ART=1: their own art; COLS=3: fewer, bigger)
import { open } from "../studies/cdp.mjs";
import { duel } from "./page.mjs";
import { writeFileSync } from "node:fs";
const [out, key = "H", ...ids] = process.argv.slice(2),
  C = +process.env.COLS || 6,
  W = 1920 / C,
  H = (W * 9) / 16,
  b = await open({ w: 960, h: 540 });
await duel(b);
const r =
  await b.ev(`window.requestAnimationFrame=()=>0;const cv=document.querySelector('#sc'),ov=document.querySelector('#ov'),L=[];let T=100,go=0;window.BOT2=()=>({dir:0});
 for(const id of ${JSON.stringify(ids)}){window.BOT1=()=>({dir:0});FIGHT.start(id,id==='tetsu'?'ronin':'tetsu',1);for(let i=0;i<110;i++)FIGHT.tick(T+=1/60);const m=FIGHT.me,h=FIGHT.him;m.x=-400;h.x=420;for(let i=0;i<30;i++)FIGHT.draw(T+=1/60);const hp=h.hp;let sent=0;window.BOT1=()=>sent++?{dir:0}:{dir:0,cmd:{id:'${key}',s:0}};let n=0;
  for(let i=0;i<90&&n<18;i++){FIGHT.draw(T+=1/60);if(h.hp<hp||n){if(n%${18 / C}===0){const c=document.createElement('canvas');c.width=${W};c.height=${H};const g=c.getContext('2d');for(const l of[cv,ov])g.drawImage(l,0,0,${W},${H});L.push(c)}n++}}while(L.length%${C})L.push(L[L.length-1]||document.createElement('canvas'))}
 const c=document.createElement('canvas');c.width=1920;c.height=${H}*Math.ceil(L.length/${C});const g=c.getContext('2d');L.forEach((q,i)=>g.drawImage(q,i%${C}*${W},(i/${C}|0)*${H}));return c.toDataURL('image/jpeg',.88)`);
writeFileSync(out, Buffer.from(r.split(",")[1], "base64"));
console.log(out, b.logs.join("\n").slice(0, 900));
await b.close();
process.exit(0);
