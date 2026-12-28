// Tetsu's pictures: node tetsu-shot.mjs out.jpg [--box=x,y,w,h] [--k=.6] [--only=a,b] [--not=a] [--face=shout] [--handS=open] [--handN=..] [--footL=toe] [--order=main] [--black] [--side=front34]
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
process.env.MAXMS = '50000';
const need = createRequire(import.meta.url), args = process.argv.slice(2), flag = (k, d) => { const a = args.find(q => q.startsWith('--' + k + '=')); return a ? a.split('=')[1] : d; }, has = k => args.includes('--' + k);
const outs = args[0].split(','), boxes = flag('box', '60,90,1010,1440').split('/').map(b => b.split(',').map(Number)), ks = flag('k', '.7').split('/').map(Number);
const { RIG, parts } = need(`./tetsu-${flag('side', 'front34')}.js`), p = parts('night'), only = flag('only') && flag('only').split(','), not = (flag('not') || '').split(',');
const all = new Set(Object.values(RIG.swaps).flatMap(s => Object.values(s))), on = new Set(Object.entries(RIG.swaps).map(([k, s]) => s[flag(k, Object.keys(s)[0])]));
const list = RIG.order[flag('order', 'main')].filter(n => p[n] && (only ? only.includes(n) : (!all.has(n) || on.has(n)) && !not.includes(n)));
const svg = (p.defs ? `<defs>${p.defs}</defs>` : '') + (has('black') ? '<filter id="bk"><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><g filter="url(#bk)">' : '<g>') + list.map(n => p[n]).join('') + '</g>';
await shoot(boxes.map((b, i) => ({ svg, w: b[2] * (ks[i] || ks[0]), h: b[3] * (ks[i] || ks[0]), box: b.join(' '), out: 'tetsu/' + outs[i], bg: has('black') ? '#b9b4d8' : flag('bg', '#39407c') })));
process.exit(0);
