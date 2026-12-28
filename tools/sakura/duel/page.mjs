// The duel's page (made by site.py), served to a browser of studies/cdp.mjs: await duel(b) opens it and waits for the game.
// ART=1: each fighter in his own art (for every tool that opens it).  DUEL_DIR=<folder>: another build of the page (a trial in o/)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { sleep } from "../studies/cdp.mjs";
const root = resolve(process.env.DUEL_DIR || resolve(dirname(fileURLToPath(import.meta.url)), "../../../notes_engine/site/duel")),
  T = { ".html": "text/html", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png" };
export async function duel(b) {
  const s = createServer(async (q, r) => {
    const p = q.url.split("?")[0],
      f = resolve(root, "." + (p === "/" ? "/index.html" : p));
    try {
      if (!f.startsWith(root)) throw 0;
      const d = await readFile(f);
      r.writeHead(200, { "content-type": T[extname(f)] || "application/octet-stream" });
      r.end(d);
    } catch {
      r.writeHead(404);
      r.end();
    }
  });
  await new Promise(k => s.listen(0, "127.0.0.1", k));
  await b.send("Page.navigate", { url: `http://127.0.0.1:${s.address().port}/${process.env.ART ? "?art=1" : ""}` });
  for (let i = 0; i < 200; i++) {
    await sleep(100);
    try {
      if (await b.ev("return !!(window.DUEL&&DUEL()&&DUEL().phase&&FIGHT.loaded)")) return;
    } catch {}
    if (b.logs.some(l => /^EXC/.test(l))) break; // it will not come any more
  }
  throw new Error("the duel did not open: " + b.logs.join(" | ").slice(0, 600));
}
