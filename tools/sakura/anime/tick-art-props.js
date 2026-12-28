// Tick in pixel art: what he holds. In the weapon's frame: the hand at 0,0, x+ to the end of the thing, y- the side that strikes. Held out before
// him, y+ is up: the light comes from there and from the end (UP). What is also seen lying on the ground, the bomb and the alarm clock, is lit as a picture.
const { bitmap, K, disc, ring, line, shape } = require('./tick-art-kit.js'), { arc, blade, wheel, cap, star, mul, tr, ro, TAU } = K;
const { RIG } = require('./tick-front34.js'), rect = n => RIG.pieces[n].rect, P = {}, I = [1, 0, 0, 0, 1, 0], UP = [.42, .9], PIC = [-.62, -.78];
// the ramps, from the shade to the light, and a ball or a cylinder cut in them
const BRASS = 'uvwx', WOOD = 'puvw', IRON = 'kzZd', RED = 'qrst', CREAM = 'fghi', INKY = 'kabcd';
const cut = (ramp, v, at) => ramp[at.filter(a => v > a).length];
const ball = (x0, y0, r, l, ramp, at = [-.2, .3, .72]) => (x, y) => { const a = (x - x0) / r, b = (y - y0) / r, z = Math.sqrt(Math.max(0, 1 - a * a - b * b)); return cut(ramp, a * l[0] * .8 + b * l[1] * .8 + z * .6, at); };
const torus = (x0, y0, r, R, l, ramp, at = [-.5, .15, .7]) => (x, y) => { const q = Math.hypot(x - x0, y - y0) || 1; return cut(ramp, ((x - x0) * l[0] + (y - y0) * l[1]) / q * (q - (r + R) / 2) / ((R - r) / 2) + .15, at); };
const across = (ramp, at = [-.55, -.05, .5]) => t => cut(ramp, t, at);
const box = (x0, y0, x1, y1) => (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
const prop = (n, f) => { const name = 'prop' + n[0].toUpperCase() + n.slice(1), p = bitmap(rect(name)); f(p); P[name] = p; };
const rod = (p, a, b, r, s, ramp, at) => p.limb(I, [[a, r], [b, s]], across(ramp, at));
// the crook of an umbrella
const HOOK = 'M-40 0 L-96 0 C-150 0 -160 70 -112 74 C-94 75 -84 64 -84 50';
const crook = p => p.area(line(HOOK, 25), (x, y) => y > 56 ? 'v' : x < -128 ? 'w' : y > 14 && x > -124 ? 'u' : y < -5 ? 'u' : 'v').on(line('M-60 5 L-96 5 C-140 6 -148 58 -112 68', 7), 'x');

prop('hammer', p => { rod(p, -152, 404, 14, 16, WOOD, [-.5, .1, .62]); p.area(disc(-150, 0, 20), ball(-150, 0, 20, UP, BRASS));
  // the head is a cylinder standing across the handle: its light runs along it
  const steel = (x, y) => { const t = (x - 476) / 74; return t > .74 ? 'Z' : t > .36 ? 'd' : t > -.1 ? 'Z' : t > -.72 ? 'z' : 'b'; };
  p.area(box(402, -66, 550, 66), steel).area([[404, -66], [548, -66], [558, -122], [394, -122]], (x, y) => { const c = steel(x, y); return c === 'd' ? 'Z' : c === 'Z' ? 'z' : c === 'z' ? 'a' : 'a'; });
  p.area(box(388, -186, 564, -126), (x, y) => y < -170 ? (x > 470 ? 'e' : 'd') : steel(x, y)).area('M404 66 L548 66 C546 110 528 156 476 156 C424 156 406 110 404 66Z', (x, y) => { const c = ball(476, 74, 82, UP, 'azZd')(x, y); return c; });
  for (const y of [-68, 66]) p.area(box(400, y - 8, 552, y + 8), x => { const t = (x - 476) / 74; return t > .3 ? 'x' : t > -.2 ? 'w' : 'v'; });
  p.area(box(550, -24, 580, 24), (x, y) => y > 4 ? 'w' : 'v');
  p.area(disc(476, 0, 42), torus(476, 0, 28, 42, UP, BRASS)).area(disc(476, 0, 29), (x, y) => y < -12 ? 'h' : 'i').edge();
  // a clock on it: one minute to
  p.map(47, -1, ['k', 'k', 'k']).map(48, 0, ['kk']); });
prop('umbrella', p => { rod(p, -54, 152, 9, 9, BRASS); crook(p);
  p.limb(I, [[108, 14], [124, 34], [144, 38], [172, 33], [330, 26], [460, 17], [548, 9]], (t, u, v) => { // the folds, wound round it
    const w = t + .5 * Math.sin((u - 100) / 62); return u < 132 ? (t > 0 ? 's' : 'r') : w > .62 ? 't' : w > .02 ? 's' : w > -.55 ? 'r' : 'q'; });
  p.area([[206, -46], [222, -46], [234, 0], [226, 46], [208, 46], [216, 0]], (x, y) => y > 4 ? 'x' : y > -16 ? 'w' : 'v').limb(I, [[544, 8], [640, 5]], t => t > -.1 ? 'x' : 'v').edge(); });
prop('open', p => { rod(p, -54, 390, 9, 9, BRASS); crook(p);
  const cloth = shape('M306 -308 C420 -304 528 -170 534 0 C528 170 420 304 306 308 Q352 262 352 200 Q392 140 372 70 Q398 0 372 -70 Q392 -140 352 -200 Q352 -262 306 -308Z'), S = [[-308, 306], [-200, 352], [-70, 372], [70, 372], [200, 352], [308, 306]];
  // five panels between their ribs, each turned a little more to the light, a white braid at the edge
  const ribs = [['M352 -200 C440 -168 510 -90 534 0'], ['M372 -70 C440 -56 500 -30 534 0'], ['M372 70 C440 56 500 30 534 0'], ['M352 200 C440 168 510 90 534 0']].map(([d]) => K.flat(d)[0]);
  const which = (x, y) => ribs.filter(R => { let j = 0; while (j < R.length - 2 && R[j + 1][0] < x) j++; const k = (x - R[j][0]) / (R[j + 1][0] - R[j][0] || 1); return y > R[j][1] + (R[j + 1][1] - R[j][1]) * k; }).length;
  p.area(cloth, (x, y) => { const n = which(x, y); return ['q', 'r', 'r', 's', 's'][n]; });
  p.on(cloth, (x, y) => { const n = which(x, y), m = which(x, y - 16); if (n > m && n) return n > 2 ? 't' : 's'; const o = which(x, y + 13); return o > n && n < 5 ? (n > 2 ? 'r' : 'q') : p.get(Math.floor(x / 10), Math.floor(y / 10)); });
  const inner = 'M306 -308 Q352 -262 352 -200 Q392 -140 372 -70 Q398 0 372 70 Q392 140 352 200 Q352 262 306 308';
  p.on(line(inner, 40), (x, y) => cloth(x, y) || 1 ? (y > 40 ? 'i' : y > -130 ? 'h' : 'g') : '.');
  p.limb(I, [[530, 9], [590, 5]], t => t > -.1 ? 'x' : 'v'); for (const [y, x] of S) p.area(disc(x, y, 12), (u, v) => v > y - 2 ? 'x' : 'v'); p.edge(); });
prop('alarm', p => { const c = [260, 0]; rod(p, 82, 140, 13, 13, BRASS);
  for (const s of [-1, 1]) p.area(cap([118, s * 88], [180, s * 52], 13, 14), (x, y) => y < s * 88 - s * (x - 118) * .58 ? 'w' : 'v');
  p.area(box(396, -7, 450, 7), (x, y) => y < 0 ? 'w' : 'v').area(cap([452, -24], [452, 24], 14, 14), (x, y) => y < -4 ? 'x' : 'w');
  for (const s of [-1, 1]) { const M = mul(tr(c[0], 0), ro(s * 36 * Math.PI / 180)), m = K.on(M, [150, 0]); p.area('M136 -68 L136 68 C196 64 216 30 216 0 C216 -30 196 -64 136 -68Z', ball(m[0], m[1], 78, PIC, BRASS, [-.25, .2, .66]), M).area(cap([214, 0], [228, 0], 10, 10), 'w', M); }
  p.edge().area(disc(...c, 130), torus(...c, 100, 130, PIC, RED, [-.6, .1, .72])).area(disc(...c, 101), 'q').area(disc(...c, 92), (x, y) => (x - c[0]) * .62 + (y - c[1]) * .78 > 52 ? 'h' : 'i');
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12, u = Math.cos(a), v = Math.sin(a); p.area(line([[c[0] + u * (i % 3 ? 80 : 68), v * (i % 3 ? 80 : 68)], [c[0] + u * 84, v * 84]], i % 3 ? 9 : 15), i % 3 ? 'g' : 'k'); }
  // ten past ten, whichever way it stands
  p.area(line([[c[0], 0], [c[0] + 34, -46]], 15), 'k').area(line([[c[0], 0], [c[0] + 46, 48]], 12), 'k').area(disc(...c, 13), 's'); p.edge(); });
prop('pan', p => { const c = [330, 0]; rod(p, -120, 180, 15, 13, WOOD, [-.5, .1, .62]); p.area(disc(-98, 0, 8), 'k').area(box(156, -20, 206, 20), (x, y) => y > 4 ? 'Z' : 'z');
  p.area(disc(...c, 140), torus(...c, 112, 140, UP, 'kzZd', [-.55, .1, .6])).area(disc(...c, 111), (x, y) => (x - c[0]) * UP[0] + (y - c[1]) * UP[1] < -58 ? 'k' : 'a');
  // the white, then the yolk
  p.area('M258 -30 C254 -68 300 -88 330 -70 C358 -88 404 -74 404 -36 C430 -14 416 38 386 44 C372 80 318 80 306 56 C268 64 238 26 258 -4 C254 -12 256 -22 258 -30Z', (x, y) => (x - 334) * UP[0] + (y + 4) * UP[1] < -66 ? 'g' : (x - 334) * UP[0] + (y + 4) * UP[1] < -46 ? 'h' : 'i');
  p.area(disc(335, -5, 40), 'h').area(disc(335, -5, 35), ball(335, -5, 35, UP, 'vwx', [.1, .66])).map(34, 1, ['ii']); p.edge(); });
prop('fan', p => { const n = 9, A = 74, q = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
  for (let i = 0; i < n; i++) { const a0 = (-A + 2 * A * i / n) * Math.PI / 180, a1 = (-A + 2 * A * (i + 1) / n) * Math.PI / 180, m = (a0 + a1) / 2;
    p.area(line([q(-10, m), q(186, m)], 13), i > 5 ? 'w' : i > 2 ? 'v' : 'u'); }
  // each fold has two faces; a gilt edge
  p.area((x, y) => { const r = Math.hypot(x, y), a = Math.atan2(y, x) * 180 / Math.PI; return Math.abs(a) < A && r > 178 && r < 360; }, (x, y) => { const r = Math.hypot(x, y), a = (Math.atan2(y, x) * 180 / Math.PI + A) / (2 * A) * n, k = Math.floor(a), f = a - k, lit = f > .5; if (r > 338) return lit ? 'x' : 'v'; if (r < 194) return lit ? 'w' : 'u'; return Math.hypot(x - 268, y + 92) < 52 ? (lit ? 'x' : 'w') : r < 226 ? 'a' : lit ? 'c' : 'b'; });
  p.area(disc(0, 0, 13), 'w').area(disc(-66, 0, 15), (x, y) => y > -4 ? 's' : 'r').area(line([[-54, 0], [0, 0]], 10), 'r').edge(); });
prop('weight', p => { rod(p, -170, 198, 15, 15, 'kzZe', [-.5, -.05, .5]);
  for (const [x, s] of [[-300, 1], [320, -1]]) { p.area(disc(x, 0, 130), ball(x, 0, 130, UP, 'kazZ', [-.42, .05, .7])).area(box(Math.min(x + s * 116, x + s * 146), -36, Math.max(x + s * 116, x + s * 146), 36), (u, y) => y > 14 ? 'x' : y > -14 ? 'w' : 'v');
    // a window of light on the iron, the moon under it
    p.on(arc(x, 0, 104, 42, 78).concat(arc(x, 0, 74, 78, 42)), 'e').on(ring(x, 0, 110, 121), (u, v) => { const a = Math.atan2(v, u - x); return a < -.9 && a > -2.6 ? 'c' : '.'; }); } p.edge(); });
prop('cane', p => { rod(p, -62, 606, 14, 13, 'jym', [-.34, .34]); p.on(box(124, 4, 220, 16), 'o');
  p.area(disc(-90, 0, 30), ball(-90, 0, 30, UP, BRASS)).area(box(-66, -17, -50, 17), (x, y) => y > 2 ? 'x' : 'v').area(box(94, -15, 120, 15), (x, y) => y > 2 ? 'x' : 'v').area(box(604, -13, 646, 13), (x, y) => y > 0 ? 'x' : 'v').edge(); });
prop('bell', p => { rod(p, -82, 92, 14, 15, WOOD, [-.5, .1, .62]); p.area(disc(-92, 0, 21), ball(-92, 0, 21, UP, BRASS)).area(disc(362, 0, 28), ball(362, 0, 28, UP, 'kuvw')).edge();
  const W = [[86, 30], [104, 44], [150, 66], [210, 82], [262, 94], [296, 116], [318, 142], [342, 140]];
  p.limb(I, W, (t, u) => u > 318 ? (t > -.3 ? 'w' : 'v') : u > 296 && u < 308 ? 'u' : t > .78 ? 'v' : t > .3 && u > 118 ? (t < .62 ? 'x' : 'w') : t > -.28 ? 'w' : t > -.76 ? 'v' : 'u');
  p.limb(I, [[88, 34], [140, 62]], t => t > .2 ? 'x' : t > -.4 ? 'w' : 'v').on(box(142, -80, 152, 80), 'u').edge(); });
prop('bomb', p => { const c = [210, 0]; p.area(disc(...c, 120), ball(...c, 120, PIC, 'kabc', [-.34, .5, .85])).on(ring(...c, 101, 111), (x, y) => { const a = Math.atan2(y, x - 210); return a > .25 && a < 1.5 ? 'c' : '.'; });
  p.on(cap([166, -66], [146, -40], 13, 11), 'e').on(disc(196, -80, 8), 'd').area(box(320, -36, 360, 36), (x, y) => y < -12 ? 'x' : y < 12 ? 'w' : 'v').area(line('M362 0 C398 0 400 -34 430 -44', 15), (x, y) => y < -18 ? 'i' : 'g').edge();
  p.area(star(462, -56, 20, 52, 8, .2, [1, .74]), (x, y) => { const d = Math.hypot(x - 462, y + 56); return d < 14 ? 'i' : d < 25 ? 'x' : d < 38 ? 'w' : 's'; }); });
prop('key', p => { rod(p, -122, 300, 14, 14, BRASS); p.area(box(-134, -26, -90, 26), (x, y) => y > 6 ? 'x' : y > -12 ? 'w' : 'v').area(box(-140, -10, -120, 10), '_').area(box(246, -26, 274, 26), (x, y) => y > 6 ? 'x' : y > -12 ? 'w' : 'v');
  p.area('M284 -118 C284 -60 306 -44 306 0 C306 44 284 60 284 118 L452 118 C452 60 430 44 430 0 C430 -44 452 -60 452 -118Z', (x, y) => { const t = (x - 368) / 70; return t > .5 ? 'x' : t > -.2 ? 'w' : 'v'; });
  for (const s of [-1, 1]) p.area(disc(370, s * 120, 90), torus(370, s * 120, 48, 90, UP, BRASS)).area(disc(370, s * 120, 45), '_');
  p.area(disc(370, 0, 25), torus(370, 0, 10, 25, UP, 'uvwx')).area(disc(370, 0, 11), 's').edge(); });
module.exports = { P, ball, torus, cut, box, PIC, UP };
