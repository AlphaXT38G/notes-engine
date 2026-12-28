// What the drawings of Silverine share: the matters of a drowned banquet by night, and the pens that draw them. She is goldsmith's work:
//   metal(outline), tube(middle line): polished silver, with what it mirrors (a light, a dark, a cold bounce) told along its length;
//   shell, acanthus, relief, beads: what a chaser puts on it; drape: heavy damask in pleats, wine at its hem; lace: with real holes.
// The parts (silverine-head.js, -body.js, -arms.js, -cloth.js, -things.js) take their pens as an argument: silverine-art-kit.js makes pens
// with the same names (pens() below, with its own colours and its own `piece`), so both drawings have the same outlines.
// A middle line is a list of [x, y, half width]; an outline, as in kage-kit.js, a list of [x, y, flag] (1 corner, 2 open, 3 both).
const U = require('./utsubo-kit.js'),
  { box, put } = require('./hyoga-kit.js');
const { INK, WARM, F, blend, clamp, mix, sm, far, path, flat, line, ribbon, outline, along, around, facing, noise } = U,
  PI = Math.PI;

const m = (c, cj, co, cn, cl, rf, fr = WARM, t = INK) => ({ c, cj, co, cn, cl, rf, fr, t });
const MAT = {
  SV: m('#94a1cb', '#e0e8ff', '#57619a', '#292d62', '#ffffff', '#8f86c4'), // silver
  SD: m('#6d79aa', '#aab7e2', '#434a80', '#212450', '#e8eeff', '#6a639f'), // the same on the far side
  BS: m('#474c7c', '#7b86b9', '#2e305e', '#1b1a40', '#dde5ff', '#5a5490'), // blackened silver, in the hollows and at the joints
  VM: m('#d9a04e', '#ffdc92', '#9c5b40', '#592b3e', '#fff6da', '#e0875a', '#ffe0a4'), // vermeil: gilded silver
  VD: m('#a8763f', '#dcae68', '#74423a', '#432138', '#ffe9b8', '#a9604a', '#ffd08a'),
  CL: m('#dcd1d2', '#fdf6e9', '#a798b8', '#6b5f92', '#ffffff', '#c3b5c8'), // damask, ivory
  CD: m('#a99cba', '#d5c9d4', '#776a9b', '#463d72', '#eee6f0', '#8d80a8'), // the same in her shade
  WN: m('#7a1f3d', '#ab3d5c', '#541331', '#340b27', '#ffc7cf', '#8d2f55', '#ff9a6a'), // wine
  IR: m('#34365f', '#707aae', '#222246', '#141230', '#e4eaff', '#4b4578'), // black iron
  AM: m('#ffb95c', '#ffe0a0', '#e07b38', '#8c3b36', '#fff8e0', '#ffcf80', '#fff0c0', '#4a1c36'), // her light
  TP: '#6d3b70', // old tarnish: plum, then petrol blue
  TB: '#2c6d86'
};

// ---------- an outline cut in slices across a direction: at(t, k), as along() gives for a middle line
const slices = (P, a) => {
  const c = Math.cos(a),
    s = Math.sin(a),
    n = 28,
    Q = P.map(p => [p[0] * c + p[1] * s, p[1] * c - p[0] * s]),
    u0 = Math.min(...Q.map(q => q[0])),
    u1 = Math.max(...Q.map(q => q[0]));
  let lo = [],
    hi = [];
  for (let i = 0; i <= n; i++) {
    const u = mix(u0, u1, clamp(i / n, 0.012, 0.988));
    let a0 = 1e9,
      a1 = -1e9;
    for (let j = 0; j < Q.length; j++) {
      const p = Q[j],
        q = Q[(j + 1) % Q.length];
      if (p[0] > u === q[0] > u) continue;
      const v = p[1] + ((q[1] - p[1]) * (u - p[0])) / (q[0] - p[0]);
      a0 = Math.min(a0, v);
      a1 = Math.max(a1, v);
    }
    lo.push(a0);
    hi.push(a1);
  }
  const soft = L => L.map((v, i) => (L[Math.max(0, i - 1)] + 2 * v + L[Math.min(n, i + 1)]) / 4);
  lo = soft(soft(lo));
  hi = soft(soft(hi));
  const at = (t, k) => {
    const x = clamp(t) * n,
      i = Math.min(n - 1, Math.floor(x)),
      l = mix(lo[i], lo[i + 1], x - i),
      h = mix(hi[i], hi[i + 1], x - i),
      u = mix(u0, u1, clamp(t)),
      v = (l + h) / 2 + ((h - l) / 2) * k;
    return [u * c - v * s, u * s + v * c];
  };
  const e = (f, t) => (typeof f === 'function' ? f(t) : f),
    side = (u, v, k) => [...Array(17)].map((_, i) => at(mix(u, v, i / 16), e(k, i / 16)));
  return { at, side, strip: (u, v, a, b) => path([...side(u, v, a), ...side(u, v, b).reverse()]) };
};
// the direction of the long axis of an outline
const axis = P => {
  let x = 0,
    y = 0,
    a = 0,
    b = 0,
    c = 0;
  for (const p of P) {
    x += p[0] / P.length;
    y += p[1] / P.length;
  }
  for (const p of P) {
    a += (p[0] - x) ** 2;
    b += (p[0] - x) * (p[1] - y);
    c += (p[1] - y) ** 2;
  }
  return Math.atan2(2 * b, a - c) / 2;
};
const circle = (x, y, r, c, op = 1) =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(0.2, r).toFixed(1)}" fill="${c}"${op < 1 ? ` opacity="${op}"` : ''}/>`;
// a spiral, from its outside to its eye: r: its size, a: where it starts, n: turns, w: half width
const volute = (x, y, r, a, n, w = 2) =>
  [...Array(15)].map((_, i) => {
    const t = i / 14,
      q = r * Math.pow(1 - t, 1.25) + 0.6;
    return [x + Math.cos(a + n * 2 * PI * t) * q, y + Math.sin(a + n * 2 * PI * t) * q, w * (1 - 0.55 * t)];
  });

// ---------- the pens. own: what the painter does in his own way (silverine-art-kit.js): mirror, glint (a window in the silver), lace
const pens = (MAT, piece, own = {}) => {
  // what a length of polished metal mirrors. s: 1 when its side k = -1 is in the light. o: from, to (where along it), dim (0 to 1: how
  // much less it shines), streak: 0 without the white
  const mirror = (A, M, s, o = {}) => {
    if (own.mirror) return own.mirror(A, M, s, o);
    const q = o.seed || 1,
      band = (u, v, a, b, taper) => {
        const c = (a + b) / 2,
          h = (b - a) / 2,
          w = t => (taper ? Math.pow(Math.sin(PI * clamp(t, 0.004, 0.996)), 0.45) : 1),
          j = t => 0.035 * Math.sin(t * 6.4 + q * 1.7);
        return A.strip(
          u,
          v,
          t => s * (c - h * w(t) + j(t)),
          t => s * (c + h * w(t) + j(t))
        );
      };
    return (
      F(band(0, 1, -1.2, -0.34), M.cj) +
      F(band(0, 1, 0.42, 1.2), M.co) +
      F(band(0.02, 0.98, 0.02, 0.44, 1), M.cn, o.dim ? 0.7 : 1) +
      F(band(0.04, 0.96, 0.7, 0.92, 1), M.rf) +
      (o.streak === 0 ? '' : F(band(0.05, 0.6, -0.76, -0.55, 1) + band(0.68, 0.95, -0.74, -0.58, 1), M.cl))
    );
  };
  const glint = own.glint || (() => '');
  // a length of silver along a middle line. o: root, end (open there), seed, over, and what piece() takes
  const tube = (P, M, o = {}) => {
    const A = P.strip ? P : along(P),
      s = o.side || (facing(A)(0.5) > 0 ? 1 : -1);
    return piece(around(A, { fine: 0.8, ...o }), M, {
      moon: 3.4,
      warm: 3,
      w: 4.4,
      as: 'tube',
      ...o,
      under: mirror(A, M, s, o) + (o.under || ''),
      over: glint(A, M, s, o) + (o.over || '')
    });
  };
  // a plate of silver. o.dir: the way its reflections run (its long axis by itself)
  const metal = (L, M, o = {}) => {
    const O = L.P ? L : outline(L),
      a = o.dir === undefined ? axis(O.P) : o.dir,
      A = slices(O.P, a),
      p = A.at(0.5, -1),
      q = A.at(0.5, 1),
      s = o.side || ((p[0] - q[0]) * -0.8 + (p[1] - q[1]) * -0.6 > 0 ? 1 : -1);
    return piece(O, M, {
      moon: 5,
      warm: 4,
      w: 4.8,
      as: 'metal',
      ...o,
      under: mirror(A, M, s, o) + (o.under || ''),
      over: glint(A, M, s, o) + (o.over || '')
    });
  };
  // a line in relief: its shadow, its body, its light. L: lines [x, y, half width]
  const relief = (L, M, o = {}) => {
    const z = o.z || 1,
      sh = (dx, dy, k) => L.map(P => ribbon(line(P, 5).map(p => [p[0] + dx * z, p[1] + dy * z, Math.max(0.2, p[2] * k)]))).join('');
    return F(sh(1.6, 1.8, 1.25), M.cn, o.op || 0.9) + F(sh(0, 0, 1), M.c) + F(sh(-0.5, -0.6, 0.55), M.cl);
  };
  // a chased scroll: a stem that throws a volute on one side, then on the other. n: how many, r: the size of the first, end: of the last
  const scroll = (P, M, o = {}) => {
    const A = along(P),
      n = o.n || 4,
      L = [
        A.side(0, 0.98, 0)
          .map((p, i, Q) => [p[0], p[1], (1 - (0.7 * i) / Q.length) * (o.w || 2.4)])
          .filter((_, i, Q) => i % 4 === 0 || i === Q.length - 1)
      ],
      buds = [];
    for (let i = 0; i < n; i++) {
      const t = mix(0.08, 0.86, i / Math.max(1, n - 1)),
        k = (i + (o.first || 0)) % 2 ? 1 : -1,
        r = mix(o.r || 15, o.end || 6, i / Math.max(1, n - 1)),
        q = A.at(t, 0),
        z = A.at(t + 0.03, 0),
        d = far(q, z) || 1,
        x = (z[0] - q[0]) / d,
        y = (z[1] - q[1]) / d,
        c = [q[0] - y * k * r + x * r * 0.5, q[1] + x * k * r + y * r * 0.5],
        a = Math.atan2(q[1] - c[1], q[0] - c[0]),
        turn = -Math.sin(a) * x + Math.cos(a) * y > 0 ? 1 : -1;
      L.push(volute(c[0], c[1], far(q, c), a, turn * 1.3, (o.w || 2.4) * 0.9));
      // a bud where the volute leaves the stem, on its outside
      const b = a + turn * 1.5,
        e = [c[0] + Math.cos(b) * r * 1.1, c[1] + Math.sin(b) * r * 1.1],
        g = [e[0] + (Math.cos(b) + x) * r * 0.55, e[1] + (Math.sin(b) + y) * r * 0.55];
      buds.push([
        [e[0], e[1], 0.6],
        [mix(e[0], g[0], 0.55), mix(e[1], g[1], 0.55), r * 0.2],
        [g[0], g[1], 0.4]
      ]);
    }
    return relief([...L, ...buds], M, o);
  };
  // beads along a line, r: their size, gap: from one to the next
  const beads = (L, M, r, gap = 2.3 * r) => {
    const Q = line(L.map(p => [p[0], p[1], 1])),
      out = [];
    let d = 0;
    for (let i = 1; i < Q.length; i++) {
      const l = far(Q[i - 1], Q[i]);
      while (d < l) {
        out.push([mix(Q[i - 1][0], Q[i][0], d / l), mix(Q[i - 1][1], Q[i][1], d / l)]);
        d += gap;
      }
      d -= l;
    }
    const all = (k, dx, c) => out.map(p => circle(p[0] + dx * r, p[1] + dx * r, r * k, c)).join('');
    return all(1.36, 0.06, M.t) + all(1, 0, M.co) + all(0.76, -0.16, M.c) + all(0.36, -0.36, M.cl);
  };
  const ball = (x, y, r, M, o = {}) =>
    piece(
      [...Array(8)].map((_, i) => [x + Math.cos((i / 4) * PI) * r, y + Math.sin((i / 4) * PI) * r]),
      M,
      {
        lit: [
          [...Array(6)].map((_, i) => [x - r * 0.28 + Math.cos((i / 3) * PI) * r * 0.74, y - r * 0.3 + Math.sin((i / 3) * PI) * r * 0.7])
        ],
        shade: [
          [
            [x - r, y + r * 0.44, 1],
            [x, y + r * 0.5],
            [x + r * 0.6, y - r * 0.1],
            [x + r * 0.8, y - r, 1],
            [x + r * 1.3, y + r, 1],
            [x - r, y + r * 1.3, 1]
          ]
        ],
        bright: [
          [...Array(6)].map((_, i) => [x - r * 0.4 + Math.cos((i / 3) * PI) * r * 0.24, y - r * 0.44 + Math.sin((i / 3) * PI) * r * 0.18])
        ],
        moon: 3,
        warm: 3.4,
        w: 4,
        as: 'ball',
        ...o
      }
    );
  // ---------- a leaf of acanthus along its rib: lobes that open towards its tip. n: how many on each side
  const acanthus = (P, M, o = {}) => {
    const A = along(P),
      n = o.n || 4,
      s = facing(A)(0.5) > 0 ? -1 : 1,
      T = [...Array(n + 1)].map((_, i) => mix(0.04, 0.9, Math.pow(i / n, 0.92)));
    const edge = k => {
      const E = [];
      for (let i = 0; i < n; i++) {
        const a = T[i],
          d = T[i + 1] - a,
          q = (u, v, f = 0) => [...A.at(a + d * u, k * v), f];
        E.push(q(0.04, 0.5, 1), q(0.2, 0.98), q(0.62, 1.12), q(1.06, 0.98), q(1.12, 0.74));
      }
      return E;
    };
    const L = [...edge(1), [...A.at(0.97, 0.5), 0], [...A.at(1, 0), 1], [...A.at(0.97, -0.5), 0], ...edge(-1).reverse()];
    const O = outline(L),
      veins = [1, -1].map(k =>
        T.slice(0, n)
          .map((a, i) => {
            const d = T[i + 1] - a;
            return ribbon(
              [0, 0.3, 0.6, 1].map((q, j) => [
                ...A.at(a + d * mix(-0.5, 0.86, q), k * mix(0.06, 0.84, Math.pow(q, 1.2))),
                [1.7, 1.4, 1, 0.3][j] * (o.z || 1)
              ])
            );
          })
          .join('')
      );
    const eyes = [1, -1]
      .flatMap(k => T.slice(1, n).map(a => A.at(a + 0.012, k * 0.56)))
      .map(q => circle(q[0], q[1], 2.1 * (o.z || 1), M.cn))
      .join('');
    const rib = A.side(0, 0.96, 0);
    return piece(O, o.free ? M : { ...M, t: blend(M.cn, M.t, 0.3) }, {
      moon: 3,
      warm: 2.6,
      w: 3,
      as: 'leaf',
      ...o,
      lit: [A.strip(0, 1, s * 0.0, s * 1.3)],
      shade: [A.strip(0, 1, -s * 0.34, -s * 1.3)],
      over:
        F(veins.join(''), M.co) +
        eyes +
        F(ribbon(rib.map((p, i) => [p[0], p[1], (1 - i / rib.length) * 3 * (o.z || 1) + 1])), M.cn) +
        F(ribbon(rib.map((p, i) => [p[0] - 0.8, p[1] - 0.6, (1 - i / rib.length) * 1.7 * (o.z || 1) + 0.5])), M.cl) +
        (o.over || '')
    });
  };
  // ---------- a shell: ribs that open from a hinge. at(a, r): a from 0 to 1 across it, r from its hinge (0) to its edge (1)
  const shell = (at, n, M, o = {}) => {
    const O = [],
      r0 = o.r0 || 0.06,
      dip = o.dip === undefined ? 0.07 : o.dip,
      wave = a => 1 - dip * Math.pow(Math.abs(Math.cos(a * n * PI)), 3);
    const N = n * 6;
    for (let i = 0; i <= N; i++) O.push(at(i / N, wave(i / N)));
    for (let i = 0; i <= 8; i++) O.push(at(1 - i / 8, r0));
    const wedge = (i, a, b, r, e = r0) => {
      const P = [],
        Q = [];
      for (let j = 0; j <= 6; j++) {
        const t = mix(e, r, j / 6);
        P.push(at((i + a) / n, t));
        Q.push(at((i + b) / n, t));
      }
      return path([...P, ...Q.reverse()]);
    };
    const all = (a, b, r, e) => [...Array(n)].map((_, i) => wedge(i, a, b, typeof r === 'function' ? r(i) : r, e)).join('');
    const ring = r => ribbon([...Array(N + 1)].map((_, i) => [...at(i / N, r * wave(i / N)), 1.5]));
    const dim = o.shade || (() => 0),
      dark = [...Array(n)].map((_, i) => (dim((i + 0.5) / n) ? wedge(i, 0, 1, 1.1) : '')).join('');
    return piece({ P: O, open: O.map((_, i) => o.open && i > N) }, M, {
      moon: 5,
      warm: 4.6,
      w: 5,
      as: 'shell',
      ...o,
      lit: [all(0.08, 0.5, 1.1)],
      shade: [all(0.72, 1, 1.1)],
      bright: [all(0.2, 0.34, i => 0.92 - 0.2 * ((i * 7) % 3) * 0.5, 0.3)],
      under: '',
      over:
        F(dark, M.co, 0.62) +
        F(
          [...Array(n - 1)].map((_, i) => ribbon([0, 0.5, 1].map(t => [...at((i + 1) / n, mix(r0, 0.96, t)), 1 + 1.4 * t]))).join(''),
          M.cn
        ) +
        (o.rings || [0.86]).map(r => F(ring(r), M.cn, 0.8)).join('') +
        (o.over || '')
    });
  };

  // ---------- lace: a strip that hangs from a line, d deep, in scallops as wide as `gap`; its holes are real ones
  const lace = (H, M, o = {}) => {
    const { d = 22, gap = 26, k = 1 } = o,
      Q = line(H.map(p => [p[0], p[1], 1])),
      S = [0];
    for (let i = 1; i < Q.length; i++) S.push(S[i - 1] + far(Q[i - 1], Q[i]));
    const L = S[S.length - 1],
      n = Math.max(1, Math.round(L / gap)),
      g = L / n;
    const at = (l, v) => {
      let i = 1;
      while (i < Q.length - 1 && S[i] < l) i++;
      const a = Q[i - 1],
        b = Q[i],
        z = far(a, b) || 1,
        t = clamp((l - S[i - 1]) / z),
        x = (b[0] - a[0]) / z,
        y = (b[1] - a[1]) / z;
      return [mix(a[0], b[0], t) - y * v * k, mix(a[1], b[1], t) + x * v * k];
    };
    const O = [],
      hole = (l, v, r) => path([...Array(8)].map((_, i) => at(l + Math.cos((i / 4) * PI) * r, v + Math.sin((i / 4) * PI) * r)));
    let holes = '';
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 9; j++) O.push(at((i + j / 9) * g, d * (0.56 + 0.44 * Math.pow(Math.sin((PI * j) / 9), 0.6))));
      const c = (i + 0.5) * g;
      holes += hole(c, d * 0.6, Math.min(g, d) * 0.17);
      if (!o.plain)
        holes +=
          hole(c - g * 0.27, d * 0.42, g * 0.075) +
          hole(c + g * 0.27, d * 0.42, g * 0.075) +
          hole(c, d * 0.22, g * 0.07) +
          hole(i * g + 2, d * 0.24, g * 0.07);
    }
    O.push(at(L, d * 0.56));
    const back = [...Array(n * 2 + 1)].map((_, i) => at(L - (i / (n * 2)) * L, -4));
    return own.lace
      ? own.lace(path([...O, ...back]) + holes, M, o)
      : `<path d="${path([...O, ...back]) + holes}" fill-rule="evenodd" fill="${o.c || M.cj}" ` +
          `stroke="${M.t}" stroke-width="${o.w || 2.6}"/>`;
  };

  // ---------- the weave of the damask: pomegranates between leaves that meet, shining on the matt ground. at(t, k): the cloth;
  // rows, cols: how many
  const damask = (at, rows, cols, o = {}) => {
    let d = '';
    const one = (t, k, h, w) => {
      const q = (x, y) => at(t + y * h, k + x * w),
        P = L => flat(L.map(p => [...q(p[0], p[1]), p[2] || 0]));
      d +=
        P([
          [0, -0.34, 1],
          [0.17, -0.12],
          [0.14, 0.12],
          [0, 0.22, 1],
          [-0.14, 0.12],
          [-0.17, -0.12]
        ]) +
        [-1, 1]
          .map(
            z =>
              P([
                [0, 0.44, 1],
                [z * 0.3, 0.24],
                [z * 0.38, -0.02],
                [z * 0.26, -0.3, 1],
                [z * 0.26, -0.02],
                [z * 0.14, 0.24]
              ]) +
              P([
                [z * 0.06, -0.42, 1],
                [z * 0.24, -0.5],
                [z * 0.4, -0.36, 1],
                [z * 0.22, -0.38]
              ])
          )
          .join('');
    };
    const h = 1 / rows,
      w = 2 / cols;
    for (let i = 0; i < rows; i++)
      for (let j = -1; j <= cols; j++) {
        const k = -1 + (j + 0.5 + (i % 2) * 0.5) * w;
        if (k > -1.15 && k < 1.15) one((i + 0.5) * h, k, h * 1.25, w * 0.94);
      }
    return F(d, o.c || '#ffffff', o.op || 0.34);
  };
  // ---------- a width of damask along a middle line, in pleats. M: its outside, N: its inside. n: how many pleats; hem: how much the edge
  // waves; stain: from where (0 to 1) the wine has climbed, 0 without; lace: its depth; rows, cols: the weave; cut(k): how long it is
  // at k (-1 to 1), 1 the whole; root: a shadow under what it hangs from
  const drape = (P, M, N, o = {}) => {
    const A = P.strip ? P : along(P),
      n = o.n || 4,
      seed = o.seed || 1,
      r = noise(seed),
      s = o.side || (facing(A)(0.5) > 0 ? 1 : -1),
      hem = o.hem === undefined ? 0.022 : o.hem,
      cut = o.cut || (() => 1);
    // the edge: each pleat comes forward, turns round and goes back under the next one
    const E = [...Array(n * 8 + 1)].map((_, i) => {
      const u = i / (n * 8),
        k = -1 + 2 * u,
        ph = u * n * 2 * PI;
      return [cut(k) * (1 + hem * Math.cos(ph) - hem), k + (0.32 / n) * Math.sin(ph + 0.6) * Math.min(1, 6 * u, 6 * (1 - u))];
    });
    // beyond its end, a line goes on as it was
    const at = (t, k) => {
      if (t <= 1) return A.at(t, k);
      const a = A.at(0.97, k),
        b = A.at(1, k),
        z = (t - 1) / 0.03;
      return [b[0] + (b[0] - a[0]) * z, b[1] + (b[1] - a[1]) * z];
    };
    const edge = E.map(e => at(e[0], e[1])),
      up = k => [...Array(14)].map((_, i) => at((i / 14) * cut(k), k)),
      body = [...up(-1), ...edge, ...up(1).reverse()],
      O = { P: body, open: body.map((_, i) => i >= body.length - 1) };
    // the folds: from the root, wider and wider, each with its shadow on the side away from the moon
    const F_ = [...Array(n + 1)].map((_, i) => ({
      k: -1 + (2 * (i + 0.02)) / n,
      u: 0.02 + 0.3 * r(i * 3.3),
      w: 0.8 + 0.5 * r(i * 5.1 + 2)
    }));
    const tongue = (f, a, b, u = f.u, e = 1.04) =>
      path([
        ...[...Array(11)].map((_, j) => at(mix(u, e, j / 10) * cut(f.k), f.k + s * (a / n) * f.w * Math.pow(j / 10, 0.7))),
        ...[...Array(11)].map((_, j) => at(mix(u, e, j / 10) * cut(f.k), f.k + s * (b / n) * f.w * Math.pow(j / 10, 0.7))).reverse()
      ]);
    const wine = o.stain
      ? [
          [1, MAT.WN.pale || blend(MAT.WN.cj, M.c, 0.42), 0.9],
          [0.62, MAT.WN.c, 1],
          [0.24, MAT.WN.co, 1]
        ]
          .map(([z, c, op], j) => {
            // it climbs in rounded tongues, one or two in each pleat
            const top = [...Array(61)].map((_, i) => {
              const u = i / 60,
                k = -1.1 + 2.2 * u,
                tongue = Math.pow(Math.abs(Math.sin(u * n * PI * 0.9 + seed + j * 0.5)), 0.5),
                h =
                  (1 - o.stain) *
                  z *
                  (0.42 + 0.5 * noise(seed + 5)(u * 3.4 + 3) + 0.42 * tongue * (0.5 + 0.5 * noise(seed + 9)(u * 5 + j)));
              return at((1.0 - h) * cut(k), k);
            });
            return (
              F(path([...top, ...[...Array(9)].map((_, i) => at(1.12, 1.1 - (2.2 * i) / 8))]), c, op) +
              (j ? '' : F(ribbon(top.map(q => [q[0], q[1], 1.3])), MAT.WN.cj, 0.7))
            );
          })
          .join('')
      : '';
    const band = (L, c, op) => F(L.join(''), c, op),
      shade = F_.map(f => tongue(f, 0, 0.86)),
      deep = F_.map(f => tongue(f, 0, 0.3, f.u + 0.16)),
      light = F_.map(f => tongue(f, -0.86, -0.22, f.u * 0.5));
    // on the wine, the same folds in its own colours
    const wet = o.stain
      ? band(
          F_.map(f => tongue(f, 0, 0.7, Math.max(f.u, o.stain + 0.02))),
          MAT.WN.cn,
          0.5
        )
      : '';
    const inner = edge.map((p, i) => at(E[i][0] - 0.004 + hem * (1.5 - Math.cos((i / (n * 8)) * n * 2 * PI)) * 0.5, E[i][1])),
      back = [...inner, ...[...Array(9)].map((_, i) => at(0.9 * cut(1 - i / 4), 0.98 * (1 - i / 4)))];
    const skirt = piece(O, M, {
      moon: 6,
      warm: 5,
      w: 5,
      as: 'cloth',
      ...o,
      under: '',
      over:
        band(light, M.cj) +
        (o.rows ? damask(at, o.rows, o.cols || 3, { op: o.weave || 0.42, c: M.cl }) : '') +
        band(shade, M.co, 0.94) +
        (o.rows ? damask(at, o.rows, o.cols || 3, { op: 0.1, c: M.cl }) : '') +
        wine +
        wet +
        band(deep, o.stain ? blend(M.cn, MAT.WN.cn, 0.3) : M.cn, 0.85) +
        (o.root
          ? F(
              A.strip(0, o.root, -1.2, t => 1.2),
              M.cn,
              0.6
            )
          : '') +
        F(ribbon(edge.map((p, i) => [...at(E[i][0] - 0.02, E[i][1]), 1.3])), o.stain ? MAT.WN.cn : M.cn, 0.7) +
        (o.over || '')
    });
    return (
      (o.lace
        ? lace(edge, o.stain ? { ...M, cj: MAT.WN.pale || blend(MAT.WN.cj, M.c, 0.3) } : M, { d: o.lace, gap: o.gap || 26, k: -1, w: 2.4 })
        : '') +
      piece({ P: back, open: back.map((_, i) => i >= edge.length - 1) }, N, { w: 3.6, moon: 0, warm: 0, as: 'inside' }) +
      skirt
    );
  };
  return { MAT, piece, mirror, glint, tube, metal, relief, scroll, beads, ball, acanthus, shell, lace, damask, drape };
};
module.exports = { ...U, box, put, slices, axis, circle, volute, pens, ...pens(MAT, U.piece), art: 0 };
