// The computer against itself, every pair, in node alone (bare.mjs): what sim.mjs says, without a browser to wait for.
//   node simfast.mjs [part/of] [fights per pair] [level 0-2]
// ONLY=goriki: his pairs only.  DMG=1: where each fighter's damage comes from.  MIRROR=1: each one against himself too (sim.mjs always does).
// DUEL_DIR=<folder>: another build.  One node plays one part: `node simfast.mjs 0/2 20 1` and `node simfast.mjs 1/2 20 1` share the work.
import { bare } from "./bare.mjs";

const T0 = Date.now(),
  [part = "0/1", fights = 6, level = 1] = process.argv.slice(2),
  [mine, parts] = part.split("/").map(Number),
  N = +fights,
  { ONLY = "", DMG, MIRROR } = process.env,
  LONGEST = 60 * 240, // images: past that, nobody will win any more
  errors = new Set(),
  w = await bare();
w.BOT = 1;
console.log("ready after", Date.now() - T0, "ms");

const F = w.FIGHT,
  ids = F.ids,
  pairs = [];
ids.forEach((x, i) => {
  for (const y of ids.slice(i)) if ((MIRROR || x !== y) && (!ONLY || (x !== y && [x, y].includes(ONLY)))) pairs.push([x, y]);
});

const used = {}, // fighter: { move: 1 }
  damage = {}, // fighter: { move: damage }
  fought = {}; // fighter: fights
const count = (table, id, key, n) => ((table[id] = table[id] || {})[key] = (table[id][key] || 0) + n);
let T = 100;

// one fight, to the end of its first round
const fight = (x, y) => {
  const seen = { best: 0, bad: 0, why: "", scenes: {}, k: 0 };
  let life = null;
  F.start(x, y, +level);
  for (; seen.k < LONGEST; seen.k++) {
    try {
      F.tick((T += 1 / 60));
    } catch (e) {
      errors.add(
        String((e && e.stack) || e)
          .split("\n")
          .slice(0, 2)
          .join(" ")
      );
      break;
    }
    const { me, him } = F,
      d = w.DUEL();
    for (const [p, o, i] of [
      [me, him, 1],
      [him, me, 0]
    ]) {
      const lost = life ? life[i] - o.hp : 0;
      if (lost > 0) count(damage, p.id, d.scene ? "S-" + d.scene : p.mv ? p.mv.key : "shot", lost);
      if (![p.x, p.y, p.hp, p.ki].every(isFinite) || p.y > 1 || Math.abs(p.x) > 9e3) {
        seen.bad++;
        seen.why = seen.why || [p.id, p.st, p.po, d.scene, p.x | 0, p.y | 0, p.hp].join(" ");
      }
      seen.best = Math.max(seen.best, p.combo);
      if (p.mv && p.stT < 1.5) count(used, p.id, p.mv.key, 1);
    }
    life = [me.hp, him.hp];
    if (d.scene) seen.scenes[d.scene] = 1;
    if (me.hp <= 0 || him.hp <= 0 || (d.phase !== "fight" && d.phase !== "intro")) break;
  }
  fought[x] = (fought[x] || 0) + 1;
  fought[y] = (fought[y] || 0) + 1;
  seen.won = F.me.hp / F.me.max > F.him.hp / F.him.max;
  return seen;
};

for (const [x, y] of pairs.filter((_, i) => i % parts === mine)) {
  let won = 0,
    images = 0,
    best = 0,
    bad = 0,
    why = "",
    stuck = 0;
  const scenes = {};
  for (let g = 0; g < N; g++) {
    // (each on either side in turn)
    const turned = g % 2 === 1,
      r = turned ? fight(y, x) : fight(x, y);
    if (r.won !== turned) won++;
    if (r.k >= LONGEST) stuck++;
    images += r.k;
    best = Math.max(best, r.best);
    bad += r.bad;
    why = why || r.why;
    Object.assign(scenes, r.scenes);
  }
  // (at once: a part cut short still says what it has seen)
  console.log(
    `${x} / ${y}: ${won}-${N - won}, ${Math.round(images / 60 / N)} s, best combo ${best}` +
      (bad ? ` BAD ${bad} (${why})` : "") +
      (stuck ? ` STUCK ${stuck}` : "") +
      ` [${Object.keys(scenes).join(" ")}]`
  );
}
if (+DMG)
  for (const id in damage) {
    const L = Object.entries(damage[id]).sort((a, b) => b[1] - a[1]),
      a = v => Math.round(v / fought[id]);
    console.log(
      `dmg ${id}: ${a(L.reduce((s, e) => s + e[1], 0))} = ` +
        L.slice(0, 14)
          .map(([k, v]) => k + ":" + a(v))
          .join(" ")
    );
  }
console.log(
  "used " +
    Object.keys(used)
      .map(id => `${id}: ${Object.keys(used[id]).length} of ${Object.keys(F.moves ? F.moves(id) : {}).length}`)
      .join(", ")
);
console.log(Date.now() - T0, "ms, errors", [...errors].join(" | "));
process.exit(0);
