// The volumes the arenas are built of, all in facets: each one adds its triangles to a scene (facets.mjs).
//   `f` places a shape: at(x, y, z, { ry, rx, rz, s }) gives such a function, then(f, g) puts g inside f.
import { rnd, sub, add, mul, dot, cross, unit, lerp, lerp3, clamp } from "./facets.mjs";

export const at = (x = 0, y = 0, z = 0, { rx = 0, ry = 0, rz = 0, s = 1 } = {}) => {
  const [a, b, c] = [rx, ry, rz].map(v => (v * Math.PI) / 180),
    [ca, sa, cb, sb, cc, sc] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)],
    k = Array.isArray(s) ? s : [s, s, s];
  return p => {
    let [X, Y, Z] = [p[0] * k[0], p[1] * k[1], p[2] * k[2]];
    [X, Y] = [X * cc - Y * sc, X * sc + Y * cc];
    [Y, Z] = [Y * ca - Z * sa, Y * sa + Z * ca];
    [X, Z] = [X * cb + Z * sb, -X * sb + Z * cb];
    return [X + x, Y + y, Z + z];
  };
};
export const then = (f, g) => p => f(g(p));
const same = p => p;

export const quad = (S, a, b, c, d, m, o) => {
  // cut along the shorter diagonal, or at random: facets, not a grid
  if (S.r() < 0.5) {
    S.tri(a, b, c, m, o);
    S.tri(a, c, d, m, o);
  } else {
    S.tri(a, b, d, m, o);
    S.tri(b, c, d, m, o);
  }
};
// from one corner to the other; cut: how many slices along its longest side (a long beam has several tints)
export const box = (S, f, [x0, y0, z0], [x1, y1, z1], m, { cut = 0, wob = 0, top } = {}) => {
  const L = [x1 - x0, y1 - y0, z1 - z0],
    ax = L.indexOf(Math.max(...L)),
    n = cut || 1,
    ring = i => {
      const k = i / n,
        c = [
          [x0, y0, z0],
          [x1, y1, z1]
        ],
        w = () => (S.r() - 0.5) * wob,
        pick = (a, b) => {
          const p = [0, 0, 0],
            o = [0, 1, 2].filter(v => v !== ax);
          p[ax] = lerp(c[0][ax], c[1][ax], k);
          p[o[0]] = c[a][o[0]] + w();
          p[o[1]] = c[b][o[1]] + w();
          return f(p);
        };
      return [pick(0, 0), pick(1, 0), pick(1, 1), pick(0, 1)];
    };
  let a = ring(0);
  S.face(a, m);
  for (let i = 1; i <= n; i++) {
    const b = ring(i);
    for (let j = 0; j < 4; j++) quad(S, a[j], a[(j + 1) % 4], b[(j + 1) % 4], b[j], top && j === top[0] ? top[1] : m);
    a = b;
  }
  S.face(a, m);
};
// a square beam from a to b
export const beam = (S, a, b, w, m, { h = w, cut = 3, up = [0, 1, 0], taper = 1 } = {}) => {
  const d = unit(sub(b, a)),
    r = unit(cross(Math.abs(dot(d, up)) > 0.95 ? [1, 0, 0] : up, d)),
    u = cross(d, r),
    ring = k => {
      const p = lerp3(a, b, k),
        q = lerp(1, taper, k);
      return [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1]
      ].map(([x, y]) => add(p, add(mul(r, (x * w * q) / 2), mul(u, (y * h * q) / 2))));
    };
  let A = ring(0);
  S.face(A, m);
  for (let i = 1; i <= cut; i++) {
    const B = ring(i / cut);
    for (let j = 0; j < 4; j++) quad(S, A[j], A[(j + 1) % 4], B[(j + 1) % 4], B[j], m);
    A = B;
  }
  S.face(A, m);
};
// a round thing along a line of points; r: a number or k => number
export const tube = (S, pts, r, m, { n = 5, twist = 0, caps = true, m2, squash = 1 } = {}) => {
  const R = typeof r === "function" ? r : () => r;
  let last = null,
    U = null;
  pts.forEach((p, i) => {
    const d = unit(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)]));
    let x = U ? sub(U, mul(d, dot(U, d))) : cross(Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], d);
    x = unit(x);
    U = x;
    const y = cross(d, x),
      q = R(i / (pts.length - 1)),
      ring = Array.from({ length: n }, (_, j) => {
        const a = (j / n) * Math.PI * 2 + i * twist;
        return add(p, add(mul(x, Math.cos(a) * q), mul(y, Math.sin(a) * q * squash)));
      });
    if (last) for (let j = 0; j < n; j++) quad(S, last[j], last[(j + 1) % n], ring[(j + 1) % n], ring[j], m2 && (i + j) % 2 ? m2 : m);
    if (caps && (i === 0 || i === pts.length - 1)) S.face(ring, m);
    last = ring;
  });
};
export const curve = (a, b, sag, n = 10) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const k = i / n,
      p = lerp3(a, b, k);
    p[1] -= sag * 4 * k * (1 - k);
    return p;
  });
export const lathe = (S, f, prof, n, m, { turn = 0, jag = 0 } = {}) => {
  const rings = prof.map(([r, y], i) =>
    Array.from({ length: n }, (_, j) => {
      const a = ((j + turn) / n) * Math.PI * 2,
        q = r * (1 + (S.r() - 0.5) * jag);
      return f([Math.cos(a) * q, y, Math.sin(a) * q]);
    })
  );
  for (let i = 1; i < rings.length; i++)
    for (let j = 0; j < n; j++) {
      const mm = prof[i][2] || m;
      quad(S, rings[i - 1][j], rings[i - 1][(j + 1) % n], rings[i][(j + 1) % n], rings[i][j], mm);
    }
  if (prof[0][0] > 0.001) S.face(rings[0], prof[1][2] || m);
  if (prof[prof.length - 1][0] > 0.001) S.face(rings[rings.length - 1], prof[prof.length - 1][2] || m);
};
// a block hewn with a chisel: a box cut by planes, each cut a clean facet (ice, rock)
export const chunk = (S, f, [w, h, d], m, { cuts = 9, bite = 0.32, foot = true, r = S.r, top } = {}) => {
  let faces = [];
  const c = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1]
  ];
  for (const q of [
    [0, 1, 2, 3],
    [5, 4, 7, 6],
    [4, 0, 3, 7],
    [1, 5, 6, 2],
    [3, 2, 6, 7],
    [4, 5, 1, 0]
  ])
    faces.push(q.map(i => [...c[i]]));
  for (let i = 0; i < cuts; i++) {
    const n = unit([r() - 0.5, foot ? r() * 0.9 - 0.12 : r() - 0.5, r() - 0.5]),
      far = Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]),
      D = far * (1 - bite * (0.35 + r() * 0.85)),
      cap = [],
      next = [];
    for (const p of faces) {
      const q = [];
      p.forEach((a, k) => {
        const b = p[(k + 1) % p.length],
          da = dot(a, n) - D,
          db = dot(b, n) - D;
        if (da <= 0) q.push(a);
        if (da <= 0 !== db <= 0) {
          const x = lerp3(a, b, da / (da - db));
          q.push(x);
          cap.push(x);
        }
      });
      if (q.length > 2) next.push(q);
    }
    if (cap.length > 2) {
      const o = mul(cap.reduce(add), 1 / cap.length),
        u = unit(sub(cap[0], o)),
        v = cross(n, u);
      next.push(cap.sort((a, b) => Math.atan2(dot(sub(a, o), v), dot(sub(a, o), u)) - Math.atan2(dot(sub(b, o), v), dot(sub(b, o), u))));
    }
    faces = next;
  }
  for (const p of faces) {
    const q = p.map(([x, y, z]) => f([(x * w) / 2, ((y + 1) * h) / 2, (z * d) / 2])),
      n = unit(cross(sub(p[1], p[0]), sub(p[2], p[0])));
    S.face(q, top && Math.abs(n[1]) > 0.62 && p[0][1] > -0.5 ? top : m);
  }
};
// land: a grid whose points are moved about, h(x, z) its height, m(slope, height, x, z) its matter
export const land = (S, { x: [x0, x1], z: [z0, z1], nx, nz, h, m, jog = 0.7, bend = 1 }) => {
  const P = [];
  for (let j = 0; j <= nz; j++) {
    P.push([]);
    for (let i = 0; i <= nx; i++) {
      const kx = (i + (j % 2) * 0.5 + (S.r() - 0.5) * jog) / nx,
        kz = Math.pow(clamp((j + (S.r() - 0.5) * jog * (j && j < nz ? 1 : 0)) / nz), bend),
        x = lerp(x0, x1, kx),
        z = lerp(z0, z1, kz);
      P[j].push([x, h(x, z), z]);
    }
  }
  const put = (a, b, c) => {
    const n = unit(cross(sub(b, a), sub(c, a))),
      g = mul(add(add(a, b), c), 1 / 3);
    S.tri(a, b, c, m(Math.abs(n[1]), g[1], g[0], g[2]));
  };
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const [a, b, c, d] = [P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]];
      if (j % 2) {
        put(a, b, c);
        put(a, c, d);
      } else {
        put(a, b, d);
        put(b, c, d);
      }
    }
};
export const noise2 = seed => {
  const r = rnd(seed),
    G = Array.from({ length: 4096 }, () => r());
  const v = (x, y) => G[(((x * 73) ^ (y * 151)) & 4095) >>> 0],
    one = (x, y) => {
      const X = Math.floor(x),
        Y = Math.floor(y),
        e = t => t * t * (3 - 2 * t),
        u = e(x - X),
        w = e(y - Y);
      return lerp(lerp(v(X, Y), v(X + 1, Y), u), lerp(v(X, Y + 1), v(X + 1, Y + 1), u), w);
    };
  return (x, y, o = 4) => {
    let s = 0,
      a = 0.5,
      t = 0;
    for (let i = 0; i < o; i++) {
      s += a * one(x, y);
      t += a;
      x = x * 2.03 + 17.1;
      y = y * 2.03 + 9.7;
      a *= 0.5;
    }
    return s / t;
  };
};
// snow lying on something flat: lumps, and an edge that hangs over
export const snow = (S, f, [x0, z0], [x1, z1], y, th, m, { n = 6, k = 2, drip = 0.5 } = {}) => {
  const P = [];
  for (let j = 0; j <= k; j++) {
    P.push([]);
    for (let i = 0; i <= n; i++) {
      const e = i === 0 || i === n || j === 0 || j === k,
        x = lerp(x0, x1, i / n) + (e ? 0 : ((S.r() - 0.5) * (x1 - x0)) / n / 2),
        z = lerp(z0, z1, j / k);
      P[j].push(f([x, y + th * (e ? 0.35 + S.r() * 0.3 : 0.75 + S.r() * 0.5), z]));
    }
  }
  for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) quad(S, P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i], m);
  const skirt = (a, b) => {
    const lo = p => add(p, [0, -th * (0.4 + S.r() * drip * 2.4), 0]);
    quad(S, a, b, lo(b), lo(a), m);
  };
  for (let i = 0; i < n; i++) {
    skirt(P[0][i], P[0][i + 1]);
    skirt(P[k][i], P[k][i + 1]);
  }
  for (let j = 0; j < k; j++) {
    skirt(P[j][0], P[j + 1][0]);
    skirt(P[j][n], P[j + 1][n]);
  }
};
export const icicle = (S, p, len, r, m, n = 5) => {
  const a = Array.from({ length: n }, (_, i) => {
      const t = (i / n) * Math.PI * 2 + S.r();
      return add(p, [Math.cos(t) * r, 0.04, Math.sin(t) * r]);
    }),
    k = 0.35 + S.r() * 0.2,
    b = a.map(q => add(lerp3(q, p, 0.45 + S.r() * 0.15), [0, -len * k, 0])),
    tip = add(p, [(S.r() - 0.5) * r * 0.5, -len, (S.r() - 0.5) * r * 0.5]);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    quad(S, a[i], a[j], b[j], b[i], m);
    S.tri(b[i], b[j], tip, m);
  }
};
export const icicles = (S, a, b, n, len, r, m) => {
  for (let i = 0; i < n; i++) {
    const k = (i + S.r() * 0.8) / n;
    icicle(S, lerp3(a, b, k), len * (0.25 + Math.pow(S.r(), 2) * 0.95), r * (0.6 + S.r() * 0.6), m);
  }
};
// a paper lantern hanging from p: ribs, two black hoops, its light
export const lantern = (S, p, s, M, o = {}) => {
  const f = at(p[0], p[1], p[2], { s, ry: S.r() * 60, rz: (S.r() - 0.5) * 8 }),
    prof = [[0.17, -0.1]];
  for (let i = 0; i <= 8; i++) {
    const k = i / 8,
      q = Math.sin(Math.PI * (0.16 + 0.68 * k)) * 0.36;
    prof.push([q * (i % 2 ? 1 : 0.955), -0.14 - k * 0.82, i < 1 || i > 7 ? M.paper2 : i % 3 === 1 ? M.paper2 : M.paper]);
  }
  lathe(
    S,
    f,
    [
      [0.17, -0.04],
      [0.19, -0.06],
      [0.19, -0.13],
      [0.16, -0.14]
    ],
    9,
    M.black
  );
  lathe(S, f, prof, 9, M.paper);
  lathe(
    S,
    f,
    [
      [0.16, -0.96],
      [0.19, -0.97],
      [0.19, -1.04],
      [0.14, -1.06]
    ],
    9,
    M.black
  );
  tube(S, [f([0, -1.05, 0]), f([0.01, -1.5, 0])], k => s * (0.02 + 0.05 * k), M.red || M.black, { n: 4 });
  S.light(f([0, -0.55, 0]), { R: s * 9, k: 1.1, hr: s * 2.1, halo: 0.9, ...o });
};
// a stone lantern: foot, post, the box of light, its roof turned up at the corners
export const toro = (S, f, M, o = {}) => {
  lathe(
    S,
    f,
    [
      [0.62, 0],
      [0.62, 0.16],
      [0.46, 0.26],
      [0.36, 0.42]
    ],
    6,
    M.stone,
    { jag: 0.04 }
  );
  lathe(
    S,
    f,
    [
      [0.21, 0.42],
      [0.19, 0.95],
      [0.26, 0.98],
      [0.26, 1.1],
      [0.19, 1.13],
      [0.2, 1.62]
    ],
    8,
    M.stone,
    { jag: 0.05 }
  );
  lathe(
    S,
    f,
    [
      [0.24, 1.62],
      [0.52, 1.8],
      [0.54, 1.92],
      [0.4, 1.95]
    ],
    6,
    M.stone,
    { jag: 0.03 }
  );
  // the box: six posts, and the fire between them
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    beam(S, f([Math.cos(a) * 0.34, 1.94, Math.sin(a) * 0.34]), f([Math.cos(a) * 0.33, 2.46, Math.sin(a) * 0.33]), 0.1, M.stone, { cut: 1 });
  }
  lathe(
    S,
    f,
    [
      [0.27, 1.95],
      [0.27, 2.45]
    ],
    6,
    M.fire,
    { turn: 0.5 }
  );
  const R = 0.86,
    P = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    P.push([
      f([Math.cos(a) * R, 2.56, Math.sin(a) * R]),
      f([Math.cos(a) * R * 0.98, 2.44, Math.sin(a) * R * 0.98]),
      f([Math.cos(a) * 0.5, 2.68, Math.sin(a) * 0.5]),
      f([Math.cos(a) * 0.17, 2.98, Math.sin(a) * 0.17])
    ]);
  }
  P.forEach((a, i) => {
    const b = P[(i + 1) % 6],
      low = p => add(p, [0, -0.07, 0]),
      m1 = low(lerp3(a[0], b[0], 0.5)),
      m0 = low(lerp3(a[1], b[1], 0.5));
    S.tri(a[0], m1, a[2], M.stone);
    S.tri(m1, b[2], a[2], M.stone);
    S.tri(m1, b[0], b[2], M.stone);
    quad(S, a[2], b[2], b[3], a[3], M.stone);
    quad(S, a[0], m1, m0, a[1], M.stone);
    quad(S, m1, b[0], b[1], m0, M.stone);
    S.tri(a[1], b[1], f([0, 2.46, 0]), M.stone);
  });
  lathe(
    S,
    f,
    [
      [0.17, 2.98],
      [0.24, 3.04],
      [0.1, 3.1],
      [0.19, 3.24],
      [0.15, 3.38],
      [0.001, 3.56]
    ],
    7,
    M.stone
  );
  S.light(f([0, 2.2, 0]), { R: 5.5, k: 1.2, hr: 1.5, halo: 0.9, ...o });
};
// a fir under the snow: skirts of drooping boughs, each bough two facets of needles and one of snow
export const fir = (S, f, h, M, { snowy = 0.75, tiers = 8, w = 0.24 } = {}) => {
  tube(S, [f([0, 0, 0]), f([0.05, h * 0.5, 0]), f([0, h, 0])], k => h * 0.028 * (1.1 - k), M.bark, { n: 5 });
  for (let t = 0; t < tiers; t++) {
    const k = t / tiers,
      y = h * (0.14 + 0.82 * Math.pow(k, 0.92)),
      R = h * w * (1.05 - k) * (0.9 + S.r() * 0.2),
      n = Math.max(5, Math.round(10 - k * 4)),
      a0 = S.r() * 6;
    for (let i = 0; i < n; i++) {
      const a = a0 + ((i + (S.r() - 0.5) * 0.35) / n) * Math.PI * 2,
        r = R * (0.8 + S.r() * 0.35),
        c = Math.cos(a),
        s = Math.sin(a),
        half = ((Math.PI * r) / n) * 0.95,
        root = f([c * 0.02 * h, y + h * 0.09, s * 0.02 * h]),
        tip = f([c * r, y - r * 0.42, s * r]),
        l = f([c * r * 0.62 - s * half, y - r * 0.3, s * r * 0.62 + c * half]),
        q = f([c * r * 0.62 + s * half, y - r * 0.3, s * r * 0.62 - c * half]),
        up = f([c * r * 0.6, y + h * 0.018, s * r * 0.6]),
        sn = S.r() < snowy;
      S.tri(root, l, up, sn ? M.snow : M.needle);
      S.tri(root, up, q, sn ? M.snow : M.needle);
      S.tri(up, l, tip, S.r() < snowy * 0.5 ? M.snow : M.needle);
      S.tri(up, tip, q, M.needle);
      S.tri(l, tip, f([c * r * 0.5, y - r * 0.34, s * r * 0.5]), M.needle);
      S.tri(q, tip, f([c * r * 0.5, y - r * 0.34, s * r * 0.5]), M.needle);
    }
  }
};
// a thing of cloth hung from a line of points: panels, folds, a torn foot
export const cloth = (S, top, len, m, { rows = 6, wave = 0.2, dir = [0, 0, -1], tear = 0.25, pick } = {}) => {
  let A = top.map(p => [...p]);
  const n = top.length - 1,
    end = top.map(() => 1 - S.r() * tear);
  for (let j = 1; j <= rows; j++) {
    const k = j / rows,
      B = top.map((p, i) => {
        const l = len * k * end[i],
          w = wave * Math.sin(i * 1.7 + k * 3.1) * k + wave * 1.3 * Math.sin(k * Math.PI);
        return [p[0] + dir[0] * w, p[1] - l, p[2] + dir[2] * w];
      });
    for (let i = 0; i < n; i++) quad(S, A[i], A[i + 1], B[i + 1], B[i], pick ? pick(i / n, k) : m);
    A = B;
  }
};

// ── what several arenas are built of ──
// a wall of rock: along a line of points on the ground [x, z], from y0 to top(k). It stands in columns, set back at each ledge; where it is
//   flat something grows (mTop). out: +1 or -1, the side it comes towards. Gives back the ledges, to plant them
export const crag = (
  S,
  path,
  { y0 = -1, top, n = 40, rows = 14, m, m2 = m, mTop = m, deep = 2, back = 0.18, ledges = 4, out = 1, r = S.r, N }
) => {
  const L = [],
    P = [],
    on = k => {
      const q = clamp(k) * (path.length - 1),
        i = Math.min(path.length - 2, Math.floor(q)),
        a = path[i],
        b = path[i + 1],
        t = q - i,
        d = unit([b[0] - a[0], 0, b[1] - a[1]]);
      return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), d[2] * out, -d[0] * out];
    },
    seed = r() * 90;
  for (let j = 0; j <= rows; j++) {
    P.push([]);
    for (let i = 0; i <= n; i++) {
      const k = (i + (j && j < rows ? (r() - 0.5) * 0.6 : 0)) / n,
        [x, z, nx, nz] = on(k),
        T = top(k),
        v = j / rows,
        y = lerp(y0, T, v) + (j && j < rows ? ((r() - 0.5) * (T - y0) * 0.5) / rows : 0),
        // columns, then the ledges: a step back every so often, not at the same height everywhere
        col = (Math.abs(N(k * n * 0.31 + seed, 2.5) * 2 - 1) * 1.5 - 0.4) * deep,
        lv = v * ledges + N(k * 5 + seed, 7) * 1.3,
        st = (Math.floor(lv) + Math.pow(lv - Math.floor(lv), 4)) / ledges,
        q = col - st * back * (T - y0) + (N(k * n * 0.7 + seed, v * 9) - 0.5) * deep * 0.9;
      P[j].push([x + nx * q, y, z + nz * q]);
    }
  }
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < n; i++) {
      const Q = [P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]];
      for (const T of S.r() < 0.5
        ? [
            [0, 1, 2],
            [0, 2, 3]
          ]
        : [
            [0, 1, 3],
            [1, 2, 3]
          ]) {
        const [a, b, c] = T.map(i => Q[i]),
          nn = unit(cross(sub(b, a), sub(c, a))),
          g = mul(add(add(a, b), c), 1 / 3),
          flat = Math.abs(nn[1]) > 0.5;
        S.tri(a, b, c, flat ? mTop : N(g[0] * 0.13 + seed, g[1] * 0.2 + g[2] * 0.05) > 0.52 ? m2 : m);
        if (flat || j === rows - 1) L.push(g);
      }
    }
  return L;
};
// a roof of two sides, of shingles, slates or straw: ridge along x, w long, d deep. sag: how it curves; lap: how much each row stands out
export const gable = (
  S,
  f,
  {
    w,
    d,
    y0,
    y1,
    rows = 9,
    cols = 26,
    m,
    m2 = m,
    moss,
    N,
    sag = 1,
    lap = 0.07,
    rag = 0.3,
    ends = true,
    mEnd = m,
    gone = () => false,
    ridge = m2
  }
) => {
  const yy = v => lerp(y0, y1, Math.pow(v, sag)),
    pt = (s, u, v, up = 0) => f([(u - 0.5) * w, yy(v) + up, (s * d * (1 - v)) / 2]);
  for (const s of [-1, 1])
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const o = j % 2 ? 0.5 : 0,
          u0 = clamp((i + o) / cols),
          u1 = clamp((i + 1 + o) / cols - 0.004),
          v0 = Math.max(0, (j - S.r() * rag) / rows),
          v1 = (j + 1) / rows;
        if (u1 - u0 < 0.002 || (s < 0 && gone((u0 + u1) / 2, v0))) continue;
        const k = N ? N(u0 * 9 + s, v0 * 6) : 0.5,
          mm = moss && k > 0.6 ? moss : S.r() < 0.3 ? m2 : m,
          a = pt(s, u0, v0, lap),
          b = pt(s, u1, v0, lap * (0.8 + S.r() * 0.5));
        quad(S, a, b, pt(s, u1, v1, 0.01), pt(s, u0, v1, 0.01), mm);
        quad(S, a, b, add(b, [0, -lap, 0]), add(a, [0, -lap, 0]), m2);
      }
  // the ridge, in lengths that overlap
  const q = Math.max(4, Math.round(cols / 2));
  for (let i = 0; i < q; i++) {
    const a = i / q - 0.006,
      b = (i + 1) / q + 0.006,
      e = (d / rows) * 0.3;
    for (const s of [-1, 1])
      quad(
        S,
        f([(a - 0.5) * w, y1 + 0.12 + (i % 2) * 0.03, 0]),
        f([(b - 0.5) * w, y1 + 0.12 + (i % 2) * 0.03, 0]),
        f([(b - 0.5) * w, y1 - 0.1, s * e]),
        f([(a - 0.5) * w, y1 - 0.1, s * e]),
        ridge
      );
  }
  if (ends)
    for (const u of [0.02, 0.98])
      for (const s of [-1, 1])
        for (let j = 0; j < 4; j++)
          (S.tri(pt(s, u, j / 4, -0.04), pt(s, u, (j + 1) / 4, -0.04), f([(u - 0.5) * w, y0, (s * d * (1 - j / 4)) / 2]), mEnd),
            S.tri(
              pt(s, u, (j + 1) / 4, -0.04),
              f([(u - 0.5) * w, y0, (s * d * (1 - j / 4)) / 2]),
              f([(u - 0.5) * w, y0, (s * d * (1 - (j + 1) / 4)) / 2]),
              mEnd
            ));
};
// stones that fit one another: a pattern of cells that closes on itself every P along x. pts: [x, z]; gap: the joint; round: how worn its corners
export const cells = (pts, P, [z0, z1], { gap = 0.02, round = 0.22, near = 1.6 } = {}) =>
  pts.map(([x, z], me) => {
    let c = [
      [x - near, z0],
      [x + near, z0],
      [x + near, z1],
      [x - near, z1]
    ];
    pts.forEach(([X, Z], you) => {
      for (const d of [-P, 0, P]) {
        const dx = X + d - x,
          dz = Z - z,
          l = Math.hypot(dx, dz);
        if ((you === me && !d) || l > near * 2) continue;
        // keep what is closer to me than to you, less half a joint
        const D = l / 2 - gap / 2,
          side = p => ((p[0] - x) * dx + (p[1] - z) * dz) / l - D,
          q = [];
        c.forEach((p, i) => {
          const n = c[(i + 1) % c.length],
            a = side(p),
            b = side(n);
          if (a <= 0) q.push(p);
          if (a <= 0 !== b <= 0) q.push([lerp(p[0], n[0], a / (a - b)), lerp(p[1], n[1], a / (a - b))]);
        });
        c = q;
      }
    });
    const o = [];
    c.forEach((p, i) => {
      const n = c[(i + 1) % c.length];
      if (Math.hypot(n[0] - p[0], n[1] - p[1]) < gap * 0.8) return;
      o.push([lerp(p[0], n[0], round), lerp(p[1], n[1], round)], [lerp(n[0], p[0], round), lerp(n[1], p[1], round)]);
    });
    return { x, z, c: o };
  });
