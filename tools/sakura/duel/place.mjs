// The places of the fight as the game shows them: node place.mjs <out.jpg> <sakura|ice|garden> [mid|left|high|pick|empty] ; W, H: the window
//   mid: both in the middle; left: at the end of the arena; high: one of them in the air; pick: behind the menu; empty: nobody (the sakura's card, arenas/README.md). A=, B=: the fighters
import { open } from "../studies/cdp.mjs";
import { duel } from "./page.mjs";
import { writeFileSync } from "node:fs";
const [out, id, how = "mid"] = process.argv.slice(2),
  E = process.env,
  b = await open({ w: +E.W || 1440, h: +E.H || 810 });
await duel(b);
await b.ev(
  `await FIGHT.place('${id}');${
    how === "pick"
      ? "await new Promise(r=>setTimeout(r,900));"
      : `window.requestAnimationFrame=()=>0;let T=100;window.BOT2=()=>({dir:0});window.BOT1=()=>({dir:0});FIGHT.start('${E.A || "ronin"}','${E.B || "kage"}',1);
 for(let i=0;i<130;i++)FIGHT.tick(T+=1/60);const{me,him}=FIGHT;me.x=${how === "left" ? -2050 : -520};him.x=${how === "left" ? -1250 : 520};
 for(let i=0;i<70;i++){${how === "high" ? "him.y=-900;him.vy=0;" : ""}${how === "empty" ? "me.on=him.on=false;" : ""}FIGHT.draw(T+=1/60)}${how === "empty" ? "document.head.insertAdjacentHTML('beforeend','<style>body>*:not(canvas),#hud,.hud{visibility:hidden}canvas{visibility:visible}</style>');" : ""}`
  }return 1`
);
const s = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
writeFileSync(out, Buffer.from(s.data, "base64"));
console.log(out, b.logs.join("\n").slice(0, 800));
await b.close();
process.exit(0);
