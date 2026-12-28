// Moves seen image by image, drawn by the game itself: node strip.mjs <out.jpg> <fighter> [foe] <move>[@first-last/step] ...
//   move: a blow (M, sp11...), a posture (stand, bdash, fly...), or walk, back, run. BOX=w,h,up: what is shown (room units); COLS, CELL, BG=flat
//   HIT=1: the other one stands in front of him and takes it (his own reactions are seen too); CROUCH=1: crouched
import { open } from "../studies/cdp.mjs";
import { duel } from "./page.mjs";
import { readFileSync, writeFileSync } from "node:fs";
const [out, id, ...R] = process.argv.slice(2),
  fighters = Object.keys(JSON.parse(readFileSync("skins/bodies.json", "utf8")).sheets),
  foe = R.length > 1 && fighters.includes(R[0]) ? R.shift() : id;
const b = await open({ w: 900, h: 620 }),
  E = process.env,
  [bw, bh, up] = (E.BOX || "2300,2100,150").split(",").map(Number);
await duel(b);
const r = await b.ev(
  `window.requestAnimationFrame=()=>0;let DIR=0;window.BOT2=()=>({dir:0,down:${E.CROUCH ? 1 : 0}});window.BOT1=()=>({dir:DIR});let T=100;const L=${JSON.stringify(R)},CELL=${+E.CELL || 230},ch=Math.round(CELL*${bh / bw}),shots=[];
 const cv=document.querySelector('#sc'),ov=document.querySelector('#ov');FIGHT.start('${id}','${foe}',0);const st=()=>FIGHT.draw(T+=1/60);for(let i=0;i<110;i++)FIGHT.tick(T+=1/60);for(let i=0;i<3;i++)st();
 const grab=(txt,x0,y0)=>{const c=document.createElement('canvas');c.width=CELL;c.height=ch;const g=c.getContext('2d'),V=FIGHT.cam,v=V.v,W=cv.width,H=cv.height,gy=H*(V.gy||.87);for(const l of[cv,ov]){const q=l.width/W;g.drawImage(l,(W/2+(x0-V.x)*v-${bw}/2*v)*q,(gy-(${bh}-${up})*v)*q,${bw}*v*q,${bh}*v*q,0,0,CELL,ch)}g.fillStyle='#fff';g.font='12px sans-serif';g.fillText(txt,4,12);shots.push(c)};
 for(const e of L){const [k,o='']=e.split('@'),me=FIGHT.me,him=FIGHT.him,m=me.c.mv[k],go=k==='walk'||k==='back'||k==='run';for(const p of[me,him]){p.x=p===me?-300:${E.HIT ? "(m&&m.reach?-300+Math.min(m.reach," + (E.AT || 900) + "):600)" : "2000"};p.y=0;p.vx=p.vy=p.push=0;p.hp=p.max;p.trail.length=0;p.ghosts.length=0;FIGHT.setSt(p,'idle','stand',1);p.bt=9}me.ki=300;FIGHT.phase='fight';for(let i=0;i<16;i++)st();
  let len=m?m.len:({dash:19,bdash:23,land:12,heavy:21,recoil:45,hitH:27,hitL:27,hitC:25,crumple:60,stun:90,fly:44,fall:17,rise:25,tech:21,grab:29,hurl:52,intro:84,noto:122,win:62,lose:66,up:50,flipF:50,flipB:50,skid:18,block:16}[k]||30);let [a,z,s]=(o.match(/(\\d+)-(\\d+)(?:\\/(\\d+))?/)||[0,0,len,0]).slice(1).map(Number);if(!s)s=Math.max(1,Math.ceil((z-a)/${+E.N || 12}));
  if(m){if(m.air){me.y=-1000;me.vy=-200;me.vx=500;FIGHT.setSt(me,'air','up',1);st()}FIGHT.startMove(me,m)}else if(go){me.x=-2000;him.x=2000;if(k==='run'){FIGHT.setSt(me,'run','run',5);}me.vx=0}else{me.po='';me.st='x';FIGHT.act(me,k,1)}
  const X0=me.x;for(let i=0;i<=z;i++){if(go){DIR=k==='back'?-1:1}if(i>=a&&(i-a)%s===0)grab(k+' '+i+(me.mv?'':' '+me.st),go||E_FOLLOW?me.x:(X0+${E.HIT ? 330 : 250}),0);st()}DIR=0;shots.push(null)}
 const C=${+E.COLS || 12},rows=[];let row=[];for(const s of shots){if(!s||row.length===C){if(row.length)rows.push(row);row=[]}if(s)row.push(s)}if(row.length)rows.push(row);const c=document.createElement('canvas');c.width=Math.max(...rows.map(r=>r.length))*CELL;c.height=rows.length*ch;const g=c.getContext('2d');rows.forEach((r,j)=>r.forEach((s,i)=>g.drawImage(s,i*CELL,j*ch)));return c.toDataURL('image/jpeg',.86)`.replace(
    "E_FOLLOW",
    E.FOLLOW ? "true" : "false"
  )
);
writeFileSync(out, Buffer.from(r.split(",")[1], "base64"));
console.log(out, b.logs.join("\n").slice(0, 1500));
await b.close();
process.exit(0);
