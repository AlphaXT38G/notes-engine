// The sakura screen's drawn pictures, made from their drawing: node export.mjs [name...] [--day|--night]
//   layers.js gives every picture as an SVG with its place; a headless Chrome of our own (../studies/cdp.mjs)
//   paints it on nothing, at the size the site needs, into o/<day|night>/<name>.png; pack.py makes the site's
//   files of them. Without a name: all of them.
//   --look: a flat colour behind and a jpg, to judge a picture by eye (o/look/).
import { open } from '../studies/cdp.mjs';
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), args = process.argv.slice(2), has = k => args.includes(k);
const names = args.filter(k => !k.startsWith('--')), hours = has('--day') ? ['day'] : has('--night') ? ['night'] : ['day', 'night'];
process.env.MAXMS = process.env.MAXMS || '900000';
const { layers, FRAMES } = createRequire(import.meta.url)('./layers.js');
const b = await open({ w: 800, h: 600 });
for (const hour of hours) {
  const all = layers(hour === 'night');
  for (const name of names.length ? names : Object.keys(all)) {
    const L = all[name];
    if (!L) continue;
    const t0 = Date.now(), [x, y, w, h] = L.box, [ox, oy, k] = FRAMES[L.frame || 'box'], s = L.scale || 1.5;
    const W = Math.round(w * s), H = Math.round(h * s), dir = resolve(here, 'o', has('--look') ? 'look' : hour);
    mkdirSync(dir, { recursive: true });
    const page = resolve(dir, name + '.html');
    writeFileSync(page, `<!DOCTYPE html><meta charset="utf-8"><style>html,body{margin:0;background:${has('--look') ? (hour === 'night' ? '#2a2f5c' : '#bcd3d6') : 'transparent'}}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${(x - ox) / k} ${(y - oy) / k} ${w / k} ${h / k}" preserveAspectRatio="none" fill="none">${L.svg()}</svg>`);
    await b.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await b.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    await b.send('Page.navigate', { url: 'file:///' + page.replace(/\\/g, '/') });
    for (let i = 0; i < 400; i++) { await new Promise(r => setTimeout(r, 100)); if (await b.ev(`return document.readyState==='complete'&&location.href.endsWith(${JSON.stringify(name + '.html')})`).catch(() => false)) break; }
    const shot = await b.send('Page.captureScreenshot', { format: has('--look') ? 'jpeg' : 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 }, captureBeyondViewport: true });
    writeFileSync(resolve(dir, `${name}${has('--look') ? '-' + hour + '.jpg' : '.png'}`), Buffer.from(shot.data, 'base64'));
    rmSync(page);
    console.log(hour, name, W + 'x' + H, ((Date.now() - t0) / 1000).toFixed(1) + ' s', b.logs.splice(0).join(' | '));
  }
}
await b.close();
process.exit(0);
