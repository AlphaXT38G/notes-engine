// The pens of Silverine's own art: a still life in the manner of the Dutch masters, the silver of a banquet on a dark table. No line
// round anything: a form is a light, a half tone and a shadow that melt into one another, its edge lost in the brown of the ground; the
// lights are laid thick, last; and in the silver, bent by it, stands the window of the painter's room.
// Same names as silverine-kit.js (its pens() makes them, from the colours, the `piece` and the reflections given here), so the same shapes.
//   defs(): the filters, once for the sheet; oil(svg): what is done to a whole piece: the strokes of the brush, the relief of the paint.
const S = require('./silverine-kit.js');
const { F, path, clamp, mix, sm, far, flat, outline, rim, stroke, ribbon, blend } = S,
  PI = Math.PI;

const m = (c, cj, co, cn, cl, rf, fr = '#c98a4a') => ({ c, cj, co, cn, cl, rf, fr, t: cn });
const MAT = {
  SV: m('#8f9391', '#dcddd3', '#4b4a46', '#1f1a18', '#fffcf0', '#86683f'),
  SD: m('#686964', '#a3a396', '#38352f', '#191513', '#f0ecdc', '#664e33'),
  BS: m('#413a33', '#81796a', '#292320', '#140f0d', '#ece3ca', '#4a3a2c'),
  VM: m('#bb8431', '#efc968', '#714618', '#341c0e', '#fff4c4', '#96481f'),
  VD: m('#8f6326', '#c69a4a', '#543313', '#28150b', '#f6dc98', '#6f3518'),
  CL: m('#d3c8ae', '#f8f1dd', '#93836c', '#4f4136', '#fffdf4', '#b39c7c'),
  CD: m('#a19480', '#d2c6aa', '#675a4a', '#352b24', '#f4ecd6', '#7d6c56'),
  WN: { ...m('#741523', '#a03a30', '#480c18', '#23060c', '#f3ab8e', '#8c2a22'), pale: '#a3705a' },
  IR: m('#2f2925', '#655c50', '#1d1815', '#0f0b0a', '#e6dabd', '#4a382a'),
  PO: m('#b9b7a6', '#ece8d6', '#7f7d70', '#3f3a33', '#fffdf2', '#9b8766'), // porcelain
  AM: m('#f4a63e', '#ffdc92', '#bd5a1e', '#5c2612', '#fff8df', '#ffcf80', '#fff0c0'),
  TP: '#4d2f2c',
  TB: '#37463f'
};

let nb = 0;
const J = a => (Array.isArray(a) ? a : a ? [a] : []);
const n1 = v => v.toFixed(1);
const soft = (svg, r) => (svg ? `<g filter="url(#svB${r})">${svg}</g>` : '');

// ---------- the window: two panes across, three high, bent as the metal is. at(x, y): x, y from 0 to 1 in it
const panes = (at, k = 1) => {
  let d = '';
  for (const [a, b] of [
    [0, 0.44],
    [0.56, 1]
  ])
    for (const [u, v] of [
      [0, 0.28],
      [0.36, 0.64],
      [0.72, 1]
    ])
      d += path([at(a, u), at((a + b) / 2, u), at(b, u), at(b, v), at((a + b) / 2, v), at(a, v)]);
  return F(d, '#fdf8e6', 0.94 * k) + F(d, '#cfdde0', 0.25);
};
// the same between four corners, a little swollen
const pane = ([a, b, c, d]) =>
  panes((x, y) => {
    const e = 0.12 * Math.sin(PI * x),
      p = (i, z) => mix(mix(a[i], b[i], z), mix(d[i], c[i], z), y - e * (1 - y) + e * y * 0.2);
    return [p(0, x) - 0.1 * Math.sin(PI * y) * (b[0] - a[0]), p(1, x)];
  });

// ---------- what a length of metal mirrors: the room, dark, between two lights. Broad and few: `piece` melts them
const mirror = (A, M, s, o = {}) => {
  const b = (u, v, p, q) => A.strip(u, v, typeof p === 'function' ? t => s * p(t) : s * p, typeof q === 'function' ? t => s * q(t) : s * q),
    e = t => Math.pow(Math.sin(PI * clamp(t, 0.004, 0.996)), 0.4);
  return (
    F(b(0, 1, -0.9, -0.3), M.cj) +
    F(
      b(
        0.04,
        0.96,
        t => -0.62 - 0.12 * e(t),
        t => -0.62 + 0.12 * e(t)
      ),
      blend(M.cj, M.cl, 0.7)
    ) +
    F(b(0, 1, 0.16, 1.2), M.co) +
    F(
      b(
        0,
        1,
        t => 0.52 - 0.24 * e(t),
        t => 0.52 + 0.2 * e(t)
      ),
      M.cn
    ) +
    F(b(0.03, 0.97, 0.8, 0.98), M.rf)
  );
};
// the window in it, where the light falls; only on what is wide enough to hold it. o.at: [t0, t1, k0, k1], where exactly
const glint = (A, M, s, o = {}) => {
  if (o.streak === 0) return '';
  const w = far(A.at(0.4, -1), A.at(0.4, 1));
  let l = 0;
  for (let i = 0; i < 12; i++) l += far(A.at(i / 12, 0), A.at((i + 1) / 12, 0));
  if (o.at) {
    const [t0, t1, k0, k1] = o.at;
    return panes((x, y) => A.at(mix(t0, t1, y), mix(k0, k1, x)));
  }
  // a thin thing only has a thick stroke of light
  if (w < 24)
    return F(
      A.strip(
        0.08,
        0.7,
        t => s * (-0.5 - 0.17 * Math.sin(PI * t)),
        t => s * (-0.5 + 0.17 * Math.sin(PI * t))
      ),
      M.cl,
      0.9
    );
  const h = Math.min(0.34, (w * 0.62) / l),
    t = o.glint || 0.26;
  return panes((x, y) => A.at(t + h * y, s * mix(-0.78, -0.3, x)));
};

// ---------- a piece: the ground, then its tones melted together, then what is laid on it, then the thick lights
const piece = (L, M, o = {}) => {
  const O = L.P ? L : outline(L),
    d = path(O.P),
    id = 'sva' + ++nb,
    shape = s => (typeof s === 'string' ? s : flat(s)),
    all = (k, c, op) => {
      const q = J(o[k]).map(shape).join('');
      return q ? F(q, c, op) : '';
    };
  const X = O.P.map(p => p[0]),
    Y = O.P.map(p => p[1]),
    size = Math.min(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)),
    cloth = o.as === 'cloth' || o.as === 'inside',
    r = cloth ? (size < 60 ? 2 : 3) : size < 40 ? 0 : size < 110 ? 1 : 2,
    folds = J(o.folds)
      .map(f => F(S.I.langue(f[0], f[1], f[2]), M.co))
      .join('');
  const tones = F(d, M.c) + (o.under || '') + all('lit', M.cj) + all('shade', M.co) + folds + all('deep', M.cn);
  // round the form, what turns away from us goes into the brown
  const wide = n1(o.as === 'fork' ? 6 : clamp(size * 0.14, 3, 14)),
    turn = `<path d="${d}" fill="none" stroke="${M.cn}" stroke-width="${wide}" opacity=".6"/>`;
  const dark = F(d, 'url(#svCh)');
  return (
    `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` +
    F(d, M.co) +
    soft(tones, r) +
    (cloth ? soft(o.over, 1) : '') +
    soft(turn, Math.min(4, r + 1)) +
    dark +
    (cloth ? '' : o.as === 'fork' || o.as === 'corset' || o.as === 'hollow' ? soft(o.over, 0) : o.over || '') +
    J(o.lines)
      .map(([l, q, c]) => F(stroke(l, (q || 4) * 1.1, { a: 0.3, b: 0.1 }), c || M.cn, 0.8))
      .join('') +
    soft(all('bright', M.cl), 0) +
    (o.warm === 0 ? '' : soft(F(rim(O, (o.warm || 4.4) * 1.5, 0.9, 0.3, 0.45), M.fr, 0.6), 1)) +
    (o.moon === 0 ? '' : soft(F(rim(O, (o.moon || 7) * 1.05), M.cl, 0.9), 0)) +
    (o.top || '') +
    '</g>'
  );
};
// lace: thick white strokes, its holes real ones; where the wine has been, brown and without light
const lace = (d, M) => {
  const wet = M.cj === MAT.WN.pale;
  return (
    `<path d="${d}" fill-rule="evenodd" fill="${wet ? MAT.WN.co : M.co}"/>` +
    `<path d="${d}" fill-rule="evenodd" fill="${wet ? '#8c5647' : blend(M.c, M.cj, 0.6)}" transform="translate(-1.6 -1.8)"/>`
  );
};

// ---------- the filters. svB0 to svB4: how much the tones melt; svOil: the paint. Its height is its light (the whites are the thickest)
// and the furrows of the brush; the lamp of the studio is above, on the left
const LAMP = '<feDistantLight azimuth="235" elevation="44"/>',
  ROOM = 'x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"';
const OIL =
  '<feTurbulence type="fractalNoise" baseFrequency=".024" numOctaves="2" seed="4" result="w"/>' +
  '<feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G" result="p"/>' +
  '<feTurbulence type="fractalNoise" baseFrequency=".05 .09" numOctaves="2" seed="9" result="b"/>' +
  '<feColorMatrix in="p" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .3 .55 .15 0 0" result="lum"/>' +
  '<feColorMatrix in="b" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0" result="br"/>' +
  '<feComposite in="lum" in2="br" operator="arithmetic" k1=".22" k2=".4" k3=".03" k4="0" result="h"/>' +
  '<feDiffuseLighting in="h" surfaceScale="3.4" diffuseConstant="1.25" lighting-color="#fff" result="d">' +
  LAMP +
  '</feDiffuseLighting>' +
  '<feComposite in="p" in2="d" operator="arithmetic" k1="1" k2=".2" k3="0" k4="0" result="q"/>' +
  '<feSpecularLighting in="h" surfaceScale="3.4" specularConstant=".42" specularExponent="20" lighting-color="#fff0d2" result="s">' +
  LAMP +
  '</feSpecularLighting>' +
  '<feComposite in="s" in2="p" operator="in" result="s1"/>' +
  '<feComposite in="q" in2="s1" operator="arithmetic" k1="0" k2="1" k3=".5" k4="0" result="z"/>' +
  '<feComposite in="z" in2="p" operator="in"/>';
// svCh: every form goes into the dark on the side away from the window
const DEFS =
  '<linearGradient id="svCh" x1=".34" y1="0" x2="1.02" y2=".4"><stop offset="0" stop-color="#1b100b" stop-opacity="0"/>' +
  '<stop offset=".6" stop-color="#1b100b" stop-opacity=".34"/><stop offset="1" stop-color="#1b100b" stop-opacity=".78"/></linearGradient>' +
  [0.6, 1.3, 2.6, 4.6, 7.5].map((r, i) => `<filter id="svB${i}" ${ROOM}><feGaussianBlur stdDeviation="${r}"/></filter>`).join('') +
  `<filter id="svOil" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">${OIL}</filter>`;
module.exports = {
  ...S,
  ...S.pens(MAT, piece, { mirror, glint, lace }),
  pane,
  defs: () => DEFS,
  oil: svg => `<g filter="url(#svOil)">${svg}</g>`,
  art: 1
};
