// Utsubo's arms: thin braided vines under long leaves. A leaf folded over the shoulder; another rolled round the forearm, open at the
// wrist like the mouth of a sleeve; under it hangs the sleeve itself, one long leaf (a chain). The hands are two traps, long and thin as
// a dancer's: the upper jaw longer, as fingers held together, the lower one as a thumb, and lashes along both.
// S: her right arm (far); N: her left one (near). Hands in the frame of the wrist: u to the tips, v across, the longer jaw on the side
// v < 0.
const { J } = require('./utsubo-joints.js'),
  PI = Math.PI;
const HANG = -3 / 7; // the stiffness of what hangs straight down whatever its bone does (simBody, ../duel/fight/body.js)
// a point told from the elbow, along the forearm (u) and across it (v)
const at = ([, B, C], u, v) => {
  const l = Math.hypot(C[0] - B[0], C[1] - B[1]),
    x = (C[0] - B[0]) / l,
    y = (C[1] - B[1]) / l;
  return [B[0] + x * u - y * v, B[1] + y * u + x * v];
};
const PTS = Object.fromEntries(
  [
    ['S', J.sword],
    ['N', J.near]
  ].map(([k, L]) => {
    const [x, y] = at(L, 128, 6);
    return [
      'sleeve' + k,
      [
        [x, y],
        [x + 4, y + 130],
        [x - 2, y + 256],
        [x - 12, y + 376]
      ]
    ];
  })
);

module.exports = K => {
  const { MAT, mix, piece, along, twist, vine, leaf, lashes, drop, F, ribbon } = K,
    { IV, BK, BD, JA, JD, PL, PD, TH } = MAT,
    p = {};
  const G = (f, L) => L.map(q => [...f(q[0], q[1]), ...q.slice(2)]);
  const arm = (k, [A, B, C], near) => {
    const M = near ? BK : BD,
      O = near ? JA : JD,
      N = near ? PL : PD,
      mats = near ? [BK, IV, BK] : [BD, BK, BD];
    const up = twist(A, B, M, {
      ra: 31,
      rb: 24,
      n: 3,
      turns: 0.5,
      phase: near ? 0.3 : 1.1,
      mats,
      k: 0.6,
      grain: 2,
      front: [
        [0, -31],
        [110, -27],
        [220, -24]
      ],
      back: [
        [0, 31],
        [110, 28],
        [220, 24]
      ]
    });
    const lo = twist(B, C, M, {
      ra: 25,
      rb: 15,
      n: 3,
      turns: 0.5,
      phase: near ? 1.7 : 2.5,
      mats,
      k: 0.6,
      grain: 2,
      front: [
        [0, -25],
        [100, -21],
        [200, -15]
      ],
      back: [
        [0, 25],
        [100, 21],
        [200, 15]
      ]
    });
    p['upper' + k] = up.svg;
    // the leaf of the shoulder: its rib follows the arm, its point leaves it, turned up
    p['shoulder' + k] = leaf(
      G(up, [
        [-66, 12, 3],
        [-58, 9, 28],
        [-30, 4, 48],
        [20, -2, 56],
        [90, -4, 50],
        [150, 2, 31],
        [216, 20, 0.5]
      ]),
      O,
      N,
      {
        veins: 9,
        wave: [0.04, 6],
        turns: [
          [0.42, 0.97, -1, 0.5],
          [0.2, 0.62, 1, 0.32]
        ],
        w: 5.4,
        moon: 7,
        warm: 5.4,
        rib: 4
      }
    );
    // the rolled leaf: narrow at the elbow, open at the wrist; its mouth shows the plum inside
    const E = [
      [-34, 0],
      [-26, -26],
      [20, -34],
      [80, -38],
      [140, -50],
      [184, -72, 1],
      [196, -40],
      [192, -8],
      [203, 14, 1],
      [193, 34],
      [178, 74, 1],
      [136, 52],
      [80, 40],
      [20, 35],
      [-26, 25]
    ];
    const veins = [-0.72, -0.36, 0, 0.36, 0.72].map(v =>
      [...Array(12)].map((_, i) => {
        const t = i / 11;
        return [...lo(mix(-22, 182, t), v * mix(24, 66, t * t)), mix(2.4, 1, t)];
      })
    );
    const twigs = (v, s) =>
      [...Array(6)].map((_, i) => {
        const u = 10 + i * 28;
        return [0, 0.5, 1].map(q => [...lo(u + 26 * q, (v + s * 0.3 * q) * mix(26, 58, (u / 190) ** 2)), 1.2 * (1 - q * 0.7)]);
      });
    const mouth = [
      [184, -72, 1],
      [196, -40],
      [192, -8],
      [203, 14, 1],
      [193, 34],
      [178, 74, 1],
      [176, 40],
      [179, 14],
      [174, -10],
      [175, -40]
    ];
    p['fore' + k] =
      lo.svg +
      piece(G(lo, E), O, {
        lit: [
          G(lo, [
            [-40, -40, 1],
            [40, -44, 1],
            [190, -84, 1],
            [186, -44, 1],
            [100, -20],
            [-30, -10, 1]
          ])
        ],
        shade: [
          G(lo, [
            [-40, 6, 1],
            [60, 12],
            [190, 24, 1],
            [184, 90, 1],
            [-40, 50, 1]
          ])
        ],
        deep: [
          G(lo, [
            [-40, 22, 1],
            [80, 28],
            [180, 54, 1],
            [184, 90, 1],
            [-40, 50, 1]
          ]),
          G(lo, [
            [-50, -60, 1],
            [-12, -40, 1],
            [-4, 0],
            [-12, 40, 1],
            [-50, 60, 1]
          ])
        ],
        over:
          F(veins.map(ribbon).join(''), K.blend(O.cj, O.cl, 0.5), 0.9) +
          F([...twigs(-0.36, -1), ...twigs(0, -1), ...twigs(0, 1), ...twigs(0.36, 1)].map(ribbon).join(''), O.cj, 0.8),
        moon: 6,
        warm: 5,
        w: 5.2
      }) +
      piece(G(lo, mouth), N, {
        lit: [
          G(lo, [
            [186, -78, 1],
            [204, -40],
            [200, -10, 1],
            [186, -14],
            [184, -44, 1]
          ])
        ],
        shade: [
          G(lo, [
            [172, 20, 1],
            [190, 24],
            [204, 18, 1],
            [200, 60, 1],
            [170, 80, 1]
          ])
        ],
        w: 4.2,
        moon: 3,
        warm: 3
      });
    const hand = hands((u, v) => lo(lo.len + u, v), near);
    p['hand' + k] = hand(0.36);
    p[`hand${k}Fist`] = hand(0);
    p[`hand${k}Open`] = hand(1);
    // the sleeve hangs from the rolled leaf
    const [x, y] = PTS['sleeve' + k][0],
      fall = (dx, l, w) => [
        [x + dx * 0.1, y - 26, w * 0.3],
        [x + dx * 0.3, y + l * 0.16, w * 0.78],
        [x + dx * 0.6, y + l * 0.42, w],
        [x + dx * 0.8, y + l * 0.68, w * 0.8],
        [x + dx * 0.9, y + l * 0.88, w * 0.36],
        [x + dx, y + l, 0.5]
      ];
    p['sleeve' + k] =
      leaf(fall(34, 330, 40), near ? JD : { ...JD, c: JD.co, cj: JD.c }, PD, {
        root: 1,
        veins: 9,
        turns: [[0.3, 0.8, -1, 0.4]],
        w: 5,
        dry: 0.6
      }) +
      leaf(fall(-12, 404, 56), O, N, {
        root: 1,
        veins: 12,
        wave: [0.05, 7],
        turns: [
          [0.22, 0.6, 1, 0.42],
          [0.5, 0.95, -1, 0.6]
        ],
        w: 5.4,
        moon: 7,
        warm: 5.4,
        rib: 4,
        dark: 0.12,
        dry: 0.62,
        bites: [[0.72, 1, 0.24, 0.018]]
      });
  };
  // open: 0 shut (the lashes crossed), .36 half open, 1 wide
  const hands = (f, near) => open => {
    const O = near ? JA : JD,
      N = near ? PL : PD,
      a = (open * 57 * PI) / 180,
      H = [8, 0];
    // a jaw: its middle line bends away then comes back, as a hand that holds a bow; k: -1 the long one, 1 the short one
    const jaw = (k, l) => {
      const t = k * a * (k < 0 ? 0.92 : 1.08),
        c = Math.cos(t),
        s = Math.sin(t),
        b = mix(6, 15, open) * k,
        w = mix(10.5, 17, open),
        z = k * mix(8.5, 6, open),
        I = k; // I: its inner side
      const q0 = (x, y, h) => [...f(H[0] + x * c - y * s, H[1] + x * s + y * c), h];
      const P = [
          q0(-16, z * 0.4, 8),
          q0(l * 0.16, z + b * 0.5, w * 0.86),
          q0(l * 0.42, z + b * 0.9, w),
          q0(l * 0.7, z + b * 0.5, w * 0.74),
          q0(l * 0.9, z - b * 0.3, w * 0.4),
          q0(l, z - b * 1.1, 0.6)
        ],
        A = along(P),
        E = A.side(0.12, 0.97, I * 0.96),
        n = E.length - 1;
      const teeth = [...Array(9)].map((_, i) => {
        const j = Math.round((n * (i + 0.5)) / 9),
          q = E[j],
          g = E[Math.min(n, j + 1)],
          d = K.far(q, g) || 1,
          x = (g[0] - q[0]) / d,
          y = (g[1] - q[1]) / d,
          nx = -y * I,
          ny = x * I;
        const h = mix(19, 31, Math.sin((PI * (i + 1.4)) / 9.8)) * mix(0.92, 1.1, open) * (k < 0 ? 1 : 0.86);
        return [
          [q[0] - nx * 3, q[1] - ny * 3, 2.5],
          [q[0] + nx * h * 0.5 + x * h * 0.3, q[1] + ny * h * 0.5 + y * h * 0.3, 1.9],
          [q[0] + nx * h * 0.8 + x * h * 0.85, q[1] + ny * h * 0.8 + y * h * 0.85, 0.5]
        ];
      });
      const e = A.at(1, 0),
        e0 = A.at(0.9, 0),
        d = K.far(e, e0) || 1,
        x = (e[0] - e0[0]) / d,
        y = (e[1] - e0[1]) / d,
        tip = [
          [
            [...e0, 3],
            [e[0] + x * 12, e[1] + y * 12, 2.4],
            [e[0] + x * 34 - y * k * 8, e[1] + y * 34 + x * k * 8, 0.5]
          ]
        ];
      const deep = z1 => t => I * (1 - z1 * Math.sin(PI * t)),
        inn = [...A.side(0.06, 0.97, I), ...A.side(0.06, 0.97, deep(mix(0.7, 1.5, open))).reverse()];
      const inner = piece({ P: inn, open: inn.map(() => false) }, N, {
        lit: [A.strip(0.1, 0.9, I * 1.1, deep(0.3))],
        shade: [A.strip(0.06, 0.97, deep(mix(0.42, 1, open)), deep(1.7))],
        w: 3.4,
        moon: 2,
        warm: 2
      });
      // wide open: the hairs that feel, and the wet inside
      const feel =
        open > 0.8
          ? lashes(
              [0.34, 0.5, 0.66].map(u => [
                [...A.at(u, I * 0.1), 1.6],
                [...A.at(u + 0.02, I * 1.5), 0.5]
              ]),
              TH,
              { w: 2 }
            ) + [0.28, 0.44, 0.6, 0.74].map(u => drop(...A.at(u, I * 0.42), 2.2, { halo: 0, w: 1 })).join('')
          : '';
      const lines = [0.24, 0.38, 0.52, 0.66].map(u => A.thin(q => mix(I * 0.2, -I * 0.9, q), u, u + 0.1, 1.1)).join('');
      return {
        back: lashes(teeth, TH, { w: 3 }),
        body:
          lashes(tip, TH, { w: 3.2 }) +
          vine(P, O, { grain: 0, w: 4.4, moon: 5, warm: 3.6, lit: 0.9, seed: k + 3 }) +
          F(lines, O.cl, 0.8) +
          inner +
          feel
      };
    };
    const L = jaw(-1, 122),
      T = jaw(1, 104),
      o = open * 4,
      hub = piece(
        G(f, [
          [-18, -13, 0],
          [-4, -16, 0],
          [14, -15 - o, 0],
          [24, -7, 0],
          [26, 0, 0],
          [24, 7, 0],
          [14, 15 + o, 0],
          [-4, 16, 0],
          [-18, 13, 0]
        ]),
        O,
        {
          shade: [
            G(f, [
              [-24, 3, 1],
              [30, 3, 1],
              [30, 26, 1],
              [-24, 26, 1]
            ])
          ],
          lines: [
            [
              G(f, [
                [-14, -6],
                [6, -5],
                [20, -2]
              ]),
              1.8,
              O.cl
            ],
            [
              G(f, [
                [-14, 6],
                [6, 5],
                [20, 2]
              ]),
              1.8,
              O.cj
            ]
          ],
          w: 4.2,
          moon: 3,
          warm: 3
        }
      );
    return T.back + L.back + T.body + L.body + hub;
  };
  arm('S', J.sword, 0);
  arm('N', J.near, 1);
  return p;
};
Object.assign(module.exports, { at, HANG, PTS });
