// The rectangle of every piece, measured on the drawing: node goriki-rects.mjs [front34...]  ->  goriki-rects.json { side: { piece: [x, y, w, h] } }
import { open } from '../studies/cdp.mjs';
import { here } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
process.env.MAXMS = '58000';
const need = createRequire(import.meta.url), file = resolve(here, 'goriki-rects.json'), all = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}, sides = process.argv.length > 2 ? process.argv.slice(2) : ['front34'];
const b = await open({ w: 400, h: 300 }), OX = 700, OY = 500, W = 2300, H = 2200, k = .5;
for (const side of sides) { const p = need(`./goriki-${side}.js`).parts('night'), r = {};
  for (const n in p) { const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * k}" height="${H * k}" viewBox="${-OX} ${-OY} ${W} ${H}" fill="none">${p[n]}</svg>`;
    const q = await b.ev(`const i=new Image();i.src='data:image/svg+xml;base64,'+${JSON.stringify(Buffer.from(svg).toString('base64'))};await i.decode();const c=document.createElement('canvas');c.width=${W * k};c.height=${H * k};const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>5){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return [x0,y0,x1,y1]`);
    const x = Math.floor(q[0] / k) - OX - 3, y = Math.floor(q[1] / k) - OY - 3; r[n] = [x, y, Math.ceil((q[2] / k + 2 - OX + 3 - x) / 4) * 4, Math.ceil((q[3] / k + 2 - OY + 3 - y) / 4) * 4]; }
  all[side] = r; console.log(side, Object.keys(r).length, 'pieces'); }
writeFileSync(file, JSON.stringify(all, null, 1).replace(/\[\s+(-?\d+),\s+(-?\d+),\s+(-?\d+),\s+(-?\d+)\s+\]/g, '[$1, $2, $3, $4]') + '\n');
await b.close(); process.exit(0);
