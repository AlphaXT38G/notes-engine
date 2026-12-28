// Pictures of SVG pages for the samurai's sheets, by the headless Chrome of ../studies/cdp.mjs.
//   shoot([{ svg, w, h, out, bg, scale, box }]): one file each (jpg or png, by its name).
import { open } from '../studies/cdp.mjs';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
export const here = dirname(fileURLToPath(import.meta.url)), OUT = resolve(here, 'o');
export const shoot = async list => {
  process.env.MAXMS = process.env.MAXMS || '600000';
  mkdirSync(OUT, { recursive: true });
  const b = await open({ w: 800, h: 600 });
  for (const s of list) {
    const page = resolve(OUT, `page-${process.pid}.html`), file = resolve(OUT, s.out), W = Math.round(s.w), H = Math.round(s.h), jpg = file.endsWith('.jpg');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(page, `<!DOCTYPE html><meta charset="utf-8"><style>html,body{margin:0;background:${s.bg || 'transparent'}}svg{display:block}</style>${s.html || `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${s.box || `0 0 ${W} ${H}`}" fill="none">${s.svg}</svg>`}`);
    await b.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    if (!s.bg) await b.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    await b.send('Page.navigate', { url: 'file:///' + page.replace(/\\/g, '/') + '?' + Math.random() });
    for (let i = 0; i < 600; i++) { await new Promise(r => setTimeout(r, 60)); if (await b.ev(`return document.readyState==='complete'&&location.href.includes('page-${process.pid}')&&!(window.BUSY)`).catch(() => false)) break; }
    const shot = await b.send('Page.captureScreenshot', { format: jpg ? 'jpeg' : 'png', ...(jpg ? { quality: 92 } : {}), clip: { x: 0, y: 0, width: W, height: H, scale: 1 }, captureBeyondViewport: true });
    writeFileSync(file, Buffer.from(shot.data, 'base64'));
    rmSync(page);
    console.log(file.replace(/\\/g, '/'), W + 'x' + H, b.logs.splice(0).join(' | '));
  }
  await b.close();
};
