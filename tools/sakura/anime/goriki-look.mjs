// Some pieces side by side, large: node goriki-look.mjs <out> <k> <cell w,h> <x0,y0 of each piece: name@x,y> ...
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const V = createRequire(import.meta.url)(`./goriki-front34.js`), p = V.parts(), [out, k, cell, ...L] = process.argv.slice(2), [cw, ch] = cell.split(',').map(Number), per = Math.min(L.length, Math.max(1, Math.floor(1500 / (cw * k))));
process.env.MAXMS = '55000'; const rows = Math.ceil(L.length / per);
await shoot([{ svg: L.map((q, i) => { const [n, at] = q.split('@'), [x, y] = at.split(',').map(Number); return `<svg x="${i % per * cw}" y="${Math.floor(i / per) * ch}" width="${cw}" height="${ch}" viewBox="${x} ${y} ${cw} ${ch}">${n.split('+').map(m => p[m]).join('')}</svg>`; }).join(''), w: per * cw * k, h: rows * ch * k, box: `0 0 ${per * cw} ${rows * ch}`, bg: '#39427e', out: `goriki/${out}.jpg` }]);
process.exit(0);
