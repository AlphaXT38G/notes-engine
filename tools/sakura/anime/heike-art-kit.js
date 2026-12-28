// The pens of Heike's own art: raden and maki-e, a box of black lacquer inlaid with mother of pearl. Everything that was painted is crushed
// shell, laid shard by shard, each with its own colour, that goes from blue to green to rose as one looks along it; what was black stays
// black, deep, dusted with gold; the lines are drawn in gold, thin, between two edges of lacquer. Waves of gold run on the cloth.
// Same names as heike-kit.js (its pens() makes them, from the colours and the `piece` given here), so the same shapes.
// A tone of pearl is a pattern of shards (light, middle, dark): it stands in the table of colours in the place of a colour.
//   defs(): the patterns, once for the sheet.
const S = require('./heike-kit.js');
const { F, path, clamp, mix, rnd, flat, outline, ink, rim, stroke, noise } = { ...require('./kage-kit.js'), ...S };
const { I } = require('./kage-kit.js'),
  PI = Math.PI,
  BLACK = '#07060f',
  GOLD = '#d9ab54';

// ---------- the shells: which colours are in each, from the most to the least frequent
const PEARL = {
  crab: ['#e4557c', '#c94a98', '#f27c7c', '#8a5ce6', '#ff9c84', '#4a9cec', '#dc6cb8', '#48ccd8'], // rose abalone
  claw: ['#d8446c', '#b83e88', '#ea6c6c', '#7a4cd4', '#f58a70', '#3f8ce0', '#cc58a4', '#3cbccc'], // the same, redder
  silk: ['#a88cff', '#8a92ff', '#d08cf4', '#74b0ff', '#c4a4ff', '#f49ad4', '#7ce0e4'], // violet
  sea: ['#38cdb8', '#3fb0e4', '#62e2b4', '#4a92f0', '#8af0cc', '#5cc8f4', '#b6a2ff'], // green abalone
  moon: ['#e9e6ff', '#d6f4f2', '#ffe4ee', '#dbe8ff', '#fff4e2', '#e2fbe6', '#f4dcff'] // white nacre
};
const TONE = { l: 0.24, m: -0.14, d: -0.62 }; // towards white, towards the black
const SIDE = 264, // the side of a tile
  N = 7; // shards along it
const tile = (id, colours, tone, seed) => {
  const r = rnd(seed),
    wave = noise(seed + 3),
    a = SIDE / N;
  // the corners of the shards, moved at random; the last ones are the first, so that the tiles join
  const C = [...Array(N)].map(() => [...Array(N)].map(() => [(r() - 0.5) * a * 0.8, (r() - 0.5) * a * 0.8]));
  const at = (i, j) => {
    const c = C[(i + N) % N][(j + N) % N];
    return [i * a + c[0], j * a + c[1]];
  };
  const colour = () => {
    const c = colours[Math.min(colours.length - 1, Math.floor(r() * r() * 1.5 * colours.length))];
    const k = clamp(TONE[tone] + (r() - 0.5) * 0.22, -0.85, 0.7);
    return k > 0 ? S.blend(c, '#ffffff', k) : S.blend(c, '#0c0a1c', -k);
  };
  let s = '';
  const put = L => {
    const c = colour(),
      x = L.reduce((t, p) => t + p[0], 0) / L.length,
      y = L.reduce((t, p) => t + p[1], 0) / L.length,
      T = L.map(p => [mix(p[0], x, 0.045), mix(p[1], y, 0.045)]);
    // a shard that crosses the side of the tile is laid on the other side too
    for (const dx of [0, SIDE])
      for (const dy of [0, SIDE]) {
        if ((dx && x < SIDE - a * 1.6) || (dy && y < SIDE - a * 1.6)) continue;
        const M = T.map(p => [p[0] - dx, p[1] - dy]);
        s += F(path(M), c);
        // its grain, where there is light: one half a little lighter
        if (tone === 'l') s += F(path([M[0], M[1], M[2]]), '#ffffff', 0.16);
      }
  };
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
      if (wave(i * 1.7 + j * 0.9) < 0.42) {
        put([q[0], q[1], q[2]]);
        put([q[2], q[3], q[0]]);
      } else put(q);
    }
  return (
    `<pattern id="${id}" width="${SIDE}" height="${SIDE}" patternUnits="userSpaceOnUse" patternTransform="rotate(${17 + seed})">` +
    `<rect width="${SIDE}" height="${SIDE}" fill="${{ l: '#75689a', m: '#33284f', d: '#0d0a1c' }[tone]}"/>${s}</pattern>`
  );
};
const url = (n, t) => `url(#hk_${n}_${t})`,
  isUrl = c => /^url/.test(c);
const pearl = (n, more) => ({
  c: url(n, 'm'),
  cj: url(n, 'l'),
  co: url(n, 'd'),
  cn: '#0d0a1d',
  cl: '#ffffff',
  fr: '#ffd98e',
  t: BLACK,
  rf: url(n, 'd'),
  pearl: n,
  ...more
});
const hard = (c, cj, co, cn, cl, more) => ({ c, cj, co, cn, cl, fr: '#f4c86c', t: BLACK, rf: co, ...more });
const MAT = {
  SH: pearl('crab'),
  PN: pearl('claw'),
  PF: pearl('claw', { c: url('claw', 'd'), cj: url('claw', 'm') }),
  UN: pearl('moon'),
  IV: pearl('moon', { co: '#a59cc4' }),
  LQ: hard('#15121f', '#36335a', '#0c0a15', '#06050c', '#d5dbff', { dust: 0.5 }),
  LF: hard('#110e1a', '#292648', '#0a0812', '#050409', '#aab2e6', { dust: 0.4 }),
  VE: pearl('silk'),
  SE: pearl('sea'),
  BO: pearl('moon', { co: '#9a93bd', cn: '#3b3558' }),
  LE: pearl('sea', { c: url('sea', 'd'), cj: url('sea', 'm'), cl: '#f3d07e' }), // on his breast the waves are gold
  GO: hard('#cf9c42', '#f8dc8c', '#84592a', '#3d2716', '#fff8d6'),
  GW: hard('#a87c38', '#dcb566', '#694720', '#2f1e13', '#fbe6ae'),
  VG: hard('#2f8f88', '#7fe0cc', '#1c5560', '#0f2c3a', '#e2fff6'),
  RU: hard('#3f3c58', '#8f8bb0', '#24223a', '#12101f', '#ece8ff', { dust: 0.35 }), // old silver, burnt
  IR: hard('#4a4a70', '#a5a8d2', '#2a2946', '#141326', '#f2f3ff'),
  TR: hard('#15132a', '#272450', '#0d0b1c', '#070611', '#8f97d8', { waves: 1 }),
  BA: hard('#7d1a2c', '#b8353e', '#4a1024', '#25091a', '#ff9f86', { dust: 0.8 }), // vermilion lacquer, the only red
  BD: hard('#54122a', '#8a2534', '#330c20', '#1b0715', '#d87866', { dust: 0.6 }),
  CO: pearl('crab', { co: '#8c3f78' }),
  WE: pearl('sea'),
  WA: pearl('sea', { cl: '#ffe7a8' }),
  FO: pearl('moon', { co: '#a9a2d0' }),
  GL: S.MAT.GL
};
// two tones mixed: with shell, one of them
const blend = (a, b, k) => (isUrl(a) || isUrl(b) ? (k > 0.28 ? b : a) : S.blend(a, b, k));

let nb = 0;
const list = a => (Array.isArray(a) ? a : a ? [a] : []);
const piece = (L, M, o = {}) => {
  const O = L.P ? L : outline(L),
    d = path(O.P),
    id = 'hka' + ++nb,
    shape = s => (typeof s === 'string' ? s : flat(s)),
    all = (k, c, op) =>
      list(o[k])
        .map(s => F(shape(s), c, op))
        .join('');
  const X = O.P.map(p => p[0]),
    Y = O.P.map(p => p[1]),
    size = Math.min(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)),
    folds = list(o.folds),
    w = o.w === undefined ? 5.4 : o.w;
  // the gold line: two on what is large, a hair on what is small; an open edge has none
  const closed = !O.open || !O.open.some(Boolean),
    line_ = (k, c, op = 1) =>
      closed
        ? `<path d="${d}" fill="none" stroke="${c}" stroke-width="${k}" stroke-linejoin="round" opacity="${op}"/>`
        : F(ink(O, k), c, op);
  return (
    `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` +
    F(d, M.c) +
    (o.under || '') +
    all('lit', M.cj) +
    all('shade', M.co) +
    folds.map(f => F(I.langue(f[0], f[1], f[2]), (f[2] || {}).tone === 'lit' ? M.cj : M.co)).join('') +
    all('deep', M.cn, M.pearl ? 0.72 : 1) +
    // gold dust, denser where the light is; waves on the cloth
    (M.dust && size > 44 ? F(d, 'url(#hk_dust)', M.dust) : '') +
    (M.waves && size > 60 ? F(d, 'url(#hk_waves)', 0.62) : '') +
    (o.over || '') +
    list(o.lines)
      .map(([l, q, c]) => F(stroke(l, (q || 4) * 0.7, { a: 0.3, b: 0.1 }), c || GOLD))
      .join('') +
    all('bright', '#ffffff', M.pearl ? 0.75 : 0.5) +
    // the polish: one light that slides over everything
    (size > 40 ? F(d, 'url(#hk_gloss)') : '') +
    (o.warm === 0 ? '' : F(rim(O, (o.warm || 4.4) * 0.8, 0.9, 0.3, 0.5), M.fr, 0.85)) +
    (o.moon === 0 ? '' : F(rim(O, (o.moon || 7) * 0.8), M.pearl ? '#ffffff' : '#c6d4ff', 0.9)) +
    (o.top || '') +
    '</g>' +
    (w ? F(ink(O, w * 1.05, o.min), BLACK) + (size > 22 ? line_(size > 90 ? 2.1 : 1.4, GOLD, 0.95) : '') : '')
  );
};

// ---------- the patterns
const dust = () => {
  const r = rnd(77);
  let a = '',
    b = '';
  for (let i = 0; i < 96; i++) {
    const x = r() * 150,
      y = r() * 150,
      q = 0.5 + r() * r() * 1.7,
      s = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${q.toFixed(2)}"/>`;
    if (i % 5) a += s;
    else b += s;
  }
  return (
    `<pattern id="hk_dust" width="150" height="150" patternUnits="userSpaceOnUse">` +
    `<g fill="#c08a3c">${a}</g><g fill="#ffe49c">${b}</g></pattern>`
  );
};
const waves = () => {
  const arc = (x, y) =>
    [24, 17, 10]
      .map(
        (q, i) =>
          `<path d="M${x - q} ${y}A${q} ${q * 0.8} 0 0 1 ${x + q} ${y}" fill="${i ? 'none' : '#15132a'}" stroke="#c99a48" ` +
          `stroke-width="${[2, 1.3, 1][i]}"/>`
      )
      .join('');
  const row = (y, dx) => [-1, 0, 1, 2].map(i => arc(i * 48 + dx, y)).join('');
  return (
    `<pattern id="hk_waves" width="48" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">` +
    `${row(16, 0)}${row(32, 24)}${row(48, 0)}</pattern>`
  );
};
const DEFS =
  Object.entries(PEARL)
    .map(([n, C], i) => ['l', 'm', 'd'].map((t, j) => tile(`hk_${n}_${t}`, C, t, 5 + i * 7 + j)).join(''))
    .join('') +
  dust() +
  waves() +
  '<linearGradient id="hk_gloss" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/>' +
  '<stop offset=".3" stop-color="#fff" stop-opacity=".02"/><stop offset=".6" stop-color="#06040f" stop-opacity=".08"/>' +
  '<stop offset="1" stop-color="#06040f" stop-opacity=".5"/></linearGradient>';

module.exports = { ...S, ...S.pens(MAT, piece, { shell: 1 }), blend, defs: () => DEFS, art: 1 };
