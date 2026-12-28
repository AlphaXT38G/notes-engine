// Kage's head in lacquer (outlines of kage-head.js): her face of ivory, her eyes drawn as on a mask of the theatre, the half mask of black
// lacquer mended with gold where it once broke, her hair combed in gold lines. head(expression): calm, shout, hurt, closed; bangs(); tie().
const A = require('./kage-art-kit.js');
const { F, mix, path, flat, line, ribbon, stroke, along, sm, M, GOLD, GILT, GILT2, lac, gem, soft } = A, PI = Math.PI, INK = '#0c0510', IV = M.IV;

// an eye, from its outer corner to its inner one. top, low: how far the lids go from the line between them; look: where the iris is (0 outer, 1 inner)
const eye = (P, B, o) => {
  const x = B[0] - P[0], y = B[1] - P[1], l = Math.hypot(x, y), s = x < 0 ? -1 : 1, f = (t, h) => [P[0] + x * t + y / l * h * s, P[1] + y * t + x / l * h * s];
  const up = [[0, 0], [.18, -o.top * .8], [.45, -o.top], [.76, -o.top * .62], [1, 0]], low = [[1, 0], [.82, o.low * .7], [.5, o.low], [.2, o.low * .66], [0, 0]];
  const U = line(up.map(p => f(...p)), 6), L = line(low.map(p => f(...p)), 6), d = path([...U, ...L].map(p => [p[0], p[1]])), k = A.id(), c = f(o.look, o.rise || 0), r = o.r, w = o.w, C = (q, col, dx = 0, dy = 0, ry = 1) => `<ellipse cx="${(c[0] + dx).toFixed(1)}" cy="${(c[1] + dy).toFixed(1)}" rx="${(q).toFixed(1)}" ry="${(q * ry).toFixed(1)}" fill="${col}"/>`;
  const lash = line([[o.red > .1 ? -.34 : -.14, -o.top * .8], [-.06, -o.top * .3], [.16, -o.top * .82], [.45, -o.top * 1.02], [.76, -o.top * .64], [1.06, 1.8]].map(p => f(...p)), 6), n = lash.length - 1;
  // the red at the corner of the eye, as actors paint it; then the white, the iris of gold with a ring of dark, its light
  return soft(1.2, F(flat([[...f(.3, o.low * .5), 1], f(.06, o.low * .5), [...f(-o.red, -o.top), 1], f(-o.red * .15, -o.top * 1.1), [...f(.3, -o.top * 1.5), 1], f(.12, -o.top * .7)]), '#d5281c', .92))
    + `<clipPath id="${k}"><path d="${d}"/></clipPath><g clip-path="url(#${k})">` + F(d, '#fffdf6') + C(r * .92, INK, 0, 0, 1.1) + C(r * .76, '#a8641c', 0, 0, 1.12) + C(r * .7, '#f3b632', 0, r * .1, 1.08) + C(r * .46, '#fff0a0', 0, r * .42, .8) + C(r * .3, INK, 0, 0, 1.5) + F(ribbon(U.map(p => [p[0], p[1], o.shade || 3.6])), '#6d4a58', .7) + C(r * .24, '#ffffff', -r * .34, -r * .36) + '</g>'
    + F(ribbon(lash.map((p, i) => { const t = i / n; return [p[0], p[1], w * Math.min(1, .1 + t * 4.4) * mix(1, .5, t) * Math.min(1, .25 + (1 - t) * 5)]; })), INK) + F(stroke(low.slice(1, 4).map(p => f(...p)), w * .5, { a: .2, b: .5 }), '#5c2a2c'); };
const EX = {
  calm: { brow: [[[496, 361], [518, 347], [553, 334]], [[489, 361], [477, 349], [462, 345]]], jaw: 0, near: { red: .42, top: 11, low: 5.8, r: 9.2, w: 3.8, look: .58, rise: -1.4 }, far: { red: .04, top: 9.4, low: 4.8, r: 7.8, w: 3.1, look: .52, rise: -1.2 } },
  shout: { brow: [[[495, 364], [518, 345], [554, 326]], [[490, 364], [477, 346], [461, 338]]], jaw: 15, near: { red: .42, top: 13, low: 7.6, r: 7.6, w: 4.2, look: .6, rise: -.6 }, far: { red: .04, top: 11.4, low: 6.6, r: 6.4, w: 3.3, look: .56, rise: -.6 } },
  hurt: { brow: [[[499, 355], [518, 353], [550, 349]], [[487, 356], [477, 354], [463, 357]]], jaw: 4 },
  closed: { brow: [[[499, 360], [519, 351], [549, 344]], [[487, 360], [477, 352], [463, 351]]], jaw: 0 },
};
// combed hair: gold lines from the root to the tip, all of one gesture: [line, width]
const comb = L => L.map(([l, w = 1.8, c]) => F(stroke(l, w, { a: .2, b: .05 }), c || GOLD.c)).join('');
const head = (name = 'calm') => {
  const E = EX[name], O = [548, 359], N = [499, 372], O2 = [463, 363], N2 = [483.5, 371.5];
  // behind: the hair at the nape, the far lock
  let h = lac([[548, 300, 1], [600, 288], [617, 312], [621, 340], [614, 368], [598, 390], [580, 402, 1], [562, 408], [548, 380]], M.HA, { gilt: 5, over: comb([[[[604, 304], [607, 346], [588, 390]], 2], [[[596, 310], [594, 350], [577, 388]], 1.8], [[[612, 312], [614, 348], [600, 382]], 1.6]]) });
  h += tress([[488, 292, 4], [468, 326, 8], [457, 372, 6.4], [458, 414, 4], [466, 446, .4]], { lines: [] });
  const face = [[474, 300, 1], [465, 326], [462, 346], [466, 362], [463, 374], [465, 390], [472, 408], [481, 424], [493, 436], [506, 436], [528, 421], [552, 402], [566, 380], [574, 352], [578, 300, 1]];
  h += lac(face, IV, { fill: '#f7e9d6', ink: 3.4, under: soft(7, F(flat([[540, 330, 1], [590, 330, 1], [590, 420, 1], [530, 430, 1], [548, 384]]), '#b98a7c', .75)) + soft(4, F(flat([[450, 290, 1], [590, 290, 1], [582, 346, 1], [552, 338], [520, 344], [500, 354], [489, 358], [476, 350], [454, 354, 1]]), '#7a4a58', .8)),
    over: soft(2.4, F(flat([[486, 356, 1], [482, 374, 1], [490, 380, 1], [494, 362, 1]]), '#b77f72', .8)) + F(stroke([[489, 359], [485, 368], [482, 377]], 2, { a: .2, b: .2 }), '#6b3b34') });
  // the ear, a ring of gold in it
  h += lac([[568, 352], [580, 343], [592, 349], [593, 366], [584, 381], [573, 392], [566, 382]], IV, { ink: 3, dusk: [[[564, 360, 1], [574, 358], [578, 370], [572, 392, 1], [556, 384, 1]]], over: F(stroke([[572, 354], [583, 351], [587, 363], [577, 376]], 1.9), '#6b3b34') }) + `<circle cx="576" cy="396" r="5.8" fill="none" stroke="${INK}" stroke-width="5.6"/><circle cx="576" cy="396" r="5.8" fill="none" stroke="${GOLD.c}" stroke-width="3.2"/><path d="M571.4 397.6A5.8 5.8 0 0 1 577.6 390.4" fill="none" stroke="${GOLD.hi}" stroke-width="1.8"/>`;
  // eyes and brows
  if (E.near) h += eye(O2, N2, E.far) + eye(O, N, E.near);
  else { const calm = name === 'closed', red = (a, b, c) => soft(1.2, F(flat([[...a, 1], b, [...c, 1]]), '#d5281c', .9)); // shut: gently, or tight with pain
    h += red([528, 370], [553, 362], [558, 346]) + red([474, 371], [465, 366], [463, 354]) + F(stroke(calm ? [[555, 351], [546, 361], [531, 371], [515, 374], [501, 372]] : [[552, 356], [530, 367], [501, 370]], 5.8, { a: .1, b: .3 }) + stroke(calm ? [[458, 356], [462, 364], [470, 371], [483, 371]] : [[459, 360], [471, 368], [484, 369.5]], 4.8, { a: .15, b: .4 }), INK)
      + F(calm ? stroke([[540, 370], [546, 375]], 2) + stroke([[530, 374], [534, 380]], 2) + stroke([[542, 355], [522, 358], [506, 364]], 1.6) : stroke([[546, 369], [530, 374], [510, 376]], 2) + stroke([[499, 356], [495, 366], [499, 377]], 2) + stroke([[488, 360], [490, 367]], 1.8), '#6b3b34'); }
  h += F(stroke(E.brow[0], 6.6, { a: .5, b: .04 }) + stroke(E.brow[1], 5.6, { a: .5, b: .08 }), INK);
  // the mask: the jaw first (it opens), then what stays, from the nose to the ears
  const j = E.jaw, th = -j * .017, low = L => L.map(q => { const x = q[0] - 536, y = q[1] - 424; return [536 + x * Math.cos(th) - y * Math.sin(th), 424 + x * Math.sin(th) + y * Math.cos(th), ...q.slice(2)]; }), gold = (l, w = 2) => F(stroke(l, w, { a: .5, b: .1 }), GILT2);
  if (j) h += F(flat([[468, 402, 1], [484, 396], [508, 398, 1], [536, 420, 1], ...low([[522, 424, 1], [500, 416], [474, 420, 1]])]), '#4a0508') + F(stroke([[467, 404], low([[467, 411]])[0]], 4, { a: 1, b: 1 }), INK);
  h += lac(low([[467, 411, 1], [482, 404], [500, 405], [517, 413], [533, 425, 1], [522, 436], [508, 446], [495, 447, 1], [482, 435], [472, 422]]), M.RO, { gilt: 4.4, ink: 3, sheen: [[low([[477, 414, 1], [488, 410], [494, 412, 1], [494, 432, 1], [485, 424]]), 1, 2.4]], re: [low([[508, 440, 1], [526, 426, 1], [522, 420, 1], [504, 432, 1]])], over: gold(low([[500, 408], [503, 426], [498, 444]]), 2) });
  if (j > 8) h += F(flat([[474, 403, 1], [478, 422, 1], [485, 401, 1]]) + flat([[504, 403, 1], [509, 423, 1], [517, 411, 1]]) + flat([[488, 402, 1], [492, 412, 1], [496, 402, 1], [499, 412, 1], [503, 403, 1]]), GILT2); // fangs of gold
  h += lac([[461, 378, 1], [473, 375], [482, 367], [488, 364, 1], [493, 376], [503, 385], [522, 387], [542, 378], [562, 358, 1], [579, 345, 1], [574, 372], [564, 392, 1], [550, 410], [534, 426, 1], [518, 414], [500, 406], [482, 405], [467, 412, 1], [461, 394]], M.RO, { gilt: 5.4, ink: 3.2,
    sheen: [[[[467, 386, 1], [478, 378], [485, 372, 1], [482, 384], [474, 398, 1], [467, 398]], 1, 2.4], [[[506, 394, 1], [526, 396], [548, 384], [562, 370, 1], [550, 390], [530, 402], [512, 402, 1]], 1, 4]], re: [[[536, 420, 1], [554, 402], [570, 374, 1], [562, 376], [546, 398], [530, 412, 1]]],
    over: soft(1.2, F(stroke([[489, 368], [490, 384], [483, 398], [474, 401], [469, 397]], 2.6, { a: .2, b: .3 }), '#8d83c4', .6)) // the wing of the nose
      // where it broke, mended with gold: a crack across the cheek, its branches
      + soft(1.2, F(stroke([[554, 372], [543, 380], [547, 389], [533, 396], [536, 406], [527, 418]].map(q => [q[0] + 1.4, q[1] + 1.6]), 4, { a: .6, b: .3 }), INK)) + gold([[556, 370], [543, 380], [547, 389], [533, 396], [536, 406], [527, 418]], 3.2) + gold([[547, 389], [557, 392], [561, 388]], 2.2) + gold([[533, 396], [521, 394], [512, 399], [505, 396]], 2.4) }) + gem([567, 366], 3.4, 5.4, .6, 1);
  // the hair over the skull, drawn back to the tie
  h += lac([[469, 336, 1], [468, 308], [482, 286], [508, 271], [544, 266], [578, 272], [602, 288, 1], [614, 306, 1], [600, 330], [586, 350, 1], [578, 358], [564, 346, 1], [554, 330], [534, 318], [506, 314], [484, 322]], M.HA, { gilt: 6, sheen: [[[[474, 314], [488, 290], [516, 278], [552, 274], [586, 284], [554, 285], [520, 291], [492, 305]]]],
    over: comb([[[[482, 318], [506, 296], [544, 286], [602, 293]], 1.9], [[[520, 315], [552, 303], [580, 299], [606, 300]], 1.7], [[[540, 320], [572, 308], [608, 303]], 1.9], [[[568, 346], [590, 326], [610, 309]], 1.7]]) });
  return h; };
// a tress: a middle line [x, y, half width], as the locks of kage-kit.js. lines: [k across, from, to, width]: its gold hairs
const tress = (P, o = {}) => { const B = along(P), n = B.n, a = B.side(0, 1, -1), b = B.side(0, 1, 1), pts = [...a, ...b.reverse()], T = pts.map((_, i) => { const m = a.length - 1; return (i <= m ? i : 2 * m + 1 - i) / m; }), O = { P: pts, open: pts.map((_, i) => o.root ? i === pts.length - 1 : false), k: T.map(t => mix(1, .2, sm(.72, 1, t))), r: T.map(t => sm(0, .16, t) * mix(1, .12, sm(.4, .95, t))) };
  const h = o.h || .34, c = o.c === undefined ? -.42 : o.c;
  return lac(O, M.HA, { gilt: o.gilt || 5.4, ink: 3, sheen: [[B.strip(o.from || .06, o.to || .78, t => c - h * Math.sin(PI * Math.min(1, t * .94 + .04)), t => c + h * Math.sin(PI * Math.min(1, t * .94 + .04))), o.s || 1, o.b || 4]], dusk: o.dusk === 0 ? [] : [B.strip(0, 1, .6, 1.3)], over: (o.lines || []).map(([k, u, v, w = 1.8, q]) => F(B.thin(k, u, v, w), q || GOLD.c)).join('') + (o.over || '') }); };
// the fringe: pointed locks swept across the forehead, a long one before the ear
const bangs = () => tress([[538, 273, 2], [508, 281, 10], [483, 306, 11], [468, 339, 7], [460, 373, .4]], { lines: [[.3, .16, .9, 1.4]] })
  + tress([[546, 273, 2], [570, 296, 9], [577, 332, 10], [571, 374, 8.4], [560, 412, 5.4], [560, 448, .4]], { s: .8, lines: [[.3, .1, .86, 1.5]] })
  + tress([[541, 273, 1.5], [540, 300, 6], [530, 326, 5.6], [510, 352, .4]], { gilt: 4 })
  + tress([[544, 273, 2], [556, 295, 10], [553, 322, 11], [540, 345, 7], [521, 361, .4]], { lines: [[.34, .16, .86, 1.4]] })
  + tress([[540, 273, 2], [522, 288, 11], [505, 315, 13], [494, 344, 9.4], [490, 369, 4.4], [496, 390, .4]], { lines: [[.2, .1, .9, 1.5]] });
// what holds the tail: a turn of vermilion cord, a long pin of gold with a pearl
const tie = () => lac([[571, 325, 1], [576, 331, 1], [668, 263.5, 1], [694, 240, 1], [663, 257, 1]], M.NA, { fill: GILT, gilt: 0, ink: 3.4, lines: [[[[574, 326], [664, 258], [690, 242]], 1.8, GOLD.hi]] })
  + lac([[588, 279, 1], [600, 274], [614, 280, 1], [619, 296], [614, 316, 1], [602, 320], [591, 312, 1], [586, 296]], M.SH, { gilt: 0, ink: 3.6, sheen: [[[[591, 284, 1], [600, 280], [601, 312, 1], [593, 306, 1]], 1, 2.4]], lines: [[[[595, 277], [599, 296], [598, 316]], 2], [[[604, 275], [609, 296], [607, 318]], 2]] });
module.exports = { head, bangs, tie, tress };
