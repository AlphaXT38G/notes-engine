// The rules (rules.js) checked through the real keys: node rules.mjs [a fighter's name, kits, edge, edge2 or rest]...; none: all of them
//   Without a browser (bare.mjs), a few seconds each. CHROME=1: in a real one, as before a commit (edge2 needs bare.mjs: not there).
//   ALL=1 lists what passed
import { readFileSync } from "node:fs";
import { bare } from "./bare.mjs";
const code = readFileSync(new URL("rules.js", import.meta.url), "utf8")
    .replace(/\r/g, "")
    .replace(/^(\/\/.*\n)+/, ""),
  setup = part =>
    `window.ER=[];addEventListener('error',e=>ER.push(e.message));window.requestAnimationFrame=()=>0;window.PART=${JSON.stringify(part)};`,
  tell = (part, r, more = "") => {
    console.log(part.padEnd(7), "OK", r.ok.length, "| KO", r.KO.length, r.KO.join(" ; "), "| errors", r.ER.join(" "), more);
    if (process.env.ALL) console.log(r.ok.join("\n"));
    return r.KO.length + r.ER.length;
  };
let parts = process.argv.slice(2),
  bad = 0;
if (process.env.CHROME) {
  const { open } = await import("../studies/cdp.mjs"),
    { duel } = await import("./page.mjs");
  const b = await open({ w: 900, h: 560 });
  await duel(b);
  if (!parts.length) parts = [...(await b.ev("return FIGHT.ids")), "kits", "edge", "rest"];
  for (const part of parts) {
    await b.ev(setup(part) + "return 1");
    bad += tell(part, JSON.parse(await b.ev("return " + code)), b.logs.join("\n").slice(0, 600));
  }
  await b.close();
} else {
  const w = await bare();
  if (!parts.length) parts = [...w.FIGHT.ids, "kits", "edge", "edge2", "rest"];
  for (const part of parts) bad += tell(part, JSON.parse(await w.run(setup(part) + "return " + code)));
}
process.exit(bad ? 1 : 0);
