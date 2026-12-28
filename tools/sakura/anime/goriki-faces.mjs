// The four faces side by side: node goriki-faces.mjs  ->  o/goriki/faces.jpg
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const V = createRequire(import.meta.url)('./goriki-front34.js'), p = V.parts(), s = Object.values(V.RIG.swaps.face), k = process.argv[2] || 'faces';
process.env.MAXMS = '55000';
await shoot([{ svg: s.map((n, i) => `<g transform="translate(${i % 2 * 440} ${(i >> 1) * 640})">${(p.beard || '') + p[n] + p.horns + p.crest}</g>`).join(''), w: 1320, h: 1920, box: '170 -280 880 1280', bg: '#39427e', out: `goriki/${k}.jpg` }]);
process.exit(0);
