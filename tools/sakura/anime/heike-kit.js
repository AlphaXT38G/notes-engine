// What the drawings of Heike share: the matters of a drowned armour by night, and the pens that draw them:
//   boards(at, rows): plates of lacquer laced with silk, row under row, some cords broken; knob(outline): a bump of a crab's shell, in
//   relief; limb of a crab: claw(middle line), red going to ivory; barnacles, coral, weed: what the sea has put on him; crack.
// They stand on utsubo-kit.js and silverine-kit.js (pieces in flat tones, ink of changing width, the two lights, polished metal, cloth).
// The parts (heike-head.js, -claw.js, -body.js, -arms.js, -back.js, -things.js) take their pens as an argument: heike-art-kit.js makes
// pens with the same names (pens() below, with its own colours and its own `piece`), so both drawings have the same outlines.
// A middle line is a list of [x, y, half width]; an outline a list of [x, y, flag] (1 corner, 2 open, 3 both).
const S = require('./silverine-kit.js'),
  { rope } = require('./goriki-kit.js');
const { INK, WARM, F, clamp, mix, sm, rnd, far, path, flat, line, ribbon, stroke, along } = S,
  PI = Math.PI;

const m = (c, cj, co, cn, cl, fr = WARM, t = INK) => ({ c, cj, co, cn, cl, fr, t, rf: co });
const MAT = {
  SH: m('#9c3633', '#d0644a', '#642038', '#3a1433', '#ffcfa6'), // the crab's shell: rust red
  PN: m('#8d2833', '#c94d3e', '#591a37', '#371132', '#ffc3a4'), // his great pincer: darker
  PF: m('#6e2436', '#a34045', '#471836', '#2c0f2e', '#eab0a8'), // the same behind him: his thin legs
  UN: m('#b98a80', '#e6bfa4', '#825366', '#4d2c50', '#fff0dd'), // its belly, that nobody should see
  WA: m('#1f5a70', '#3f938f', '#173f5c', '#122c4a', '#c9fff0'), // the tide
  FO: m('#e6f7f0', '#ffffff', '#8fc4c4', '#5a90a0', '#ffffff'), // its foam
  IV: m('#dccab4', '#fdf2dc', '#a88b94', '#6b5276', '#ffffff'), // the ivory of its ends
  LQ: m('#2b2756', '#565493', '#1b173d', '#110d2b', '#d3dcff'), // black lacquer
  LF: m('#231f49', '#403d78', '#171338', '#0e0a26', '#a7b1e6'), // the same on the far side
  VE: m('#b9503f', '#e58763', '#7d3046', '#4d1d3e', '#ffd9b4'), // faded vermilion silk
  SE: m('#3d8a82', '#7fc4aa', '#275c6b', '#1a3a55', '#dcfff0'), // sea green silk
  BO: m('#cdbdb4', '#f8ecd9', '#96819a', '#5f4f7a', '#ffffff'), // bone: silk that has lost its colour, barnacles
  LE: m('#2d5a67', '#4d8d8b', '#20405a', '#182a49', '#bff0e6'), // the printed leather of his breast
  GO: m('#c8903f', '#f8d47e', '#81523f', '#4a2a3e', '#fff6d2', '#ffb45c'), // gold leaf
  GW: m('#9a6a44', '#d9a864', '#613c40', '#3b213a', '#ffe6b0', '#ffb45c'), // gold worn to the wood
  VG: m('#4a9788', '#97dcbf', '#2d6470', '#1e4156', '#e6fff4'), // verdigris
  RU: m('#6d4351', '#ab6c5a', '#452b49', '#2a1b3b', '#f3c6a8'), // iron eaten by rust
  IR: m('#4e5382', '#97a2d4', '#2e3059', '#1b1b3d', '#f0f4ff'), // iron
  TR: m('#28395f', '#43608a', '#1b2647', '#121833', '#b8d2ff'), // the cloth of his breeches and sleeves
  BA: m('#97303f', '#cf6153', '#611f3f', '#3c1435', '#ffcbb4'), // the banner: the red of the lost clan
  BD: m('#6c2540', '#97404c', '#471938', '#2c102f', '#e5a6a0'), // its back
  CO: m('#d98478', '#ffc6a6', '#984b61', '#5d2b4b', '#fff0e0'), // coral
  WE: m('#2d6a5a', '#62a87d', '#1e4850', '#152e42', '#d4ffd8'), // weed
  GL: { c: '#6fe6cf', cj: '#c9fff0', co: '#2f9aa6', cn: '#1c4f74', cl: '#ffffff', t: '#122a4a', fr: '#c9fff0' } // the fire of the sea
};
const shift = (L, x, y) => L.map(p => [p[0] + x, p[1] + y, ...p.slice(2)]);
const middle = L => [L.reduce((s, p) => s + p[0], 0) / L.length, L.reduce((s, p) => s + p[1], 0) / L.length];
// an outline drawn smaller about its middle, then moved
const shrink = (L, k, x = 0, y = 0) => {
  const [cx, cy] = middle(L);
  return L.map(p => [cx + (p[0] - cx) * k + x, cy + (p[1] - cy) * k + y, ...p.slice(2)]);
};
const oval = (x, y, a, b = a, t = 0, n = 10) =>
  [...Array(n)].map((_, i) => {
    const q = (i / n) * 2 * PI,
      u = Math.cos(q) * a,
      v = Math.sin(q) * b;
    return [x + u * Math.cos(t) - v * Math.sin(t), y + u * Math.sin(t) + v * Math.cos(t)];
  });

// a drawing made k times larger, its point `from` brought to `to`: only the points of its paths move
const place = (svg, k, from, to = from) =>
  svg.replace(/ d="([^"]*)"/g, (_, d) => {
    let i = 0;
    return ` d="${d.replace(/-?[\d.]+/g, v => {
      const c = i++ % 2;
      return +(to[c] + (v - from[c]) * k).toFixed(1);
    })}"`;
  });

// ---------- the pens. own: what another art does in its own way (heike-art-kit.js; shell: its silk is shell, that shines by itself)
const pens = (MAT, piece, own = {}) => {
  const base = S.pens({ ...MAT, WN: MAT.BA, TB: MAT.SE.co }, piece, own.metal || {}),
    vine = require('./utsubo-kit.js').pens({ ...MAT, DRY: MAT.RU.c, PL: MAT.BA, AM: MAT.GL }, piece).vine;
  // ---------- a bump of the shell: its shadow under it, its body, its light. z: how high it stands
  const knob = (L, M, z = 1, o = {}) =>
    own.knob
      ? own.knob(L, M, z, o)
      : F(flat(shift(L, 5 * z, 7 * z)), M.cn, o.op || 0.92) +
        F(flat(L), M.c) +
        F(flat(shrink(L, 0.78, -3.4 * z, -4.4 * z)), M.cj) +
        (o.dull ? '' : F(flat(shrink(L, 0.34, -7 * z, -8.5 * z)), M.cl, 0.85));
  // small grains in the crest of a shell: [x, y, r]
  const grains = (L, M) =>
    F(L.map(([x, y, r]) => flat(oval(x + r * 0.35, y + r * 0.45, r * 1.12, r, 0, 6))).join(''), M.cn, 0.85) +
    F(L.map(([x, y, r]) => flat(oval(x, y, r, r * 0.9, 0, 6))).join(''), M.cj) +
    F(L.map(([x, y, r]) => flat(oval(x - r * 0.3, y - r * 0.32, r * 0.42, r * 0.36, 0, 5))).join(''), M.cl);

  // ---------- plates of lacquer laced with silk. at(u, v): u down (0 to 1), v across (0 to 1). rows: the silk of each row, from the top;
  // cords: how many across; side: where the light falls (0 its left, 1 its right); broken: [[row, from, to]...]: cords that gave way
  const boards = (at, rows, o = {}) => {
    const n = rows.length,
      N = o.cords || 12,
      a = 1 / n,
      r = rnd(o.seed || 3),
      lip = o.lip || 0.27,
      LQ = o.lacquer || MAT.LQ,
      steps = o.steps || 10;
    const quad = (u0, u1, v0, v1) => {
      const P = [],
        Q = [],
        k = Math.max(2, Math.round(steps * (v1 - v0)));
      for (let i = 0; i <= k; i++) {
        const v = mix(v0, v1, i / k);
        P.push(at(u0, v));
        Q.push(at(u1, v));
      }
      return path([...P, ...Q.reverse()]);
    };
    const across = (u, w, v0 = -0.02, v1 = 1.02) => ribbon([...Array(steps + 1)].map((_, i) => [...at(u, mix(v0, v1, i / steps)), w]));
    let h = '';
    rows.forEach((M, i) => {
      const u0 = i * a,
        u1 = u0 + a * (1 - lip),
        u2 = u0 + a,
        gone = (o.broken || []).filter(b => b[0] === i);
      const lost = v => gone.some(b => v > b[1] && v < b[2]);
      // the silk
      h += F(quad(u0, u1, -0.05, 1.05), M.c) + F(quad(u0, u1, -0.05, 0.36), M.cj) + F(quad(u0, u1, 0.72, 1.05), M.co);
      for (const [, v0, v1] of gone) h += F(quad(u0, u1, v0, v1), LQ.co) + F(quad(u0 + a * 0.3, u0 + a * 0.42, v0, v1), LQ.cj);
      let cords = '',
        shine = '',
        loose = '';
      for (let j = 0; j <= N; j++) {
        const v = j / N;
        if (!lost(v)) cords += ribbon([0, 0.5, 1].map(t => [...at(mix(u0, u1, t), v), 1.25]));
        const c = v + 0.42 / N;
        if (!lost(c) && c < 0.7) shine += ribbon([0.12, 0.5, 0.86].map((t, q) => [...at(mix(u0, u1, t), c), [0.5, 1.5, 0.5][q]]));
        else if (lost(c) && r() < 0.6)
          loose += ribbon(
            [0, 0.4, 0.8, 1.3 + r()].map((t, q) => [...at(mix(u0, u1, t), c + (q * q * (r() - 0.5)) / N / 2), [2.2, 2, 1.7, 0.6][q]])
          );
      }
      h += F(cords, M.cn, 0.8) + (own.shell ? '' : F(shine, M.cl, 0.5));
      // its shadow under the row above
      if (i || o.root) h += F(quad(u0, u0 + a * 0.16, -0.05, 1.05), M.cn, 0.75);
      // the heads of the plates, black, a light on each, a thread of gold above
      h += F(quad(u1, u2, -0.05, 1.05), LQ.co) + F(quad(u1, u2, -0.05, 0.4), LQ.c);
      let heads = '';
      for (let j = 0; j < N; j++) {
        const v = (j + 0.5) / N;
        heads += path([
          at(u1 + a * 0.05, v - 0.3 / N),
          at(u1 + a * 0.05, v + 0.12 / N),
          at(u2 - a * 0.08, v + 0.12 / N),
          at(u2 - a * 0.08, v - 0.3 / N)
        ]);
      }
      h += F(heads, LQ.cj, 0.9) + F(across(u1, 2), o.gold === 0 ? M.cn : MAT.GO.c) + F(loose, M.c) + F(across(u2, 1.8), MAT.LQ.t);
    });
    return h;
  };
  // a panel of such rows, its rim of gilded metal at the top. E: its corners: at() must give its edges too
  const panel = (at, rows, o = {}) => {
    const n = o.steps || 10,
      side = (v, k = 12) => [...Array(k + 1)].map((_, i) => at(i / k, v)),
      end = (u, k = n) => [...Array(k + 1)].map((_, i) => at(u, i / k));
    const P = [...end(0), ...side(1).slice(1), ...end(1).reverse().slice(1), ...side(0).reverse().slice(1, -1)];
    return piece({ P, open: P.map((_, i) => !!o.open && i < n) }, rows[0], {
      as: 'boards',
      under: '',
      over: boards(at, rows, o) + (o.over || ''),
      moon: 6,
      warm: 5,
      w: 5.4,
      ...(o.piece || {})
    });
  };

  // ---------- a limb of a crab along a middle line: red, its end in ivory. tip: from where (0 to 1), thorns: [[t, side, length]...]
  const claw = (P, M, o = {}) => {
    const A = P.strip ? P : along(P),
      I = MAT.IV,
      t0 = o.tip === undefined ? 0.7 : o.tip;
    const z = k => t0 + 0.05 * Math.sin(k * 7 + 1) + 0.03 * Math.sin(k * 17),
      front = d => [...Array(15)].map((_, i) => A.at(clamp(z(-1.1 + (i / 14) * 2.2) + d), -1.1 + (i / 14) * 2.2)),
      end = [...Array(5)].map((_, i) => A.at(1, 1.1 - (2.2 * i) / 4));
    const cap = (d, c, op) => (t0 < 1 ? F(path([...front(d), ...A.side(Math.min(0.99, t0 + d), 1, 1.12), ...end]), c, op) : '');
    const thorns = (o.thorns || [])
      .map(([t, k, l]) => {
        const a = A.at(t - 0.035, k * 0.9),
          b = A.at(t + 0.035, k * 0.9),
          q = A.at(t, k * 0.9),
          c = A.at(t, 0),
          d = far(c, q) || 1,
          e = A.at(t + 0.05, k * 0.9);
        const tip = [q[0] + ((q[0] - c[0]) / d) * l + (e[0] - q[0]) * 0.9, q[1] + ((q[1] - c[1]) / d) * l + (e[1] - q[1]) * 0.9];
        return piece(
          [
            [...a, 2],
            [...b, 1],
            [...tip, 1]
          ],
          M,
          { w: 3.4, moon: 2, warm: 2, as: 'thorn' }
        );
      })
      .join('');
    const s = S.facing(A)(0.5) > 0 ? 1 : -1;
    const wet = F(
      A.strip(
        0.06,
        Math.min(0.94, t0 + 0.2),
        t => s * (-0.56 - 0.1 * Math.sin(PI * t)),
        t => s * (-0.56 + 0.12 * Math.sin(PI * t))
      ),
      M.cl,
      0.75
    );
    return (
      thorns +
      vine(P.strip ? o.line : P, M, {
        grain: 0,
        lit: 0.95,
        shade: 0.95,
        fine: 1,
        w: 4.8,
        moon: 4,
        warm: 4,
        ...o,
        over:
          cap(-0.09, M.cj, 0.55) +
          cap(0, I.c) +
          (t0 < 1
            ? F(A.strip(t0 + 0.06, 1, s * -1.1, s * -0.1), I.cj) + F(A.strip(t0 + 0.05, 1, s * 0.45, s * 1.2), I.co) + cap(0.22, I.cn, 0.35)
            : '') +
          wet +
          (o.over || '')
      })
    );
  };

  // ---------- what the sea has put on him
  // barnacles: [x, y, r]: small volcanoes of lime, ribbed, their mouth dark
  const barnacles = L =>
    L.map(([x, y, r], j) => {
      const R = rnd(j * 31 + Math.round(x)),
        n = 7,
        turn = R() * 6,
        e = [...Array(n * 2)].map((_, i) => {
          const a = turn + (i / n) * PI,
            q = r * (i % 2 ? 0.86 : 1.06) * (0.92 + R() * 0.16);
          return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.88];
        }),
        c = [x - r * 0.1, y - r * 0.16];
      const ribs = [...Array(n)]
        .map((_, i) => {
          const a = turn + ((i + 0.5) / n) * 2 * PI;
          return ribbon([
            [c[0] + Math.cos(a) * r * 0.4, c[1] + Math.sin(a) * r * 0.36, 0.7],
            [x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.84, 1.5]
          ]);
        })
        .join('');
      return piece(e, MAT.BO, {
        as: 'lime',
        lit: [oval(x - r * 0.34, y - r * 0.36, r * 0.86, r * 0.74)],
        shade: [
          [
            [x + r * 0.2, y + r * 0.5],
            [x + r * 0.8, y - r * 0.2],
            [x + r * 1.4, y + r * 0.4],
            [x + r * 0.6, y + r * 1.3],
            [x - r * 0.6, y + r * 1.1]
          ]
        ],
        over:
          F(ribs, MAT.BO.co) +
          F(flat(oval(c[0], c[1], r * 0.46, r * 0.38)), MAT.BO.cl) +
          F(flat(oval(c[0] + r * 0.03, c[1] + r * 0.04, r * 0.34, r * 0.27)), MAT.BO.cn) +
          F(flat(oval(c[0] + r * 0.05, c[1] + r * 0.08, r * 0.2, r * 0.14)), MAT.LQ.cn),
        moon: r > 9 ? 2.4 : 0,
        warm: r > 9 ? 2.4 : 0,
        w: r > 9 ? 3.4 : 2.6
      });
    }).join('');
  // coral: a small tree. a: the way it grows, l: how long, n: how many times it forks
  const coral = (x, y, a, l, n = 3, o = {}) => {
    const r = rnd(o.seed || Math.round(x + y)),
      B = [];
    const grow = (x, y, a, l, w, n) => {
      const b = a + (r() - 0.5) * 0.5,
        X = x + Math.cos(b) * l,
        Y = y + Math.sin(b) * l;
      B.push([
        [x, y, w],
        [mix(x, X, 0.5) + (r() - 0.5) * 6, mix(y, Y, 0.5), w * 0.86],
        [X, Y, w * (n ? 0.8 : 0.74)]
      ]);
      if (!n) return;
      const k = r() < 0.4 ? 3 : 2;
      for (let i = 0; i < k; i++) grow(X, Y, b + (i - (k - 1) / 2) * (0.9 + r() * 0.3), l * (0.66 + r() * 0.2), w * 0.78, n - 1);
    };
    grow(x, y, a, l, o.w || l * 0.18, n);
    return branches(B, o.M || MAT.CO, o.ink || 4);
  };
  const branches = (B, M, w) => {
    const R = B.map(P => line(P)),
      end = (P, k) => {
        const p = P[P.length - 1];
        return flat(oval(p[0], p[1], p[2] + k, p[2] + k, 0, 7));
      };
    return (
      F(R.map(Q => ribbon(Q.map(p => [p[0], p[1], p[2] + w / 2])) + end(Q, w / 2)).join(''), M.t) +
      F(R.map(Q => ribbon(Q) + end(Q, 0)).join(''), M.c) +
      F(R.map(Q => ribbon(Q.map(p => [p[0] - p[2] * 0.34, p[1] - p[2] * 0.3, p[2] * 0.42]))).join(''), M.cj) +
      F(R.map(Q => ribbon(Q.map(p => [p[0] + p[2] * 0.6, p[1] + p[2] * 0.3, p[2] * 0.3]))).join(''), M.co)
    );
  };
  // a blade of weed that hangs along a middle line, its edge waved
  const weed = (P, o = {}) => {
    const A = along(P),
      s = o.seed || 1;
    return piece(S.around(A, { root: 1, edge: (t, k) => 1 + 0.34 * Math.sin(t * (o.wave || 17) + k * 1.3 + s) * sm(0, 0.2, t) }), MAT.WE, {
      as: 'leaf',
      lit: [A.strip(0, 1, -1.5, -0.1)],
      shade: [A.strip(0, 1, 0.5, 1.5)],
      over: F(A.thin(0, 0.02, 0.97, 1.6), MAT.WE.cn) + F(A.thin(-0.5, 0.1, 0.8, 1.2), MAT.WE.cl, 0.6),
      moon: 3,
      warm: 3,
      w: 3.8
    });
  };
  // a crack: a broken line that forks. L: lines [x, y, half width]; lit: the fire of the sea seen through it
  const crack = (L, o = {}) => {
    const w = k => L.map(P => ribbon(P.map(p => [p[0], p[1], p[2] * k]))).join('');
    return (
      F(L.map(P => ribbon(P.map(p => [p[0] + 2.4, p[1] + 2.8, p[2] * 1.2]))).join(''), o.edge || MAT.SH.cl, 0.8) +
      F(w(1), MAT.LQ.cn) +
      (o.lit ? F(w(0.62), MAT.GL.c) + F(w(0.28), MAT.GL.cl) : '')
    );
  };
  // what glows: a shape in the colours of the sea's fire, its light around it
  const fire = (L, k = 1) => {
    const G = MAT.GL;
    return (
      F(flat(shrink(L, 1.55)), G.c, 0.12 * k) +
      F(flat(shrink(L, 1.28)), G.c, 0.2 * k) +
      F(flat(L), G.co) +
      F(flat(shrink(L, 0.8)), G.c) +
      F(flat(shrink(L, 0.5)), G.cj) +
      F(flat(shrink(L, 0.24)), G.cl)
    );
  };
  const cord = (P, r, M, o = {}) => (own.rope ? own.rope(P, r, M, o) : rope(P, r, M, o));
  // an iron link, seen flat or on its edge
  const link = (x, y, a, l, h, M = MAT.RU, flatOn = 1) => {
    const g = L => L.map(([u, v, ...z]) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a), ...z]);
    if (!flatOn)
      return base.tube(
        g([
          [-l * 0.62, 0, h * 0.3],
          [0, 0, h * 0.36],
          [l * 0.62, 0, h * 0.3]
        ]),
        M,
        { w: 3.8, moon: 3, warm: 3, streak: 0 }
      );
    const ring = k =>
      [...Array(20)].map((_, i) => {
        const q = (i / 20) * 2 * PI,
          c = Math.cos(q),
          s = Math.sin(q);
        return g([[Math.sign(c) * Math.abs(c) ** 0.7 * l * 0.5 * k[0], s * h * 0.5 * k[1]]])[0];
      });
    const out = ring([1.12, 1]),
      hole = ring([0.62, 0.36]);
    const d = path(out) + path([...hole].reverse()),
      id = 'hkl' + ++links;
    return (
      `<clipPath id="${id}"><path d="${d}" clip-rule="evenodd"/></clipPath>` +
      `<path d="${d}" fill="${M.c}" fill-rule="evenodd" stroke="${M.t}" stroke-width="4"/><g clip-path="url(#${id})">` +
      F(path(out.map(p => [p[0] - l * 0.12, p[1] - h * 0.3])), M.cj, 0.9) +
      F(path(out.map(p => [p[0] + l * 0.16, p[1] + h * 0.5])), M.co) +
      `</g><path d="${d}" fill="none" stroke="${M.t}" stroke-width="3"/>`
    );
  };
  return { ...base, vine, MAT, piece, knob, grains, boards, panel, claw, barnacles, coral, weed, crack, fire, cord, link };
};
let links = 0;
module.exports = { ...S, place, shift, shrink, middle, oval, rope, pens, ...pens(MAT, S.piece), art: 0 };
