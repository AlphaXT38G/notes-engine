// The rectangle of every piece of every side of Tetsu, measured on the drawing: node tetsu-rects.mjs [sides]  ->  tetsu-rects.json
import { open } from '../studies/cdp.mjs';
import { here } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
process.env.MAXMS = '58000';
const need = createRequire(import.meta.url), file = resolve(here, 'tetsu-rects.json'), all = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}, sides = (process.argv[2] || 'front34,back34,side,front,back').split(',').filter(v => existsSync(resolve(here, `tetsu-${v}.js`)));
const b = await open({ w: 400, h: 300 }), OX = 400, OY = 200, W = 1900, H = 1900;
for (const side of sides) { const p = need(`./tetsu-${side}.js`).parts('night'), r = {};
  for (const n in p) { if (n === 'defs' || !p[n]) continue; const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W / 2}" height="${H / 2}" viewBox="${-OX} ${-OY} ${W} ${H}" fill="none">${p.defs || ''}${p[n]}</svg>`;
    const q = await b.ev(`const i=new Image();i.src='data:image/svg+xml;base64,'+${JSON.stringify(Buffer.from(svg).toString('base64'))};await i.decode();const c=document.createElement('canvas');c.width=${W / 2};c.height=${H / 2};const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>6){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return [x0,y0,x1,y1]`);
    const x = q[0] * 2 - OX - 4, y = q[1] * 2 - OY - 4, w = Math.ceil((q[2] * 2 + 2 - OX + 4 - x) / 4) * 4, h = Math.ceil((q[3] * 2 + 2 - OY + 4 - y) / 4) * 4; r[n] = [x, y, w, h]; }
  all[side] = r; console.log(side, Object.keys(r).length, 'pieces'); }
writeFileSync(file, JSON.stringify(all, null, 1).replace(/\[\s+(-?\d+),\s+(-?\d+),\s+(-?\d+),\s+(-?\d+)\s+\]/g, '[$1, $2, $3, $4]') + '\n');
await b.close(); process.exit(0);
