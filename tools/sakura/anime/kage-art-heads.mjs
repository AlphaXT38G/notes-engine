// Her four faces and her six hands, large: node kage-art-heads.mjs  ->  o/kage-art/heads.jpg
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
process.env.MAXMS = process.env.MAXMS || '240000';
const need = createRequire(import.meta.url), { RIG } = need('./kage-front34.js'), p = need('./kage-art.js').parts('night'), box = n => RIG.pieces[n].rect;
const face = (n, i) => `<svg x="${i * 230}" y="0" width="230" height="240" viewBox="430 245 230 240">${p[n]}${p.tie}${p.bangs}</svg>`, hand = (n, i) => { const [x, y] = box(n); return `<svg x="${i * 153}" y="244" width="150" height="156" viewBox="${x - 8} ${y - 4} 150 156">${p[n]}</svg>`; };
const svg = `<defs>${p.defs}</defs>` + ['head', 'headShout', 'headHurt', 'headClosed'].map(face).join('') + ['handS', 'handSFist', 'handSOpen', 'handN', 'handNFist', 'handNOpen'].map(hand).join('');
await shoot([{ svg, w: 920 * 2.1, h: 400 * 2.1, box: '0 0 920 400', bg: '#4a3a94', out: 'kage-art/heads.jpg' }]);
process.exit(0);
