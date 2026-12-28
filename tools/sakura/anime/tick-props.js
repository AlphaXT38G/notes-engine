// What Tick holds, throws and shows: the same ink and slits as him (tick-kit.js).
//   props(add): the things in his hand, drawn in the weapon's frame: the hand is at 0,0, x+ goes to the end of the thing, y- is the
//     side that strikes. The fist closes on the handle: nothing is inked there (from x -54 to 82).
//   extra(): { name: { w, h, x, y, svg } }: small pictures, x and y from their centre.
const K = require('./tick-kit.js'), { lcd, disc, arc, cap, blade, wheel, star, turn, tr, mul, ro, sc, TAU, GAP } = K;
const FIST = [-54, 82], shut = L => Object.assign([...L], { closed: true });
const rod = (p, a, b, r, s = r) => { const at = x => r + (s - r) * (x - a) / (b - a), [f, t] = FIST; if (a < f) p.ink([[a, -at(a)], [f, -at(f)], [f, at(f)], [a, at(a)]]); if (b > t) { const c = Math.max(a, t); p.ink([[c, -at(c)], [b, -at(b)], [b, at(b)], [c, at(c)]]); } return p; };
// a light on a ball: an empty crescent
const shine = (p, x, y, r, a = 200, b = 262) => { const O = arc(x, y, r * .76, a, b), I = arc(x + r * .1, y + r * .1, r * .7, b, a); return p.wipe([...O, ...I]); };
const hook = p => p.draw('M-54 0 L-96 0 C-150 0 -160 70 -112 74 C-94 75 -84 64 -84 50', 17);
const PROPS = {
  // a forge hammer: a flat face in front, a rounded one behind
  hammer: p => { rod(p, -150, 396, 13, 16).ink(cap([-150, 0], [-140, 0], 19, 19));
    p.ink('M404 -62 L548 -62 L548 62 L404 62Z').ink('M404 -69 L548 -69 L556 -118 L396 -118Z').ink('M390 -125 L562 -125 C566 -140 566 -168 562 -184 L390 -184 C386 -168 386 -140 390 -125Z').ink('M404 69 L548 69 C546 112 528 158 476 158 C424 158 406 112 404 69Z');
    p.ink('M555 -20 L580 -26 L580 26 L555 20Z').wipe(disc(476, 0, 26)).ink('M462 -8 L490 -8 L490 8 L462 8Z').slit('M424 96 C428 118 440 134 458 142', 6); },
  // closed: the folds go round it, held by a strap
  umbrella: p => { hook(p); rod(p, -54, 150, 7); p.ink('M112 -30 C122 -40 134 -46 144 -40 L170 -34 C300 -34 420 -20 548 -6 L548 6 C420 20 300 34 170 34 L144 40 C134 46 122 40 112 30 C126 22 128 10 118 0 C128 -10 126 -22 112 -30Z').ink('M556 -6 L640 -3 L640 3 L556 6Z');
    p.slit('M150 14 C260 10 400 4 520 0', 5).slit('M156 -18 C280 -24 380 -18 470 -8', 5).slit('M214 -44 C226 -10 226 12 210 44', 6).slit('M236 -44 C248 -10 248 12 232 44', 6); },
  // open: six panels stretched on their ribs
  open: p => { hook(p); rod(p, -54, 340, 7); const A = [530, 0], R = [-308, -214, -76, 76, 214, 308], E = [[306, -308], [352, -200], [372, -70], [372, 70], [352, 200], [306, 308]];
    p.ink('M306 -308 C420 -304 528 -170 532 0 C528 170 420 304 306 308 Q352 262 352 200 Q392 140 372 70 Q398 0 372 -70 Q392 -140 352 -200 Q352 -262 306 -308Z').ink('M539 -9 L590 -4 L590 4 L539 9Z');
    p.slit('M352 -200 C440 -168 510 -90 534 0', GAP).slit('M372 -70 C440 -56 500 -30 534 0', GAP).slit('M372 70 C440 56 500 30 534 0', GAP).slit('M352 200 C440 168 510 90 534 0', GAP);
    for (const [x, y] of E) p.inlay(disc(x, y, 7.5), 5); },
  // an alarm clock, its feet in the hand, ten past ten
  alarm: p => { rod(p, 82, 122, 12); const c = [262, 0]; p.ink(cap([120, -84], [168, -58], 11, 13)).ink(cap([120, 84], [168, 58], 11, 13)); p.slit(shut(disc(...c, 132)), 2 * GAP).ink(disc(...c, 132)).wipe(disc(...c, 104));
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12, u = Math.cos(a), v = Math.sin(a), r = i % 3 ? 84 : 74; p.draw([[c[0] + u * r, c[1] + v * r], [c[0] + u * 93, c[1] + v * 93]], i % 3 ? 7 : 11); }
    p.ink(blade([[c[0] - 12, 10], [c[0] + 30, -44]], [8, 9, 3])).ink(blade([[c[0] - 10, -14], [c[0] + 50, 54]], [6, 7, 2])).ink(disc(...c, 13)).wipe(disc(...c, 4.5));
    for (const s of [-1, 1]) { const M = mul(tr(c[0], 0), ro(s * 36 * Math.PI / 180)); p.ink('M142 -66 L142 66 C196 62 214 30 214 0 C214 -30 196 -62 142 -66Z', M).ink(cap([218, 0], [226, 0], 9, 9), M).slit('M158 40 C178 36 190 22 194 4', 6, M); }
    p.ink('M398 -5 L446 -6 L446 6 L398 5Z').ink(cap([452, -24], [452, 24], 13, 13)); },
  // a frying pan, an egg in it
  pan: p => { rod(p, -120, 178, 14, 11).wipe(disc(-98, 0, 6)).ink('M158 -20 L200 -30 L200 30 L158 20Z').slit('M163 -40 L163 40', GAP); const c = [330, 0]; p.slit(shut(disc(...c, 142)), 2).ink(disc(...c, 142)).slit(shut(disc(...c, 118)), GAP);
    p.wipe('M262 -30 C258 -66 300 -84 330 -66 C356 -84 400 -70 400 -36 C424 -14 412 34 382 40 C370 76 320 76 308 52 C272 60 244 26 262 -4 C258 -12 260 -22 262 -30Z').ink(disc(334, -6, 30)).slit(arc(334, -6, 18, 180, 262), 6); },
  // a fan: the ribs, the leaf, an empty moon across it
  fan: p => { const n = 9, A = 74; for (let i = 0; i < n; i++) { const a0 = (-A + 2 * A * i / n) * Math.PI / 180, a1 = (-A + 2 * A * (i + 1) / n) * Math.PI / 180, m = (a0 + a1) / 2, q = (r, a) => [Math.cos(a) * r, Math.sin(a) * r], e = r => 3 / r;
      p.ink([q(84, m - .035), q(172, m - .042), q(172, m + .042), q(84, m + .035)]); p.ink([q(180, a0 + e(180)), q(352, a0 + e(352)), q(366, m), q(352, a1 - e(352)), q(180, a1 - e(180)), q(186, m)]); }
    p.wipe(disc(268, -92, 50)).ink(disc(-66, 0, 12)); },
  // a strong man's dumb-bell
  weight: p => { rod(p, -170, 198, 15); for (const [x, s] of [[-296, 1], [324, -1]]) { p.ink([[x + s * 122, -34], [x + s * 140, -34], [x + s * 140, 34], [x + s * 122, 34]]).slit(shut(disc(x, 0, 136)), 2 * GAP).ink(disc(x, 0, 136)); shine(p, x, 0, 136, 110, 200); } },
  cane: p => { rod(p, -54, 600, 10, 7).ink(disc(-92, 0, 27)).ink([[-60, -15], [-51, -15], [-51, 15], [-60, 15]]).slit(arc(-92, 0, 16, 90, 190), 5).ink([[606, -8], [646, -6], [646, 6], [606, 8]]).ink([[100, -14], [114, -14], [114, 14], [100, 14]]).slit('M97 -20 L97 20', 5).slit('M117 -20 L117 20', 5); },
  // a hand bell, its clapper out
  bell: p => { rod(p, -80, 90, 12, 14).ink(disc(-92, 0, 19)); p.ink('M88 -34 C150 -84 190 -76 250 -92 C280 -100 300 -116 318 -138 C326 -146 338 -144 340 -134 C346 -60 346 60 340 134 C338 144 326 146 318 138 C300 116 280 100 250 92 C190 76 150 84 88 34 C82 20 82 -20 88 -34Z');
    p.slit('M296 -150 C308 -60 308 60 296 150', GAP).slit('M144 -90 C154 -40 154 40 144 90', GAP).slit('M172 38 C200 44 230 48 262 60', 7).ink(disc(366, 0, 27)); },
  // round, its fuse lit
  bomb: p => { p.ink(disc(212, 0, 126)); shine(p, 212, 0, 126, 110, 205); p.ink([[326, -34], [362, -34], [362, 34], [326, 34]]).slit('M334 -50 L340 0 L334 50', GAP).draw('M366 0 C398 0 400 -34 428 -40', 9);
    p.slit(shut(star(462, -56, 17, 46, 8, .2, [1, .7])), 9).ink(star(462, -56, 17, 46, 8, .2, [1, .7])).wipe(disc(462, -56, 8)); },
  // the key of his back, the size of an axe
  key: p => { rod(p, -120, 296, 13); p.ink([[-134, -24], [-90, -24], [-90, 24], [-134, 24]]).wipe([[-122, -9], [-134, -9], [-134, 9], [-122, 9]]).ink([[250, -24], [270, -24], [270, 24], [250, 24]]).slit('M245 -30 L245 30', 5).slit('M275 -30 L275 30', 5);
    p.ink(disc(368, -118, 88)).ink(disc(368, 118, 88)).ink('M280 -118 C282 -60 306 -44 306 0 C306 44 282 60 280 118 L456 118 C454 60 430 44 430 0 C430 -44 454 -60 456 -118Z').wipe(disc(368, -122, 48)).wipe(disc(368, 122, 48)).wipe(disc(368, 0, 13)).slit(arc(368, -122, 68, 190, 280), 6).slit(arc(368, 122, 68, 80, 170), 6); },
};
const props = add => { for (const n in PROPS) { const p = lcd('prop' + n[0].toUpperCase() + n.slice(1)); PROPS[n](p); add('BLADE', p); } };
const TIPS = { hammer: [476, -184], umbrella: [640, 0], open: [532, 0], alarm: [452, 0], pan: [472, 0], fan: [366, 0], weight: [460, 0], cane: [646, 0], bell: [340, -120], bomb: [338, 0], key: [456, -118] };
const SWAP = Object.fromEntries(Object.keys(PROPS).map(n => [n, 'prop' + n[0].toUpperCase() + n.slice(1)]));

// ---------- the small pictures
const SEG = { a: [[-38, -84], [38, -84]], b: [[45, -77], [45, -7]], c: [[45, 7], [45, 77]], d: [[-38, 84], [38, 84]], e: [[-45, 7], [-45, 77]], f: [[-45, -77], [-45, -7]], g: [[-38, 0], [38, 0]] }, DIGITS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
// one bar of a digit: its two ends cut to a point
const bar = (p, [[x, y], [u, v]], r = 12) => { const l = Math.hypot(u - x, v - y), M = mul(tr(x, y), ro(Math.atan2(v - y, u - x))); return p.ink([[0, 0], [r, -r], [l - r, -r], [l, 0], [l - r, r], [r, r]], M); };
const hands = (p, h, m, R) => { const H = turn(h), M = turn(m); p.ink(`M-9 26 L-7 ${-R * .34} L0 ${-R * .52} L7 ${-R * .34} L9 26Z`, H).ink(disc(0, -R * .3, 21), H).wipe(disc(0, -R * .3, 11), H).ink(`M-7 34 L-5 ${-R * .56} L0 ${-R * .8} L5 ${-R * .56} L7 34Z`, M).ink(disc(0, -R * .52, 18), M).wipe(disc(0, -R * .52, 9.5), M); };
const dial = p => { p.ink(disc(0, 0, 248)).wipe(disc(0, 0, 214)).slit(shut(disc(0, 0, 230)), 5); for (let i = 0; i < 60; i++) { const a = i * TAU / 60, u = Math.cos(a), v = Math.sin(a); if (i % 5) { if (i % 5 !== 0) p.ink(disc(u * 194, v * 194, 4)); } else p.draw([[u * (i % 15 ? 170 : 156), v * (i % 15 ? 170 : 156)], [u * 192, v * 192]], i % 15 ? 12 : 20); } return p; };
const SMALL = {
  egg: p => { p.ink('M-62 -18 C-66 -52 -22 -66 -2 -48 C22 -68 64 -50 58 -18 C80 4 66 42 36 42 C24 64 -20 64 -30 44 C-62 48 -78 10 -62 -18Z').wipe(disc(0, -2, 31)).ink(disc(0, -2, 24)).slit(arc(0, -2, 14, 185, 265), 5.5); },
  fish: p => { p.ink('M-88 4 C-66 -34 -16 -48 26 -22 C40 -13 50 -4 56 0 C50 6 40 15 26 24 C-16 48 -66 38 -88 4Z').ink('M58 -8 L100 -40 C94 -14 94 14 100 40 L58 8Z').ink('M-26 -44 C-8 -66 22 -62 34 -52 C24 -44 20 -36 18 -31 C4 -41 -10 -44 -26 -44Z').slit('M-26 -42 C-8 -41 6 -37 20 -28', 5).wipe(disc(-54, -7, 8)).slit('M-34 -26 C-24 -8 -24 14 -34 30', GAP).slit('M-10 -10 C-4 -3 -4 7 -10 14', 5).slit('M12 -8 C18 -2 18 6 12 12', 5).slit('M-86 8 C-78 12 -72 13 -64 11', 5); },
  bacon: p => { const W = d => `M-84 ${d} C-60 ${d - 34} -44 ${d - 30} -28 ${d} C-12 ${d + 30} 4 ${d + 30} 22 ${d} C38 ${d - 30} 58 ${d - 30} 84 ${d + 4}`; p.draw(W(0), 44).slit(W(-3), 7); },
  star: p => p.ink(star(0, 0, 25, 60, 5)).wipe(star(0, 0, 7, 17, 5)),
  boom: p => { p.ink(star(0, 0, 118, 196, 11, -1.35, [1, .82, .94, .78])).wipe(star(0, 0, 74, 128, 11, -1.35, [1, .82, .94, .78])).ink(star(0, 0, 32, 66, 7, -1.1, [1, .8]));
    for (let i = 0; i < 11; i++) { const a = -1.35 + TAU * (i + .5) / 11, r = i % 2 ? 176 : 164, l = i % 3 ? 46 : 74; p.ink([[Math.cos(a - .05) * r, Math.sin(a - .05) * r], [Math.cos(a) * (r + l), Math.sin(a) * (r + l)], [Math.cos(a + .05) * r, Math.sin(a + .05) * r]]); } },
  note: p => p.ink(disc(-14, 46, 27, 20, -.35)).ink('M2 40 L2 -66 L14 -66 L14 40Z').ink('M20 -66 C30 -40 62 -34 52 8 C46 -14 36 -22 20 -26Z').slit('M17 -80 L17 20', 5),
  clock: p => hands(dial(p), -55, 60, 200),
  clockFace: p => dial(p), clockHour: p => { p.ink('M-9 26 L-7 -68 L0 -104 L7 -68 L9 26Z').ink(disc(0, -60, 21)).wipe(disc(0, -60, 11)).ink(disc(0, 0, 17)); }, clockMinute: p => { p.ink('M-7 34 L-5 -112 L0 -160 L5 -112 L7 34Z').ink(disc(0, -104, 18)).wipe(disc(0, -104, 9.5)).ink(disc(0, 0, 13)).wipe(disc(0, 0, 5)); },
  rain: p => { for (const [x, y, l] of [[-78, -96, 46], [-20, -112, 60], [44, -84, 44], [92, -110, 52], [-100, 2, 54], [-46, 12, 40], [10, -6, 58], [66, 14, 46], [-72, 84, 42], [-14, 92, 52], [40, 86, 40], [-124, 78, 36]]) p.ink(blade([[x, y], [x - l * .36, y + l]], [1.5, 4, 6.5, 6])); },
  impact: p => { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + .13, r = i % 2 ? 44 : 36, R = [122, 78, 104, 70][i % 4], u = Math.cos(a), v = Math.sin(a); p.ink(blade([[u * r, v * r], [u * (r + R) * .6, v * (r + R) * .6], [u * (r + R), v * (r + R)]], [3, 10, 1])); } p.ink(star(0, 0, 10, 26, 6)); },
};
DIGITS.forEach((d, i) => { SMALL['digit' + i] = p => { for (const k of d) bar(p, SEG[k]); }; });
const extra = hour => Object.fromEntries(Object.entries(SMALL).map(([n, f]) => { const p = lcd(n); f(p); const [x, y, w, h] = n.startsWith('digit') ? [-64, -103, 128, 206] : p.rect(); return [n, { w, h, x, y, svg: `<defs>${hour === 'lcd' ? K.LCD : K.ETCH}</defs><g transform="translate(${-x} ${-y})">${p.svg(hour)}</g>` }]; }));
module.exports = { props, SWAP, TIPS, extra };
