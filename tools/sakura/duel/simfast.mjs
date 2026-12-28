// The computer against itself, every pair, in node alone (bare.mjs): what sim.mjs says, without a browser to wait for.
//   node simfast.mjs all 40 1          every pair, shared between two nodes (JOBS=2), then the table: each one's share of wins, pair by pair
//   node simfast.mjs [part/of] [fights per pair] [level 0-2]      one part, in this node (one game for one node)
// ONLY=goriki or ONLY=goriki,tick: their pairs only.  DMG=1: where each fighter's damage comes from.  MIRROR=1: each one against himself too (sim.mjs always does).
// DUEL_DIR=<folder>: another build.  A fight takes about two seconds: ten fighters, 40 fights a pair, half an hour.
// How sure it is: with 40 fights, a pair that is even falls between 14 and 26 (19 times in 20); with 20, between 6 and 14.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { bare } from "./bare.mjs";

const T0 = Date.now(),
  [part = "0/1", fights = "6", level = "1"] = process.argv.slice(2),
  [mine, parts] = part.split("/").map(Number),
  N = +fights,
  { DMG, MIRROR } = process.env,
  ONLY = (process.env.ONLY || "").split(",").filter(Boolean),
  LONGEST = 60 * 240, // images: past that, nobody will win any more
  errors = new Set();

// the table of what the parts have said
const table = lines => {
  const wins = {}, // fighter: { opponent: [won, fought] }
    add = (x, y, won, n) => {
      const c = ((wins[x] = wins[x] || {})[y] = wins[x][y] || [0, 0]);
      c[0] += won;
      c[1] += n;
    },
    beyond = [];
  for (const l of lines) {
    const m = l.match(/^(\w+) \/ (\w+): (\d+)-(\d+),/);
    if (!m || m[1] === m[2]) continue;
    const [a, b] = [+m[3], +m[4]];
    add(m[1], m[2], a, a + b);
    add(m[2], m[1], b, a + b);
    if (Math.max(a, b) > 0.75 * (a + b)) beyond.push(`${m[1]}/${m[2]} ${a}-${b}`);
  }
  const all = id => Object.values(wins[id]).reduce((s, c) => [s[0] + c[0], s[1] + c[1]], [0, 0]),
    share = c => c[0] / c[1],
    ids = Object.keys(wins).sort((x, y) => share(all(y)) - share(all(x)));
  for (const id of ids) {
    const p = share(all(id)),
      sure = 196 * Math.sqrt((p * (1 - p)) / all(id)[1]);
    console.log(
      `${id.padEnd(10)}${(100 * p).toFixed(0).padStart(3)} % ±${sure.toFixed(0)} of ${all(id)[1]} ${p < 0.4 || p > 0.6 ? "<<" : "  "} | ` +
        ids
          .filter(o => wins[id][o])
          .map(o => `${o} ${Math.round(100 * share(wins[id][o]))}`)
          .join("  ")
    );
  }
  console.log("pairs beyond 75/25: " + (beyond.join(", ") || "none"));
};
// every part at once, each in a node of its own
const together = async () => {
  const jobs = +process.env.JOBS || 2,
    lines = [];
  let failed = 0;
  await Promise.all(
    Array.from(
      { length: jobs },
      (_, i) =>
        new Promise(done => {
          const node = spawn(process.execPath, [fileURLToPath(import.meta.url), `${i}/${jobs}`, fights, level], {
            stdio: ["ignore", "pipe", "inherit"]
          });
          let rest = "";
          node.stdout.on("data", t => {
            const L = (rest + t).split("\n");
            rest = L.pop();
            for (const l of L) console.log(l);
            lines.push(...L);
          });
          node.on("close", code => {
            if (code) failed++;
            done();
          });
        })
    )
  );
  table(lines);
  if (failed) console.log(`${failed} part(s) stopped before the end: the table is not whole`);
  process.exit(failed ? 1 : 0);
};
if (part === "all") await together();

const w = await bare();
w.BOT = 1;
console.log("ready after", Date.now() - T0, "ms");

const F = w.FIGHT,
  ids = F.ids,
  pairs = [];
ids.forEach((x, i) => {
  for (const y of ids.slice(i))
    if ((MIRROR || x !== y) && (!ONLY.length || (x !== y && (ONLY.includes(x) || ONLY.includes(y))))) pairs.push([x, y]);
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
