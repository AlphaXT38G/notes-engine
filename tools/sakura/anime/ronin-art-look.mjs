// The rōnin's ink painting, looked at before it goes into the game: node ronin-art-look.mjs brush | sheet | faces | body [--box=x,y,w,h] [--k=scale] [--bg=colour] [--only=piece,piece] [--out=name]
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url), args = process.argv.slice(2), flag = k => { const a = args.find(q => q.startsWith('--' + k + '=')); return a && a.slice(k.length + 3); }, what = args.find(q => !q.startsWith('--')) || 'body';
process.env.MAXMS = process.env.MAXMS || '240000';
const B = need('./ronin-art-brush.js'), NIGHT = flag('bg') || '#3a2f6e';
if (what === 'brush') {
  const { brush, line, wash, leaf, blossom, INDIGO, DEEP, RED, GREY, INK } = B; let s = `<rect width="1400" height="1000" fill="${B.PAPER}"/>`;
  s += brush([[60, 80, .8], [260, 50, 1.1], [520, 90, 1], [760, 60, .9]], 64, { end: 'dry', dry: .3 });
  s += brush([[60, 190, 1], [300, 170, 1.2], [560, 210, .8], [700, 190, .5]], 34, {});
  s += brush([[60, 260, .7], [300, 250, 1.1], [600, 290, .7]], 16, {}) + brush([[60, 300], [300, 320], [640, 310]], 9, { end: 'dry', dry: .5 }) + line([[60, 350], [300, 336], [640, 352]], 5);
  s += brush([[880, 60], [900, 300], [860, 560], [880, 860]], 80, { side: -1, c: INDIGO, end: 'dry', dry: .55 });
  s += brush([[1000, 60], [1030, 300], [1010, 560], [1060, 860]], 90, { side: -1, c: INK, end: 'dry', dry: .4 });
  s += brush([[1130, 60], [1170, 300], [1190, 560], [1260, 860]], 70, { side: 1, c: DEEP, end: 'point' });
  s += wash([[80, 420], [240, 390], [380, 440], [420, 560], [300, 640], [140, 620], [60, 520]], { c: INDIGO, g: [80, 400, 400, 640, .85, .25] });
  s += wash([[460, 420], [640, 400], [760, 470], [740, 600], [600, 650], [480, 580]], { c: INK, g: [460, 400, 760, 640, .2, .7] });
  s += wash([[560, 460], [700, 440], [780, 560], [640, 590]], { c: INDIGO, op: .6 });
  s += blossom(120, 740, 40) + blossom(230, 760, 26) + blossom(320, 730, 26, { c: GREY }) + blossom(400, 770, 18);
  s += `<rect x="0" y="830" width="860" height="170" fill="${NIGHT}"/>` + leaf([[40, 850], [300, 846], [330, 920], [280, 980], [60, 970]], brush([[60, 860], [70, 910], [80, 966]], 26, {}) + wash([[200, 840], [340, 840], [340, 980], [220, 980]], { c: INDIGO }));
  s += B.rimmed(brush([[380, 870], [480, 860], [600, 900], [700, 960]], 14, {}) + brush([[380, 900], [480, 910], [560, 950], [600, 980]], 14, { c: RED }));
  await shoot([{ svg: `<defs>${B.defs}</defs>` + s, w: 1400, h: 1000, out: 'ronin-art/brush.png', bg: '#fff' }]);
}
if (what === 'sheet') { const { sheet } = need('./sheet.js'), { RIG } = need('./ronin-front34.js'), P = need('./ronin-art.js').parts(), r = {}; for (const n of (flag('only') ? flag('only').split(',') : Object.keys(RIG.pieces))) r[n] = RIG.pieces[n].rect; const w = +(flag('w') || 1500), h = +(flag('h') || 1500), s = sheet(P, r, w, h); await shoot([{ svg: s.svg, w, h, box: '0 0 ' + s.size.join(' '), out: 'ronin-art/sheet.png', bg: NIGHT }]); }
if (what === 'body') {
  const { RIG } = need('./ronin-front34.js'), P = need('./ronin-art.js').parts(), old = need('./ronin-front34.js').parts(), box = (flag('box') || '220,-10,800,1550').split(',').map(Number), k = +(flag('k') || .6), order = (flag('order') || 'drawn'), only = flag('only') && flag('only').split(','), names = only || RIG.order[order].filter(n => n !== 'blade');
  const seen = names.map(n => { const r = (RIG.pieces[n] || {}).rect; return P[n] ? `<svg x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" viewBox="${r.join(' ')}" overflow="hidden">${P[n]}</svg>` : flag('old') === '0' ? '' : `<g opacity=".5">${old[n]}</g>`; }).join('');
  await shoot([{ svg: `<defs>${P.defs}</defs><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="${NIGHT}"/>${seen}`, w: box[2] * k, h: box[3] * k, box: box.join(' '), out: `ronin-art/${flag('out') || 'body'}.png`, bg: NIGHT }]);
}
if (what === 'faces') { // the four of them, with the hair and the hat
  const { RIG } = need('./ronin-front34.js'), P = need('./ronin-art.js').parts(), box = [410, 60, 200, 240], k = 3; let s = '';
  ['head', 'headShout', 'headHurt', 'headClosed'].forEach((f, i) => { s += `<svg x="${i % 2 * 600}" y="${(i >> 1) * 720}" width="600" height="720" viewBox="${box.join(' ')}" overflow="hidden">${['pony', 'hatU', 'neck', 'chest', f, 'bangs', 'hatF'].map(n => { const r = RIG.pieces[n].rect; return `<svg x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" viewBox="${r.join(' ')}" overflow="hidden">${P[n]}</svg>`; }).join('')}</svg>`; });
  await shoot([{ svg: `<defs>${P.defs}</defs><rect width="1200" height="1440" fill="${NIGHT}"/>${s}`, w: 1200, h: 1440, out: 'ronin-art/faces.png', bg: NIGHT }]);
}
process.exit(0);
