// The great pieces of Silverine's table service, which the game brings out in her staged moves: the silver cloche (wider than high: a low
// dome, garlands engraved round it, a chased rim, a turned knob), the table fork and the porcelain dish he is served on.
// Same pens as the rest of her (silverine-kit.js, or silverine-art-kit.js for the oil), so they have the look of whichever drawing is on.
//   cloche(), fork(), dish() -> svg, each in its own box (see extra() in silverine-things.js); lines finer than on her body: the game draws
//   the cloche and the dish twice as large.
const PI = Math.PI;
module.exports = K => {
  const { MAT, F, mix, clamp, path, flat, piece, tube, metal, beads, ball, relief, volute, ribbon, circle, blend, along } = K,
    { SV, BS, VM, AM } = MAT;
  // ---------- the dome. A point of it: u from -1 (left) to 1 (right) as it turns towards us, v from 0 (its foot) to 1 (its top).
  // It is seen from a little above its foot, so whatever goes round it bends down in the middle
  const X0 = 480,
    FOOT = 676,
    TOP = 176,
    R = v => 404 * Math.pow(1 - Math.pow(clamp(v, 0, 1), 2.35), 0.5) + 26 * Math.pow(1 - clamp(v / 0.16), 2) + 26,
    at = (u, v) => {
      const a = (u * PI) / 2;
      return [X0 + R(v) * Math.sin(a), mix(FOOT, TOP, v) + R(v) * mix(0.05, 0.15, v) * Math.cos(a)];
    },
    N = 26,
    row = (v, a = -1, b = 1, n = N) =>
      [...Array(n + 1)].map((_, i) => at(mix(a, b, i / n), typeof v === 'function' ? v(mix(a, b, i / n)) : v)),
    // a strip round it, between two heights
    belt = (v0, v1, a = -1, b = 1) => path([...row(v0, a, b), ...row(v1, a, b).reverse()]),
    // a strip up it, between two sides: u0 and u1 may change with the height
    rise = (u0, u1, v0, v1) => {
      const f = (e, v) => (typeof e === 'function' ? e(v) : e),
        L = e => [...Array(19)].map((_, i) => at(f(e, mix(v0, v1, i / 18)), mix(v0, v1, i / 18)));
      return path([...L(u0), ...L(u1).reverse()]);
    },
    shape = L => flat(L.map(([u, v, k]) => [...at(u, v), k || 0]));
  const cloche = () => {
    const edge = v => [...Array(33)].map((_, i) => at(-1, mix(v, 1, i / 32))),
      left = edge(0),
      right = left.map(p => [2 * X0 - p[0], p[1]]).reverse(),
      body = [...left, ...right, ...row(0).reverse()].map(p => [p[0], p[1]]);
    // what it mirrors: the hall, bent. The ceiling and its night above, a row of windows and pillars, the floor drawn out along its foot;
    // on the left the moon comes in by the windows, on the right the candles burn
    const arch = (u, w, v0, v1) =>
      shape([
        [u - w, v0, 1],
        [u - w, mix(v0, v1, 0.62)],
        [u - w * 0.72, mix(v0, v1, 0.86)],
        [u, v1, 1],
        [u + w * 0.72, mix(v0, v1, 0.86)],
        [u + w, mix(v0, v1, 0.62)],
        [u + w, v0, 1]
      ]);
    const moon = K.art ? '#c4cdc6' : '#cfe0ff',
      night = K.art ? '#39454a' : '#3a4a94',
      blue = K.art ? '#7f8f93' : '#7fa0e6',
      warm = K.art ? '#a5662c' : '#b9794f';
    let hall = F(belt(0.27, 0.56), SV.cn) + F(rise(-1.02, -0.5, 0, 1), blue, 0.36);
    for (const [u, w] of [
      [-0.93, 0.03],
      [-0.8, 0.05],
      [-0.62, 0.064],
      [-0.4, 0.072],
      [-0.15, 0.078],
      [0.11, 0.078]
    ])
      hall += F(arch(u, w, 0.275, 0.53), blend(moon, blue, clamp(u + 0.9))) + F(rise(u - 0.006, u + 0.006, 0.275, 0.53), SV.cn);
    // the warm side: a glow, then the flames, each with its white heart and its long light on the floor
    hall +=
      F(
        rise(v => 0.3 - 0.1 * Math.sin(v * PI), 1.02, 0.02, 0.78),
        warm,
        0.5
      ) +
      F(
        rise(v => 0.44 - 0.06 * Math.sin(v * PI), 0.96, 0.14, 0.64),
        AM.co,
        0.42
      );
    const lit = [
      [0.4, 0.33, 0.15],
      [0.5, 0.36, 0.19],
      [0.6, 0.34, 0.16],
      [0.69, 0.38, 0.2],
      [0.78, 0.35, 0.15],
      [0.86, 0.37, 0.16]
    ];
    const flame = ([u, v, h], k, w) =>
      shape([
        [u, v + h * k, 1],
        [u + w * 0.8, v + h * k * 0.42],
        [u + w * 0.5, v + 0.004],
        [u, v - 0.012],
        [u - w * 0.5, v + 0.004],
        [u - w * 0.8, v + h * k * 0.42]
      ]);
    const flames =
      F(lit.map(q => rise(q[0] - 0.012, q[0] + 0.012, 0.27, q[1])).join(''), blend(MAT.CL.c, AM.co, 0.3)) +
      F(lit.map(q => flame(q, 1, 0.036)).join(''), AM.c) +
      F(lit.map(q => flame(q, 0.66, 0.022)).join(''), AM.cj) +
      F(lit.map(q => flame(q, 0.36, 0.012)).join(''), '#ffffff');
    // the floor: its slabs run away towards the hall
    let floor = '';
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 14; i++)
        if ((i + j) % 2) {
          const v0 = [0.115, 0.17, 0.225][j],
            v1 = [0.17, 0.225, 0.262][j],
            q = k => -1.05 + (2.1 * k) / 14;
          floor += path([...row(v0, q(i), q(i + 1), 4), ...row(v1, q(i) * 0.985, q(i + 1) * 0.985, 4).reverse()]);
        }
    const under =
      // the vault: light where the moon comes, then the night of the ceiling, its ribs
      F(belt(0.56, 1), SV.c) +
      F(
        shape([
          [-1, 0.5, 1],
          [-0.96, 0.72],
          [-0.8, 0.93],
          [-0.1, 0.995],
          [0.1, 0.9],
          [-0.26, 0.78],
          [-0.46, 0.62],
          [-0.52, 0.5, 1]
        ]),
        SV.cj
      ) +
      F(
        shape([
          [-0.04, 0.55, 1],
          [0.02, 0.72],
          [0.22, 0.86],
          [0.5, 0.93, 1],
          [0.86, 0.8],
          [0.98, 0.58, 1]
        ]),
        SV.co
      ) +
      F(
        shape([
          [0.2, 0.56, 1],
          [0.3, 0.7],
          [0.5, 0.8, 1],
          [0.76, 0.72],
          [0.88, 0.56, 1]
        ]),
        night,
        0.8
      ) +
      F(
        rise(
          v => 0.92 - 0.06 * v,
          v => 0.985 - 0.02 * v,
          0.1,
          0.86
        ),
        SV.rf
      ) +
      hall +
      F(belt(0.1, 0.275), blend(SV.co, SV.cn, 0.35)) +
      F(floor, blend(SV.cj, SV.c, 0.55), 0.85) +
      F(lit.map(q => rise(q[0] - 0.016, q[0] + 0.02, 0.11, 0.262)).join(''), AM.c, 0.5);
    // ---- the garlands: from ribbon to ribbon round the shoulder, flowers in their middle; they are cut in the silver and catch the light
    const knots = [-0.86, -0.52, -0.17, 0.17, 0.52, 0.86],
      gold = [],
      cut = [];
    knots.forEach((u, i) => {
      const e = Math.cos((u * PI) / 2) * 0.6 + 0.4;
      // the bow
      for (const k of [-1, 1])
        cut.push(
          [0, 0.35, 0.7, 1, 0.7, 0.3, 0].map((t, j) => [
            ...at(u + k * 0.062 * t, 0.735 + 0.034 * Math.sin((j / 6) * 2 * PI) + 0.01 * t),
            1.5 * e
          ]),
          [0, 0.4, 0.75, 1].map((t, j) => [
            ...at(u + k * (0.018 * t + 0.012 * Math.sin(t * 5)), 0.73 - 0.13 * t),
            [1.7, 2.4, 1.8, 0.4][j] * e
          ])
        );
      if (i === knots.length - 1) return;
      const z = knots[i + 1],
        sag = t => 0.73 - 0.15 * Math.sin(t * PI);
      // the swag: a cord thick in its middle, dressed with leaves
      const cord = [...Array(11)].map((_, j) => [...at(mix(u, z, j / 10), sag(j / 10)), (1 + 2.4 * Math.sin((j / 10) * PI)) * e]);
      cut.push(cord);
      for (let j = 0; j < 8; j++)
        for (const k of [-1, 1]) {
          const t = (j + 0.7) / 8.4,
            b = Math.sin(t * PI),
            d = t < 0.5 ? 1 : -1, // they look at the flower in the middle
            q = at(mix(u, z, t), sag(t) + k * 0.004),
            w = at(mix(u, z, t + d * 0.085), sag(t + d * 0.085) + k * (0.018 + 0.03 * b));
          gold.push([
            [q[0], q[1], 0.8],
            [mix(q[0], w[0], 0.42), mix(q[1], w[1], 0.42) - k * 1.6, (2.6 + 3.4 * b) * e],
            [mix(q[0], w[0], 0.76), mix(q[1], w[1], 0.76) - k * 0.8, (1.7 + 2 * b) * e],
            [w[0], w[1], 0.4]
          ]);
        }
    });
    const flowers = knots
      .slice(0, -1)
      .map((u, i) => {
        const m = (u + knots[i + 1]) / 2,
          e = Math.cos((m * PI) / 2),
          [x, y] = at(m, 0.578),
          P = (r, k) =>
            path(
              [...Array(31)].map((_, j) => {
                const a = (j / 30) * 2 * PI,
                  z = r * (1 - 0.24 * Math.pow(Math.abs(Math.cos(a * 2.5)), 2.4));
                return [x + k + Math.cos(a) * z * (0.35 + 0.65 * e), y + k + Math.sin(a) * z];
              })
            );
        return F(P(15, 2), SV.cn) + F(P(14, 0), SV.c) + F(P(10, -1.2), SV.cj) + F(P(4.4, 0), VM.c) + F(P(2, -0.8), VM.cl);
      })
      .join('');
    // ---- the frieze above the rim: volutes that answer each other, between two threads
    const waves = [];
    for (let i = 0; i < 13; i++) {
      const u = -0.93 + (1.86 * i) / 12,
        e = 0.3 + 0.7 * Math.cos((u * PI) / 2),
        [x, y] = at(u, 0.158),
        k = u < 0 ? 1 : -1;
      waves.push(
        volute(x, y, 16, k > 0 ? PI : 0, k * 1.25, 1.7).map(p => [x + (p[0] - x) * e, p[1], p[2]]),
        [
          [...at(u - 0.05 * k, 0.128), 0.5],
          [...at(u + 0.03 * k, 0.122), 1.9],
          [...at(u + 0.09 * k, 0.16), 0.5]
        ]
      );
    }
    const thread = v => row(v, -0.985, 0.985).map(p => [p[0], p[1], 1.5]);
    // the light: one long stroke on the side of the moon, sharp, and what answers it on the other
    const shine =
      F(
        rise(
          v => -0.735 + 0.05 * v,
          v => -0.735 + 0.05 * v + 0.066 * Math.pow(Math.sin(clamp((v - 0.26) / 0.62) * PI), 0.4),
          0.26,
          0.88
        ),
        SV.cl
      ) +
      F(
        rise(-0.63, v => -0.63 + 0.018 * Math.sin(clamp((v - 0.32) / 0.42) * PI), 0.32, 0.74),
        SV.cl,
        0.9
      ) +
      F(
        rise(
          v => 0.9 - 0.05 * v,
          v => 0.925 - 0.05 * v,
          0.2,
          0.62
        ),
        AM.cj,
        0.85
      );
    const dome = piece({ P: body, open: body.map((_, i) => i > left.length + right.length - 2) }, SV, {
      w: 4,
      moon: 6,
      warm: 8,
      as: 'metal',
      under,
      over:
        flames +
        relief([thread(0.108), thread(0.206), thread(0.79), thread(0.815)], SV, { z: 0.8 }) +
        relief(waves, SV, { z: 0.8 }) +
        relief(gold, SV, { z: 0.8 }) +
        relief(cut, SV) +
        flowers +
        shine
    });
    // ---- the rim: a torus of gadroons between two threads of vermeil
    const lip = (v0, r) => row(v0, -1, 1, 30).map(p => [X0 + (p[0] - X0) * 1.035, p[1], r]),
      T = along(lip(0.022, 17)),
      gad = (a, b, k0, k1) =>
        [...Array(38)]
          .map((_, i) => {
            const t = i / 38,
              d = 1 / 38;
            return path([
              T.at(t + d * a, k0),
              T.at(t + d * (a + 0.12), 0),
              T.at(t + d * (a + 0.3), k1),
              T.at(t + d * (b + 0.3), k1),
              T.at(t + d * (b + 0.12), 0),
              T.at(t + d * b, k0)
            ]);
          })
          .join('');
    const rimPiece =
      tube(T, SV, {
        side: 1,
        w: 4.4,
        moon: 3,
        warm: 4,
        streak: 0,
        over: F(gad(0.62, 0.86, -1.1, 1.1), SV.cn, 0.9) + F(gad(0.1, 0.4, -0.84, 0.7), SV.cj) + F(gad(0.16, 0.28, -0.7, 0.1), SV.cl)
      }) +
      tube(lip(-0.02, 5.4), VM, { side: 1, w: 3.4, moon: 2, warm: 2.4, streak: 0 }) +
      tube(lip(0.072, 4.2), VM, { side: 1, w: 3, moon: 1.8, warm: 2, streak: 0 }) +
      beads(row(0.09, -0.98, 0.98, 40), SV, 4.6);
    // ---- the knob: turned, out of a rose of leaves laid on the top of the dome
    const turned = (L, M, o = {}) =>
      metal([...L.map(q => [X0 - q[0], q[1], q[2] || 0]), ...[...L].reverse().map(q => [X0 + q[0], q[1], q[2] || 0])], M, {
        dir: PI / 2,
        side: -1,
        w: 3.8,
        moon: 3,
        warm: 4,
        ...o
      });
    const ring = (y, r, w = 4) =>
      tube(
        [
          [X0 - r, y - 2, w],
          [X0 - r * 0.6, y + 2, w * 1.05],
          [X0, y + 4, w * 1.1],
          [X0 + r * 0.6, y + 2, w * 1.05],
          [X0 + r, y - 2, w]
        ],
        VM,
        { side: 1, w: 3.2, moon: 1.8, warm: 2, streak: 0 }
      );
    let rose = '';
    for (const k of [-3, 3, -2, 2, -1, 1, 0]) {
      const a = (k / 3.4) * (PI / 2),
        x = X0 + Math.sin(a) * 30,
        X = X0 + Math.sin(a) * 104,
        y = 196,
        Y = 206 + Math.cos(a) * 34;
      rose += K.acanthus(
        [
          [x, y, 5],
          [mix(x, X, 0.5), mix(y, Y, 0.3), 14],
          [X, Y, 4]
        ],
        SV,
        { n: 3, z: 0.6, w: 2.8, moon: 2, warm: 2 }
      );
    }
    const knob =
      rose +
      turned(
        [
          [46, 206, 1],
          [44, 194],
          [24, 184],
          [16, 166],
          [15, 150, 1]
        ],
        SV
      ) +
      turned(
        [
          [16, 146, 1],
          [34, 132],
          [46, 108],
          [44, 84],
          [30, 66],
          [16, 58, 1]
        ],
        SV,
        {
          over:
            F(
              flat([
                [X0 - 30, 78, 1],
                [X0 - 20, 70],
                [X0 - 14, 96],
                [X0 - 18, 124, 1],
                [X0 - 34, 110]
              ]),
              SV.cl
            ) +
            F(
              flat([
                [X0 + 22, 84, 1],
                [X0 + 34, 92],
                [X0 + 30, 116, 1],
                [X0 + 22, 108]
              ]),
              AM.c,
              0.85
            ) +
            relief(
              [-0.6, 0, 0.6].map(k => [
                [X0 + k * 26, 66, 0.6],
                [X0 + k * 46, 98, 1.8],
                [X0 + k * 30, 138, 0.6]
              ]),
              SV,
              { z: 0.7 }
            )
        }
      ) +
      ring(192, 36, 4.6) +
      ring(150, 19, 4) +
      ring(60, 18, 3.8) +
      ball(X0, 38, 17, VM, { w: 3.6, moon: 2.4, warm: 2.6 });
    // the shadow of the rose on the dome
    return (
      dome +
      F(path([...Array(25)].map((_, i) => [X0 + Math.cos((i / 24) * 2 * PI) * 112, 218 + Math.sin((i / 24) * 2 * PI) * 30])), SV.cn, 0.34) +
      knob +
      rimPiece
    );
  };
  // ---------- the table fork, its four tines up: 160 x 620
  const fork = () => {
    const X = 80,
      s = p => [X + p[0], p[1], p[2] || 0],
      side = [
        [-64, 60],
        [-65, 110],
        [-60, 180],
        [-46, 238],
        [-16, 272],
        [-10, 330],
        [-11, 410],
        [-21, 506],
        [-27, 566],
        [-20, 602],
        [0, 612, 1]
      ],
      mirror = side
        .slice(0, -1)
        .map(p => [-p[0], p[1], p[2] || 0])
        .reverse(),
      // between two tines, from the right to the left; then the next point
      tips = [58, 19, -19, -58],
      gaps = [38, 0, -38].flatMap((x, i) => [
        [x + 10, 50],
        [x + 8, 130],
        [x, 150],
        [x - 8, 130],
        [x - 10, 50],
        [tips[i + 1], 4, 1]
      ]);
    const P = [...side, ...mirror, [58, 4, 1], ...gaps].map(s);
    const tines = [-54, -18, 18, 54]
      .map(x =>
        ribbon([
          [X + x * 1.04, 16, 0.4],
          [X + x * 1.02 - 4, 60, 2.4],
          [X + x * 1.02 - 4, 128, 2.6],
          [X + x * 0.86 - 4, 176, 0.6]
        ])
      )
      .join('');
    return (
      metal(P, SV, {
        dir: PI / 2,
        side: -1,
        w: 5,
        moon: 4,
        warm: 4,
        over:
          F(tines, SV.cl) +
          F(
            [-54, -18, 18, 54]
              .map(x =>
                ribbon([
                  [X + x * 1.04 + 3, 18, 0.4],
                  [X + x * 1.02 + 7, 70, 2.6],
                  [X + x * 1.02 + 7, 140, 2.8],
                  [X + x * 0.8 + 8, 190, 0.6]
                ])
              )
              .join(''),
            SV.co
          ) +
          F(
            flat([
              [X - 34, 168, 1],
              [X, 160],
              [X + 34, 168, 1],
              [X + 28, 214],
              [X, 248, 1],
              [X - 28, 214]
            ]),
            SV.co,
            0.5
          )
      }) +
      K.acanthus(
        [
          [X, 262, 5],
          [X, 226, 17],
          [X, 172, 3]
        ],
        VM,
        { n: 3, z: 0.6, w: 3, moon: 2, warm: 2 }
      ) +
      K.scroll(
        [
          [X, 330, 4],
          [X - 1, 400, 4],
          [X, 470, 4],
          [X, 528, 4]
        ],
        SV,
        { n: 4, r: 5, end: 10, w: 1.9 }
      ) +
      K.shell((a, r) => [X + Math.sin(mix(-1.5, 1.5, a)) * 25 * r, 566 + Math.cos(mix(-1.5, 1.5, a)) * 40 * r], 6, VM, {
        w: 3.4,
        moon: 2,
        warm: 2,
        rings: [0.84]
      }) +
      tube(
        [
          [X - 15, 288, 5],
          [X, 292, 5.6],
          [X + 15, 288, 5]
        ],
        VM,
        { side: -1, w: 3.4, moon: 2, warm: 2, streak: 0 }
      )
    );
  };
  // ---------- the dish: porcelain as wide as he is tall, seen from the edge of the table: 860 x 190
  const dish = () => {
    const PO = MAT.PO || { c: '#dfe2f3', cj: '#ffffff', co: '#a5acd6', cn: '#666ca6', cl: '#ffffff', fr: SV.fr, t: SV.t },
      BL = K.art ? '#33466f' : '#3a4fa0',
      q = (r, a, dy = 0) => [430 + Math.cos(a) * 418 * r, 84 + dy + Math.sin(a) * 76 * r],
      ell = (r, dy = 0, n = 72) => [...Array(n)].map((_, i) => q(r, (i / n) * 2 * PI, dy)),
      band = (a, b, c, op) => F(path(ell(a)) + path(ell(b).reverse()), c, op),
      open = P => ({ P, open: P.map(() => false) });
    let blue = '',
      pale = '';
    const n = 32;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * PI,
        z = PI / n;
      blue +=
        i % 2
          ? flat([[...q(0.75, a), 1], q(0.82, a - 0.55 * z), [...q(0.93, a), 1], q(0.82, a + 0.55 * z)])
          : flat([
              [...q(0.77, a - 0.8 * z), 1],
              q(0.83, a),
              [...q(0.77, a + 0.8 * z), 1],
              q(0.87, a + 0.2 * z),
              [...q(0.94, a), 1],
              q(0.87, a - 0.2 * z)
            ]);
      pale += circle(...q(0.72, a + z), 3.4, BL);
    }
    return (
      piece(
        open(ell(1, 18)),
        { ...PO, c: PO.co },
        {
          w: 4.4,
          moon: 0,
          warm: 5,
          as: 'metal',
          shade: [
            [
              [470, 60, 1],
              [860, 60, 1],
              [860, 190, 1],
              [520, 190, 1]
            ]
          ]
        }
      ) +
      piece(open(ell(1)), PO, {
        w: 4,
        moon: 4,
        warm: 5,
        as: 'metal',
        over:
          F(path([...ell(1).slice(26, 60), ...ell(0.72).slice(26, 60).reverse()]), PO.cj) +
          F(path([...ell(1).slice(0, 18), ...ell(0.7).slice(0, 18).reverse()]), PO.co, 0.7) +
          F(blue, BL) +
          pale +
          band(0.995, 0.965, VM.c) +
          F(path(ell(0.68, -2)), PO.co) +
          F(path(ell(0.665, 3)), PO.c) +
          band(0.68, 0.664, VM.c, 0.9) +
          F(
            flat([
              [190, 84, 1],
              [260, 54],
              [420, 44, 1],
              [330, 66],
              [250, 96, 1]
            ]),
            PO.cj
          ) +
          F(
            flat([
              [560, 122, 1],
              [660, 104],
              [690, 84, 1],
              [670, 116],
              [600, 130, 1]
            ]),
            AM.cj,
            0.6
          )
      })
    );
  };
  return { cloche, fork, dish };
};
