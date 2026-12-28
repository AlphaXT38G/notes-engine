// A staged move, image by image, as the game shows it (whole screen): node scene.mjs <out.jpg> <fighter> <foe> <scene> [first-last/step]
//   the scene: super, throw, flurry, finish, or one of the fighter's own; PRESS=1: every ring is pressed on time; W, H: the window
import { open } from "../studies/cdp.mjs";
import { duel } from "./page.mjs";
import { writeFileSync } from "node:fs";
const [out, id, foe, name, o = "0-240/8"] = process.argv.slice(2),
  E = process.env,
  w = +E.W || 960,
  h = +E.H || 540,
  [a, z, s] = o
    .match(/(\d+)-(\d+)\/(\d+)/)
    .slice(1)
    .map(Number),
  b = await open({ w, h });
await duel(b);
const r =
  await b.ev(`window.requestAnimationFrame=()=>0;window.BOT2=()=>({dir:0});window.BOT1=()=>({dir:0});let T=100;const L=[],cv=document.querySelector('#sc'),ov=document.querySelector('#ov');FIGHT.start('${id}','${foe}',1);for(let i=0;i<110;i++)FIGHT.tick(T+=1/60);
 const st=()=>FIGHT.draw(T+=1/60),me=FIGHT.me,him=FIGHT.him;for(const p of[me,him])if(p.c.place)await FIGHT.bringPlace(p.c.place);me.x=-330;him.x=330;me.ki=300;${name === "finish" ? "him.hp=0;FIGHT.phase='finish';" : ""}for(let i=0;i<20;i++)st();${name === "super" ? "FIGHT.super(me);" : ""}FIGHT.startScene(me,'${name}',{dmg:100});
 for(let i=0;i<=${z};i++){${E.PRESS ? "const S=FIGHT.scene;if(S&&S.beats)for(const b of S.beats)if(!b.got&&Math.abs(b.t-S.t)<=1)FIGHT.press();" : ""}st();if(i>=${a}&&(i-${a})%${s}===0){const c=document.createElement('canvas');c.width=${+E.CELL || 320};c.height=Math.round(c.width*${h / w});const g=c.getContext('2d');for(const l of[cv,ov])g.drawImage(l,0,0,c.width,c.height);g.fillStyle='#fff';g.font='12px sans-serif';g.fillText(i+' t'+(FIGHT.scene?Math.round(FIGHT.scene.t):'-'),4,12);L.push(c)}}
 const C=${+E.COLS || 6},k=L[0],c=document.createElement('canvas');c.width=C*k.width;c.height=Math.ceil(L.length/C)*k.height;const g=c.getContext('2d');L.forEach((q,i)=>g.drawImage(q,i%C*k.width,(i/C|0)*k.height));return c.toDataURL('image/jpeg',.86)`);
writeFileSync(out, Buffer.from(r.split(",")[1], "base64"));
console.log(out, b.logs.join("\n").slice(0, 1500));
await b.close();
process.exit(0);
