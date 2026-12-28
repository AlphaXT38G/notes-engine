// The rectangle of every part of every view, measured on the drawing: node samurai-rects.mjs [views]  ->  samurai-rects.json
//   { view: { ronin: { part: [x, y, w, h] }, akai: { only the parts that need more room } ... } }, sizes multiples of 4.
import { open } from '../studies/cdp.mjs';
import { here } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
process.env.MAXMS = '900000';
const need = createRequire(import.meta.url), file = resolve(here, 'samurai-rects.json'), all = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}, views = (process.argv[2] || 'front34,side,front,back,back34').split(',').filter(v => existsSync(resolve(here, `samurai-${v}.js`)));
const b = await open({ w: 400, h: 300 }), OX = 400, OY = 300, W = 1900, H = 2100;
for (const view of views) { const V = need(`./samurai-${view}.js`), out = {}, looks = V.RIG.pieces ? ['ronin'] : ['ronin', 'shiro', 'akai', 'tsuki'];
  for (const look of looks) { const p = V.parts(look, 'day'), r = {};
    for (const n in p) { if (n === 'defs' || !p[n]) continue; const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W / 2}" height="${H / 2}" viewBox="${-OX} ${-OY} ${W} ${H}" fill="none">${p.defs || ''}${p[n]}</svg>`;
      const q = await b.ev(`const i=new Image();i.src='data:image/svg+xml;base64,'+${JSON.stringify(Buffer.from(svg).toString('base64'))};await i.decode();const c=document.createElement('canvas');c.width=${W / 2};c.height=${H / 2};const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>6){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return [x0,y0,x1,y1]`);
      const x = q[0] * 2 - OX - 4, y = q[1] * 2 - OY - 4, w = Math.ceil((q[2] * 2 + 2 - OX + 4 - x) / 4) * 4, h = Math.ceil((q[3] * 2 + 2 - OY + 4 - y) / 4) * 4; r[n] = [x, y, w, h]; }
    if (look === 'ronin') out.ronin = r; else { const e = {}; for (const n in r) { const a = out.ronin[n], c = r[n]; if (!a || c[0] < a[0] - 1 || c[1] < a[1] - 1 || c[0] + c[2] > a[0] + a[2] + 1 || c[1] + c[3] > a[1] + a[3] + 1) e[n] = c; } out[look] = e; } }
  all[view] = out; console.log(view, Object.keys(out.ronin).length, 'parts;', looks.slice(1).map(l => l + ' ' + Object.keys(out[l]).length).join(', ')); }
writeFileSync(file, JSON.stringify(all, null, 1).replace(/\[\s+(-?\d+),\s+(-?\d+),\s+(-?\d+),\s+(-?\d+)\s+\]/g, '[$1, $2, $3, $4]') + '\n');
await b.close(); process.exit(0);
