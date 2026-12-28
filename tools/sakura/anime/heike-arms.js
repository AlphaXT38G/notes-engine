// Heike's arms. Far: what is left of a sleeve, and out of it the limb of the crab, an anchor's chain wound round it, that carries the
// great pincer (heike-claw.js). Near: a sleeve of mail, a forearm of iron splints, a gauntlet that holds a war fan of iron: black, a red
// sun on it. On each shoulder a great shield of laced boards (chains, hung from the arm). The hand is told from the wrist: u to the
// fingers, v across, the thumb on the side v < 0. handN: rest: the fan open; grip: the fan shut, a club; fist; open.
const { J } = require('./heike-joints.js'),
  PI = Math.PI;
const PTS = {
  sodeS: [
    [366, 484],
    [326, 606],
    [300, 730]
  ],
  sodeN: [
    [794, 478],
    [850, 614],
    [884, 758]
  ],
  chainS: [
    [282, 676],
    [288, 760],
    [284, 840],
    [288, 908]
  ]
};
const PALM = 56, // how far from the wrist the fan is held
  TILT = (62 * PI) / 180; // its axis, from the line of the forearm, on the side of the thumb
module.exports = K => {
  const { MAT, F, mix, path, line, ribbon, piece, panel, metal, barnacles, coral, limb, wrap, frame } = K,
    { along, grains, claw, link, tube } = K,
    { LQ, LF, VE, SE, BO, GO, GW, RU, TR, IR, BA, PN } = MAT,
    p = {};
  // rings of mail in rows on a limb
  const mail = (f, u0, u1, r = 10) => {
    let a = '',
      b = '';
    const n = Math.round((u1 - u0) / (r * 0.95));
    for (let i = 0; i <= n; i++) {
      const u = mix(u0, u1, i / n),
        m = 8;
      for (let j = 0; j <= m; j++) {
        const k = (j + (i % 2) * 0.5) / m,
          [x, y] = f.at ? f.at(u, k) : f(u, (k - 0.5) * 150),
          t = f.dir + PI / 2;
        const A = [...Array(7)].map((_, q) => {
          const z = t - 1.5 + (q / 6) * 3;
          return [x + Math.cos(z) * r * 0.5, y + Math.sin(z) * r * 0.5, 1.5 * Math.sin((PI * (q + 0.7)) / 7.4)];
        });
        if (k < 0.5) a += ribbon(A);
        else b += ribbon(A);
      }
    }
    return F(a, IR.cj) + F(b, IR.c);
  };
  // ---------- the far arm
  const [A, B] = J.sword,
    up = limb(A, B, {
      ra: 58,
      rb: 50,
      front: [
        [0, -58],
        [80, -56],
        [150, -46],
        [213, -48]
      ],
      back: [
        [0, 58],
        [80, 58],
        [150, 48],
        [213, 50]
      ]
    }),
    torn = [...Array(9)].map((_, i) => up.at(104 + (i % 2 ? 22 : -8) + 8 * Math.sin(i * 2), i / 8));
  p.upperS =
    piece(up.O, PN, {
      as: 'claw',
      w: 6,
      moon: 7,
      warm: 5,
      lit: [up.band(-60, 270, -0.1, 0.36)],
      shade: [up.band(-60, 270, 0.66, 1.1)],
      over:
        F(path([up.at(-70, -0.4), ...torn, up.at(-70, 1.4)]), TR.c) +
        F(path([up.at(-70, 0.62), up.at(60, 0.62), ...torn.slice(5), up.at(-70, 1.4)]), TR.co) +
        F(ribbon(torn.map(q => [...q, 3])), LQ.cn) +
        F(
          [0.1, 0.34, 0.56]
            .map((k, i) =>
              ribbon([
                [...up.at(104, k), 1.8],
                [...up.at(126 + i * 6, k + 0.03), 1.6],
                [...up.at(146 + i * 9, k), 0.4]
              ])
            )
            .join(''),
          TR.cj
        ) +
        mail(up, -40, 84)
    }) +
    grains(
      [
        [150, 0.2, 6],
        [172, 0.34, 6],
        [190, 0.14, 7],
        [160, 0.5, 5]
      ].map(([u, k, r]) => [...up.at(u, k), r]),
      PN
    ) +
    // the anchor's chain, wound twice round it
    [
      [96, 16],
      [146, -10]
    ]
      .map(([u, d]) =>
        [0.02, 0.35, 0.67, 1].map((k, i) => {
          const [x, y] = up.at(u + (k - 0.5) * -34, k);
          return link(x, y, up.dir + PI / 2 + 0.24, 40, 24, RU, i % 2 ? 0 : 1);
        })
      )
      .flat()
      .join('');
  // what joins that arm to his trunk: mail and cloth, seen only when he turns away from us
  p.yoke = piece(
    [
      [330, 510],
      [372, 474],
      [440, 480],
      [500, 516, 1],
      [500, 640, 1],
      [440, 636],
      [376, 612],
      [334, 566]
    ],
    TR,
    {
      as: 'cloth',
      w: 5.4,
      shade: [
        [
          [320, 570, 1],
          [400, 588],
          [510, 596, 1],
          [510, 660, 1],
          [320, 660, 1]
        ]
      ],
      over: mail(frame([360, 556], [500, 566]), -20, 130)
    }
  );
  // what is left of it, that hangs and rings
  const C = PTS.chainS;
  p.chainS = [...Array(8)]
    .map((_, i) => {
      const t = i / 7.2,
        n = C.length - 1,
        j = Math.min(n - 1, Math.floor(t * n)),
        q = t * n - j,
        a = C[j],
        b = C[j + 1];
      return link(mix(a[0], b[0], q), mix(a[1], b[1], q) + 6, Math.atan2(b[1] - a[1], b[0] - a[0]), 40, 24, RU, i % 2);
    })
    .join('');

  // ---------- the shields of the shoulders: a black plate at the top, gilded, six rows under it
  const shield = (P, a, b, rows, o = {}) => {
    const [A, B, C] = P,
      x = C[0] - A[0],
      y = C[1] - A[1],
      l = Math.hypot(x, y),
      at = (u, v) => {
        const q = u < 0.5 ? [mix(A[0], B[0], u * 2), mix(A[1], B[1], u * 2)] : [mix(B[0], C[0], u * 2 - 1), mix(B[1], C[1], u * 2 - 1)],
          w = mix(a, b, Math.pow(Math.max(0, u), 0.7)) * (v * 2 - 1);
        return [q[0] + (y / l) * w, q[1] - (x / l) * w - 16 * Math.sin(PI * v) * (1 - 0.7 * u)];
      };
    const cap = [
      [...at(-0.13, 0.04), 1],
      at(-0.15, 0.5),
      [...at(-0.13, 0.96), 1],
      [...at(0.02, 1.03), 1],
      at(0.04, 0.5),
      [...at(0.02, -0.03), 1]
    ];
    return (
      panel(at, rows, { cords: 13, root: 1, ...o }) +
      piece(cap, LQ, {
        as: 'metal',
        w: 5,
        moon: 5,
        warm: 5,
        lit: [
          [
            [...at(-0.2, 0), 1],
            [...at(-0.2, 0.5), 1],
            [...at(0.1, 0.4), 1],
            [...at(0.1, -0.1), 1]
          ]
        ],
        over:
          F(ribbon([0.05, 0.27, 0.5, 0.73, 0.95].map(v => [...at(-0.108, v), 3])), GO.c) +
          F(ribbon([0.02, 0.27, 0.5, 0.73, 0.98].map(v => [...at(0.004, v), 3])), GO.c) +
          grains(
            [0.24, 0.5, 0.76].map(v => [...at(-0.05, v), 6]),
            GO
          )
      })
    );
  };
  const S6 = [BO, VE, VE, VE, SE, SE],
    dim = M => ({ ...M, c: K.blend(M.c, M.co, 0.4), cj: K.blend(M.cj, M.c, 0.5) });
  p.sodeS = shield(PTS.sodeS, 78, 86, S6.map(dim), {
    seed: 51,
    broken: [
      [1, 0.14, 0.34],
      [4, 0.5, 0.74]
    ]
  });
  p.sodeN =
    shield(PTS.sodeN, 94, 108, S6, {
      seed: 57,
      broken: [
        [2, 0.6, 0.82],
        [4, 0.1, 0.26],
        [5, 0.44, 0.56],
        [1, 0.3, 0.38]
      ]
    }) +
    barnacles([
      [950, 710, 20],
      [972, 686, 15],
      [968, 732, 13],
      [932, 732, 12],
      [944, 684, 10]
    ]) +
    coral(846, 490, -0.9, 34, 3, { seed: 5, w: 7 });

  // ---------- the near arm
  const [Na, Nb, Nc] = J.near,
    un = limb(Na, Nb, {
      ra: 54,
      rb: 40,
      front: [
        [0, -54],
        [90, -54],
        [206, -40]
      ],
      back: [
        [0, 54],
        [90, 54],
        [206, 40]
      ]
    });
  p.upperN = piece(un.O, TR, {
    as: 'cloth',
    w: 6,
    moon: 6,
    warm: 6,
    lit: [un.band(-60, 250, -0.1, 0.32)],
    shade: [un.band(-60, 250, 0.66, 1.1)],
    over: mail(un, 40, 200)
  });
  const lo = limb(Nb, Nc, {
      ra: 40,
      rb: 28,
      front: [
        [0, -40],
        [70, -44],
        [140, -34],
        [191, -28]
      ],
      back: [
        [0, 40],
        [70, 44],
        [140, 34],
        [191, 28]
      ]
    }),
    len = lo.len;
  const splint = (k0, k1, u0, u1) => {
    const e = (u, k) => lo.at(u, k),
      n = 7,
      P = [
        ...[...Array(n)].map((_, i) => [...e(mix(u0, u1, i / (n - 1)), k0 + 0.02), i === 0 || i === n - 1 ? 1 : 0]),
        ...[...Array(n)].map((_, i) => [...e(mix(u1, u0, i / (n - 1)), k1 - 0.02), i === 0 || i === n - 1 ? 1 : 0])
      ];
    return piece(P, LQ, {
      as: 'metal',
      w: 3.8,
      moon: 3,
      warm: 3,
      lit: [lo.band(u0 - 10, u1 + 10, k0, mix(k0, k1, 0.45))],
      over: F(ribbon([...Array(6)].map((_, i) => [...e(mix(u0 + 8, u1 - 8, i / 5), mix(k0, k1, 0.24)), 1.6])), LQ.cl, 0.8)
    });
  };
  p.foreN =
    piece(lo.O, TR, {
      as: 'cloth',
      w: 6,
      moon: 5,
      warm: 5,
      shade: [lo.band(-50, 230, 0.64, 1.1)],
      over: mail(lo, 0, len)
    }) +
    splint(0.04, 0.27, 40, len - 22) +
    splint(0.32, 0.55, 34, len - 18) +
    splint(0.6, 0.83, 40, len - 22) +
    wrap(lo, 62, 11, BA, { bulge: 6, k0: -0.08, k1: 1.08, w: 3.6 }) +
    wrap(lo, len - 40, 11, BA, { bulge: 5, k0: -0.08, k1: 1.08, w: 3.6 }) +
    wrap(lo, len - 14, 16, GO, { bulge: 5, k0: -0.16, k1: 1.16, w: 4 }) +
    // the elbow: a round cup of iron
    metal(
      lo.L([
        [-38, 8],
        [-22, -26],
        [10, -32],
        [34, -8],
        [30, 26],
        [2, 38],
        [-26, 32]
      ]),
      RU,
      { w: 4.8, moon: 5, warm: 4 }
    ) +
    grains([[...lo(0, 2), 8]], GO);

  // ---------- the hand
  const f = (u, v) => lo(len + u, v),
    G = L => L.map(q => [...f(q[0], q[1]), ...q.slice(2)]),
    finger = P =>
      tube(G(P), LF, {
        w: 4,
        moon: 3.4,
        warm: 3,
        fine: 1,
        as: 'finger',
        over: F(
          [0.3, 0.62]
            .map(t => {
              const Q = along(G(P));
              return ribbon([
                [...Q.at(t, -1.1), 1.6],
                [...Q.at(t + 0.05, 0), 1.8],
                [...Q.at(t, 1.1), 1.6]
              ]);
            })
            .join(''),
          LF.t
        )
      });
  const back = () =>
    piece(
      G([
        [-18, -24, 2],
        [-20, 0, 2],
        [-18, 24, 0],
        [6, 34],
        [40, 36],
        [58, 30, 1],
        [62, 0],
        [56, -32, 1],
        [34, -36],
        [4, -32]
      ]),
      LQ,
      {
        as: 'metal',
        w: 5.4,
        moon: 6,
        warm: 5,
        lit: [
          G([
            [-20, -40, 1],
            [60, -44, 1],
            [58, -10],
            [20, -8],
            [-20, -6, 1]
          ])
        ],
        shade: [
          G([
            [-20, 16, 1],
            [30, 20],
            [66, 16, 1],
            [66, 50, 1],
            [-20, 50, 1]
          ])
        ],
        over:
          F(
            ribbon(
              line(
                G([
                  [-8, -26],
                  [30, -29],
                  [50, -26],
                  [54, 0],
                  [51, 24],
                  [30, 29],
                  [-8, 24]
                ])
              ).map(q => [q[0], q[1], 2.2])
            ),
            GO.c
          ) + grains([[...f(22, -2), 11]], GO)
      }
    );
  const shut = () =>
    [27, 9.4, -8.4, -26]
      .map((v, i) =>
        finger([
          [44, v, 10],
          [62, v * 1.04, 11],
          [80, v, 10],
          [88, v - 2, 6]
        ])
      )
      .join('');
  const thumb = open =>
    finger(
      open
        ? [
            [8, -24, 11],
            [28, -46, 11.4],
            [46, -64, 9.6],
            [62, -78, 6]
          ]
        : [
            [8, -24, 11],
            [32, -42, 11.6],
            [56, -40, 10],
            [72, -24, 7]
          ]
    );
  // the frame of what is held: r away from the hand, along its axis
  const [hx, hy] = f(PALM, 0),
    axis = lo.dir + TILT, // towards the thumb
    held = (r, a) => [hx + Math.cos(axis + a) * r, hy + Math.sin(axis + a) * r];
  const club = K.fan.shut(held);
  p.handN = K.fan.open(held) + thumb(0) + shut() + back();
  p.handNGrip = club + thumb(0) + shut() + back();
  p.handNFist = thumb(0) + shut() + back();
  p.handNOpen =
    thumb(1) +
    [
      [24, 0.34, 66],
      [9, 0.12, 80],
      [-7, -0.08, 84],
      [-24, -0.3, 74]
    ]
      .map(([v, a, l]) =>
        finger(
          [0, 0.4, 0.75, 1].map((q, i) => [44 + Math.cos(a - 0.2 * q) * l * q, v + Math.sin(a - 0.2 * q) * l * q, [10.6, 10.4, 8.6, 5][i]])
        )
      )
      .join('') +
    back();
  return p;
};

// ---------- the war fan. at(r, a): r from the hand along its axis, a the turn from it
const fan = K => {
  const { MAT, F, mix, path, piece, ribbon, metal, along } = K,
    { LQ, IR, GO, GW, BA, RU } = MAT;
  const open = (at, o = {}) => {
    const R = o.r || 206,
      W = o.spread || 0.86,
      n = 9,
      r0 = R * 0.36;
    // its leaf: folds, a bite gone from its edge
    const edge = i => R * (i === 13 || i === 14 ? 0.86 : i === 15 ? 0.93 : 1) * (i % 2 ? 0.985 : 1),
      N = n * 2,
      a = i => mix(-W, W, i / N);
    const P = [...[...Array(N + 1)].map((_, i) => at(edge(i), a(i))), ...[...Array(N + 1)].map((_, i) => at(r0, a(N - i)))];
    const wedge = (i, r1, r2) => path([at(r1, a(i)), at(r2, a(i)), at(r2, a(i + 1)), at(r1, a(i + 1))]);
    const sun = [...Array(24)].map((_, i) => {
      const t = (i / 24) * 2 * Math.PI,
        x = R * 0.69 + Math.cos(t) * R * 0.235,
        y = Math.sin(t) * R * 0.235;
      return at(Math.hypot(x, y), Math.atan2(y, x));
    });
    const rib = (q, w, M) =>
      F(
        ribbon([
          [...at(-14, q), w * 1.3],
          [...at(R * 0.4, q), w],
          [...at(R * 0.97, q), w * 0.7]
        ]),
        M
      );
    const id = 'hkf' + ++nb;
    return (
      piece({ P, open: P.map(() => false) }, LQ, {
        as: 'fan',
        w: 5,
        moon: 5,
        warm: 5,
        over:
          F([...Array(n)].map((_, i) => wedge(i * 2, 0, R * 1.1)).join(''), LQ.cj) +
          F([...Array(n)].map((_, i) => wedge(i * 2 + 1, 0, R * 1.1)).join(''), LQ.co) +
          `<clipPath id="${id}"><path d="${path(sun)}"/></clipPath><g clip-path="url(#${id})">` +
          F(path(sun), BA.c) +
          F([...Array(n)].map((_, i) => wedge(i * 2, 0, R * 1.1)).join(''), BA.cj) +
          '</g>' +
          F(ribbon([...sun, sun[0]].map(q => [...q, 2])), GO.c) +
          F(ribbon([...Array(N + 1)].map((_, i) => [...at(edge(i) - 7, a(i)), 3])), GO.c) +
          F(ribbon([...Array(N + 1)].map((_, i) => [...at(r0 + 6, a(i)), 2.4])), GW.c)
      }) +
      [...Array(n + 1)].map((_, i) => rib(a(i * 2), 3.4, LQ.t) + rib(a(i * 2), 1.7, IR.cj)).join('') +
      // the two guards of iron
      [-W - 0.02, W + 0.02]
        .map(q =>
          metal(
            [
              [...at(-18, q), 1],
              at(20, q - 0.32),
              at(R * 0.5, q - 0.05),
              [...at(R * 1.03, q - 0.04), 1],
              [...at(R * 1.03, q + 0.04), 1],
              at(R * 0.5, q + 0.05),
              at(20, q + 0.32)
            ],
            RU,
            { w: 4.4, moon: 3.4, warm: 3 }
          )
        )
        .join('') +
      metal(K.oval(...at(0, 0), 11), GO, { w: 4, moon: 2, warm: 2, streak: 0 })
    );
  };
  const shut = at =>
    metal(
      [
        [...at(-44, 0.12), 1],
        at(40, 0.4),
        at(150, 0.12),
        [...at(236, 0.066), 1],
        [...at(236, -0.066), 1],
        at(150, -0.12),
        at(40, -0.4),
        [...at(-44, -0.12), 1]
      ],
      RU,
      { w: 5, moon: 5, warm: 5 }
    ) +
    F(
      [0.042, 0, -0.042]
        .map(q =>
          ribbon([
            [...at(40, q * 3.4), 1.6],
            [...at(206, q * 0.8), 1.3]
          ])
        )
        .join(''),
      LQ.cn
    ) +
    metal(
      [
        [...at(206, 0.09), 1],
        [...at(242, 0.078), 1],
        [...at(242, -0.078), 1],
        [...at(206, -0.09), 1]
      ],
      GO,
      { w: 4, moon: 3, warm: 3 }
    );
  return { open, shut };
};
let nb = 0;
// where the near hand holds
const held = (([, a, b]) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) / PALM;
  return [b[0] + (b[0] - a[0]) / l, b[1] + (b[1] - a[1]) / l];
})(J.near);
Object.assign(module.exports, { PTS, PALM, TILT, fan, held });
