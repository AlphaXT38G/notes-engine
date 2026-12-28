// One view of the samurai, standing: node samurai-look.mjs <view> [look] [day|night] [--drawn] [--box=x,y,w,h] [--k=scale]  ->  o/<view>-<look>-<hour>.jpg
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url), args = process.argv.slice(2), flag = k => { const a = args.find(q => q.startsWith('--' + k)); return a && (a.split('=')[1] || true); }, [views, looks = 'ronin', hours = 'day'] = args.filter(q => !q.startsWith('--'));
const list = [], k = +(flag('k') || 1), box = flag('box') ? flag('box').split(',').map(Number) : [0, -30, 1050, 1566];
const all = []; for (const view of views.split(',')) for (const look of looks.split(',')) for (const hour of hours.split(',')) all.push([view, look, hour]);
let svg = '';
all.forEach(([view, look, hour], i) => { const V = need(`./samurai-${view}.js`), p = V.parts(look, hour); svg += `<svg x="${i * box[2] * k}" y="0" width="${box[2] * k}" height="${box[3] * k}" viewBox="${box.join(' ')}"><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="${hour === 'night' ? '#39427e' : '#f3dfb0'}"/>${(p.defs || '') + (V.RIG.order || V.RIG)[flag('drawn') ? 'drawn' : 'sheathed'].map(q => p[q] || '').join('')}</svg>`; });
await shoot([{ svg, w: all.length * box[2] * k, h: box[3] * k, bg: '#fff', out: `${flag('out') || [views, looks, hours].join('-').replace(/,/g, '+')}.jpg` }]);
process.exit(0);
