// The fighters' sheets: node bodies.mjs [fighter...] [side...]   then python pack.py bodies
//   <fighter>-<side>.js draws a fighter in some forty pieces seen from one side, by night: { RIG, parts, weapon, chain }.
//   Here all the pieces of a side go next to each other on one picture, with his weapon: o/bodies/<fighter>-<side>.png,
//   --art: the same pieces in the fighter's own art (<fighter>-art.js: { parts, weapon, extra, chain }, as above, no RIG: each piece in the
//   same rectangle as the one it stands for): o/bodies/<fighter>-<side>-art.png, at the same places of the sheet.
//   and o/bodies/bodies.json: { rigs: { fighter: { side: RIG } }, sheets: { fighter: { side: { size, places } } }, weapons: { fighter: [x, y, w, h] } }.
import { open } from '../studies/cdp.mjs';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), req = createRequire(import.meta.url), art = process.argv.includes('--art'), args = process.argv.slice(2).filter(a => a !== '--art');
const { sheet } = req('./sheet.js'), IDS = ['ronin', 'tetsu', 'kage', 'goriki', 'tick', 'utsubo', 'hyoga', 'silverine', 'fuchi', 'arnaud', 'heike', 'varvara'], SIDES = ['front34', 'back34', 'side', 'front', 'back'];
const ids = IDS.filter(i => !args.some(a => IDS.includes(a)) || args.includes(i)), sides = SIDES.filter(s => !args.some(a => SIDES.includes(a)) || args.includes(s));
const dir = resolve(here, 'o/bodies'), file = resolve(dir, 'bodies.json');
mkdirSync(dir, { recursive: true });
const out = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
for (const k of ['rigs', 'sheets', 'weapons']) out[k] = out[k] || {};
// Tetsu's volumes are worked out once (o/tetsu/cache), and that takes a minute
process.env.MAXMS = process.env.MAXMS || '240000';
const b = await open({ w: 800, h: 600 });
const paint = async (svg, w, h, box, to) => {
  const page = to + '.html', name = page.split(/[\\/]/).pop();
  writeFileSync(page, `<!DOCTYPE html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box}" preserveAspectRatio="none" fill="none">${svg}</svg>`);
  await b.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await b.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await b.send('Page.navigate', { url: 'file:///' + page.replace(/\\/g, '/') });
  for (let i = 0; i < 400; i++) { await new Promise(r => setTimeout(r, 60)); if (await b.ev(`return document.readyState==='complete'&&location.href.endsWith(${JSON.stringify(name)})`).catch(() => false)) break; }
  const shot = await b.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: h, scale: 1 }, captureBeyondViewport: true });
  writeFileSync(to + '.png', Buffer.from(shot.data, 'base64'));
  rmSync(page);
};
for (const id of ids) for (const side of sides) {
  const own = resolve(here, `${id}-${side}.js`);
  if (!existsSync(own)) continue;
  const base = req(own), his = resolve(here, `${id}-art.js`);
  if (art && !existsSync(his)) continue;
  const { RIG } = base, M = art ? { ...base, ...req(his) } : base, P = { ...M.parts(M.hour || 'night') }, rects = {}, extra = {};
  for (const n in RIG.pieces) rects[n] = RIG.pieces[n].rect;
  if (M.weapon) { const w = M.weapon('night'); extra.blade = w; if (!art) out.weapons[id] = [w.x, w.y, w.w, w.h]; }
  // small drawings the game throws or shows around him
  if (M.extra) Object.assign(extra, Object.fromEntries(Object.entries(M.extra(M.hour || 'night')).map(([n, e]) => ['x_' + n, e])));
  if (M.chain) { const c = M.chain('night'); Object.assign(extra, { link: c.link, linkSide: c.side, weight: c.weight }); }
  for (const n in extra) { rects[n] = [0, 0, extra[n].w, extra[n].h]; P[n] = extra[n].svg; if (extra[n].defs) P.defs = (P.defs || '') + extra[n].defs; }
  for (const n in rects) if (!P[n]) { console.log(id, side, 'NO PIECE', n); delete rects[n]; }
  // the smaller picture when the pieces keep nearly their size in it
  let pw = 2048, ph = 1024, s; try { s = sheet(P, rects, pw, ph); if (pw / s.size[0] < .9) throw 0; } catch (e) { ph = 2048; s = sheet(P, rects, pw, ph); }
  await paint(s.svg, pw, ph, `0 0 ${s.size[0]} ${s.size[1]}`, resolve(dir, `${id}-${side}${art ? '-art' : ''}`));
  // the places of what is not in the drawing of the body are told in its own frame
  for (const n in extra) if (n !== 'blade') s.places[n].splice(4, 4, extra[n].x === undefined ? -extra[n].w / 2 : extra[n].x, extra[n].y === undefined ? -extra[n].h / 2 : extra[n].y, extra[n].w, extra[n].h);
  if (art) {
    // the game places them with the figures of the first sheet: they must be the same
    const was = out.sheets[id][side], now = { size: s.size, places: JSON.parse(JSON.stringify(s.places)) }, off = Object.keys(was.places).filter(n => !now.places[n] || was.places[n].slice(0, 4).some((v, i) => Math.abs(v - now.places[n][i]) > .5));
    console.log(`${id}-${side}-art`, pw + 'x' + ph, was.size.join() === s.size.join() && !off.length ? 'same places' : 'PLACES DIFFER ' + off.slice(0, 9), b.logs.splice(0).join(' | '));
    continue;
  }
  if (side === 'front34') { out.rigs[id] = {}; out.sheets[id] = {}; }
  const at = v => Math.round(v * 100) / 100, slim = o => Array.isArray(o) ? o.map(slim) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, slim(v)])) : typeof o === 'number' ? (Math.abs(o) < 7 ? Math.round(o * 1e4) / 1e4 : at(o)) : o;
  out.rigs[id][side] = slim(RIG); out.sheets[id][side] = { size: s.size, places: slim(s.places) };
  console.log(`${id}-${side}`, pw + 'x' + ph, 'scale ' + (pw / s.size[0]).toFixed(2), Object.keys(rects).length + ' pieces', b.logs.splice(0).join(' | '));
}
if (!art) {
  // somebody else may have made his own meanwhile: only what was drawn here is changed
  const last = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  for (const k of ['rigs', 'sheets', 'weapons']) { last[k] = last[k] || {}; for (const id of ids) if (out[k][id]) last[k][id] = out[k][id]; }
  writeFileSync(file, JSON.stringify(last));
}
await b.close();
process.exit(0);
