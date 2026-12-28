// Every screen of the interface, as it is seen: node tour.mjs o/t desk|phone|up [only,these] : o/t-desk.jpg, a sheet of them (o/t-desk-<name>.jpg each).
// ART=1: each fighter in his own art. ME=tetsu FOE=kage: who fights
import { open, sleep } from "../studies/cdp.mjs";
import { duel } from "./page.mjs";
import { readFileSync, writeFileSync } from "node:fs";
const [out = "o/t", size = "desk", only = ""] = process.argv.slice(2),
  E = process.env,
  [w, h, mobile] = { desk: [1280, 720, false], phone: [812, 375, true], up: [375, 812, true] }[size],
  b = await open({ w, h, mobile });
await duel(b);
const me = E.ME || "ronin",
  foe = E.FOE || "kage",
  shots = [],
  want = only.split(",").filter(Boolean);
const click = s =>
  b
    .ev(
      `const e=[...document.querySelectorAll('#fight button')].find(e=>e.offsetParent&&e.textContent.trim().startsWith(${JSON.stringify(s)}));if(!e)return 'no '+${JSON.stringify(s)};e.click();return ''`
    )
    .then(m => m && console.log(m));
const key = (c, on) => b.ev(`document.body.dispatchEvent(new KeyboardEvent('${on ? "keydown" : "keyup"}',{code:'${c}',bubbles:true}))`),
  tap = async (c, n = 60) => {
    await key(c, 1);
    await sleep(n);
    await key(c, 0);
  };
const shot = async n => {
  if (want.length && !want.includes(n)) return;
  const f = `${out}-${size}-${n}.jpg`;
  await b.shot(f);
  shots.push([n, f]);
};
const fight = async (m, d = 560) => {
  await b.ev(`window.BOT2=()=>({dir:0});FIGHT.start('${me}','${foe}',1,'${m}')`);
  await sleep(1900);
  await b.ev(`FIGHT.me.x=-${d / 2};FIGHT.him.x=${d / 2};FIGHT.me.ki=230;FIGHT.him.ki=120`);
};
await sleep(700);
await shot("menu");
await click("Choose the opponent");
await sleep(500);
await shot("against");
await click("Back");
await click("Moves");
await sleep(200);
await shot("moves");
await click("Close");
await click("Keys");
await sleep(200);
await shot("keys");
await click("Close");
await fight("vs");
await b.ev("FIGHT.him.hp*=.62;FIGHT.me.hp*=.81");
for (const c of ["KeyX", "KeyC", "KeyV"]) {
  await tap(c);
  await sleep(150);
}
await sleep(60);
await shot("combo");
await sleep(900);
await shot("fight");
await key("ArrowLeft", 1);
await b.ev(`let n=0;window.BOT2=()=>n++?{dir:0}:{dir:0,cmd:{id:'M'}};FIGHT.him.x=FIGHT.me.x+620`);
await sleep(230);
await shot("guard");
await key("ArrowLeft", 0);
await sleep(500);
await b.ev("window.BOT2=()=>({dir:0})");
await tap("Escape");
await sleep(200);
await shot("pause");
await tap("Escape");
await b.ev("FIGHT.him.hp=1;FIGHT.me.wins=1;FIGHT.him.x=FIGHT.me.x+560");
await tap("KeyC");
await sleep(1000);
await shot("finish");
await tap("KeyS");
await sleep(1500);
await shot("final");
await sleep(5200);
await shot("result");
await fight("train");
await tap("KeyS");
await sleep(200);
await shot("train");
// the sheet
const n = size === "up" ? 6 : 3,
  s = await b.ev(
    `const L=${JSON.stringify(shots.map(([n, f]) => [n, "data:image/jpeg;base64," + readFileSync(f).toString("base64")]))},I=await Promise.all(L.map(async([n,u])=>{const i=new Image;i.src=u;await i.decode();return[n,i]})),C=${n},cw=${size === "up" ? 320 : 640},ch=Math.round(cw*${h / w}),c=document.createElement('canvas');c.width=C*cw;c.height=Math.ceil(I.length/C)*(ch+20);const g=c.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,c.width,c.height);g.font='14px sans-serif';I.forEach(([n,i],k)=>{const x=k%C*cw,y=(k/C|0)*(ch+20);g.drawImage(i,x,y+20,cw,ch);g.fillStyle='#fff';g.fillText(n,x+4,y+14)});return c.toDataURL('image/jpeg',.86)`
  );
writeFileSync(`${out}-${size}.jpg`, Buffer.from(s.split(",")[1], "base64"));
console.log(`${out}-${size}.jpg`, b.logs.join("\n").slice(0, 600));
await b.close();
process.exit(0);
