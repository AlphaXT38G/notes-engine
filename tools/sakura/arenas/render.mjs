// node render.mjs <ice|garden> [layer...|ground]   -> o/<arena>-<layer>.png (what pack.py takes), and o/<arena>.png: all of them together
//   Q=1: a quick look, half the size, no smoothing
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { over, png } from "./facets.mjs";
const here = dirname(fileURLToPath(import.meta.url)),
  [arena, ...only] = process.argv.slice(2),
  mod = await import(pathToFileURL(resolve(here, arena + ".mjs"))),
  ground = only[0] === "ground",
  t0 = Date.now(),
  S = ground ? mod.ground() : mod.default();
mkdirSync(resolve(here, "o"), { recursive: true });
if (process.env.Q) Object.assign(S, { ss: 1, smap: 3072 });
let all = null;
for (const l of S.layers || ["back", "main", "near"]) {
  if (only.length && !only.includes(l)) continue;
  // a layer may have a window of its own (same eye, same scale)
  const v = S.views && S.views[l],
    was = [S.w, S.h, S.cam];
  if (v) Object.assign(S, { w: v.w, h: v.h, cam: { ...S.cam, k: S.camera().k, sy: v.sy } });
  const p = S.render(l);
  [S.w, S.h, S.cam] = was;
  if (!process.env.Q) writeFileSync(resolve(here, `o/${arena}-${l}.png`), png(p));
  // together, as in a window of 16 by 9 (view.js): the land is a little larger than the window and stands on its ground line
  all = all ? over(all, p, 0, v ? 40 : 0) : p;
}
writeFileSync(resolve(here, `o/${arena}${ground ? "-ground" : ""}.png`), png(all));
console.log(arena, S.tris.length, "facets", ((Date.now() - t0) / 1000).toFixed(1) + " s");
