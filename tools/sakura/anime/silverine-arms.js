// Silverine's arms: two shells on the shoulders, thin turned silver, a ball of vermeil at the elbow, long gauntlets that open like bells,
// a fall of lace under each. Her fingers are long and pointed, each in three lames. In her near hand a napkin of linen (a chain).
// S: her right arm (far); N: her left one (near). A hand is told from the wrist: u to the fingers, v across, the thumb on the side v < 0.
const { J } = require('./silverine-joints.js'),
  PI = Math.PI;
const HANG = -3 / 7, // the stiffness of what hangs straight down whatever its bone does (simBody, ../duel/fight/body.js)
  TILT = (52 * PI) / 180, // the shaft of her fork crosses her hand so, from the line of her forearm
  PALM = 52; // how far from the wrist it is held
// a point told from the elbow, along the forearm (u) and across it (v)
const at = ([, B, C], u, v) => {
  const l = Math.hypot(C[0] - B[0], C[1] - B[1]),
    x = (C[0] - B[0]) / l,
    y = (C[1] - B[1]) / l;
  return [B[0] + x * u + y * v, B[1] + y * u - x * v];
};
const long = ([, B, C]) => Math.hypot(C[0] - B[0], C[1] - B[1]);
const fall = ([x, y], ...L) => [[x, y], ...L.map(q => [x + q[0], y + q[1]])];
const PTS = {
  laceS: fall(at(J.sword, 26, 6), [2, 56], [0, 112], [-6, 164]),
  laceN: fall(at(J.near, 26, 6), [4, 58], [4, 116], [-2, 172]),
  napkin: fall(at(J.near, long(J.near) + 46, 4), [2, 120], [-4, 240], [-14, 356])
};

module.exports = K => {
  const { MAT, mix, sm, piece, tube, limb, wrap, frame, ball, shell, beads, acanthus, metal, relief, volute, drape, F, ribbon, blend } = K,
    { SV, SD, BS, VM, VD, CL, CD } = MAT,
    p = {};
  const G = (f, L) => L.map(q => [...f(q[0], q[1]), ...q.slice(2)]);
  const arm = (k, [A, B, C], near) => {
    const S = near ? SV : SD,
      V = near ? VM : VD,
      z = near ? 1 : 0.88;
    // ---------- from the shoulder to the elbow: blackened silver, ringed
    const up = limb(A, B, {
      ra: 30,
      rb: 20,
      front: [
        [0, -30],
        [90, -25],
        [204, -19]
      ],
      back: [
        [0, 30],
        [90, 26],
        [204, 19]
      ]
    });
    const shine = (f, M, u0, u1) =>
      F(f.band(u0, u1, -0.1, 0.34), M.cj) +
      F(f.band(u0, u1, 0.68, 1.1), M.co) +
      F(
        f.band(
          u0 + 4,
          u1 - 4,
          t => 0.5,
          t => 0.5 + 0.22 * Math.pow(Math.sin(PI * t), 0.5)
        ),
        M.cn
      ) +
      F(
        f.band(u0 + 6, u1 - 6, 0.84, t => 0.84 + 0.1 * Math.sin(PI * t)),
        M.rf
      ) +
      F(
        f.band(u0 + 10, mix(u0, u1, 0.7), 0.12, t => 0.12 + 0.13 * Math.sin(PI * t)),
        M.cl
      );
    const ring = (f, u, h, M, out = 0.12) => wrap(f, u, h, M, { bulge: 5, k0: -out, k1: 1 + out, w: 3.2 });
    p['upper' + k] =
      piece(up.O, S, { as: 'tube', under: shine(up, S, -30, 226), moon: 4, warm: 4, w: 4.8 }) +
      ring(up, 112, 8, V) +
      ring(up, 124, 12, S) +
      ring(up, 140, 8, V);
    // ---------- the shell of the shoulder: two rows of ribs, the lower one under
    const hinge = near ? -8 : 6,
      scallop =
        (R, W, u0, a0 = -1.5, a1 = 1.42) =>
        (a, r) => {
          const t = mix(a0, a1, a);
          return up(u0 + Math.cos(t) * r * R, hinge + Math.sin(t) * r * W);
        };
    p['shoulder' + k] =
      shell(scallop(112 * z, 60 * z, -8, -1.2, 1.15), 7, S, { w: 4.6, moon: 4, warm: 4, rings: [0.88], shade: a => a > 0.66 }) +
      shell(scallop(104 * z, 70 * z, -40), 9, S, { w: 5, moon: 6, warm: 5, rings: [0.84, 0.9], shade: a => a > 0.7 }) +
      metal(
        [...Array(12)].map((_, i) => up(-36 + Math.cos((i / 6) * PI) * 19, hinge + Math.sin((i / 6) * PI) * 22)),
        V,
        { w: 4, moon: 3, warm: 3 }
      );
    // ---------- the gauntlet: a bell at the elbow, narrow at the wrist
    const lo = limb(B, C, {
      ra: 19,
      rb: 14,
      front: [
        [0, -19],
        [100, -20],
        [196, -14]
      ],
      back: [
        [0, 19],
        [100, 20],
        [196, 14]
      ]
    });
    const W = u => mix(45, 15.5, sm(0, 1, Math.pow((u - 14) / (lo.len - 14), 0.62))),
      bell = [];
    for (let i = 0; i <= 8; i++) {
      const v = mix(-1, 1, i / 8);
      bell.push([14 - 12 * Math.cos(v * 1.35) + (i % 2 ? -5 : 0), v * 46, i % 2 ? 0 : 1]);
    }
    const E = [
      ...bell,
      ...[40, 80, 124, 168].map(u => [u, W(u)]),
      [lo.len + 6, 16.5, 2],
      [lo.len + 8, 0, 2],
      [lo.len + 6, -16.5],
      ...[168, 124, 80, 40].map(u => [u, -W(u)])
    ];
    const b = (u0, u1, a, c) =>
      K.path([
        ...[...Array(13)].map((_, i) =>
          lo(mix(u0, u1, i / 12), W(Math.max(14, mix(u0, u1, i / 12))) * (typeof a === 'function' ? a(i / 12) : a))
        ),
        ...[...Array(13)]
          .map((_, i) => lo(mix(u0, u1, i / 12), W(Math.max(14, mix(u0, u1, i / 12))) * (typeof c === 'function' ? c(i / 12) : c)))
          .reverse()
      ]);
    const tail = lo.len + 10,
      s1 = t => Math.sin(PI * t);
    const glove = piece(G(lo, E), S, {
      as: 'metal',
      moon: 5,
      warm: 5,
      w: 5,
      under:
        F(b(-10, tail, -1.2, -0.3), S.cj) +
        F(b(-10, tail, 0.42, 1.2), S.co) +
        F(
          b(
            10,
            tail,
            t => 0.06,
            t => 0.06 + 0.36 * Math.pow(s1(t), 0.5)
          ),
          S.cn
        ) +
        F(
          b(
            20,
            tail,
            t => 0.78 - 0.1 * s1(t),
            t => 0.78 + 0.12 * s1(t)
          ),
          S.rf
        ) +
        F(
          b(
            20,
            120,
            t => -0.72 - 0.1 * s1(t),
            t => -0.72 + 0.14 * s1(t)
          ) + b(134, 190, -0.74, -0.5),
          S.cl
        ),
      over: relief(
        [
          [
            [30, 40, 1],
            [46, 28, 2],
            [58, 0, 2],
            [46, -28, 2],
            [30, -40, 1]
          ].map(q => [...lo(q[0], q[1]), q[2]])
        ],
        V,
        { z: 0.8 }
      )
    });
    const vine = K.scroll(
      G(lo, [
        [168, 1, 4],
        [140, -3, 4],
        [104, 2, 4],
        [66, -4, 4]
      ]),
      S,
      { n: 5, r: 6, end: 13, w: 2.2 }
    );
    p['fore' + k] = ball(B[0], B[1], 21, V) + glove + vine + ring(lo, lo.len - 16, 7, V, 0.2) + ring(lo, lo.len - 6, 9, S, 0.24);
    const hand = hands((u, v) => lo(lo.len + u, v), near, S, V);
    if (near) {
      p.handN = hand.rest;
      p.handNGrip = hand.grip;
    } else p.handS = hand.grip;
    p[`hand${k}Fist`] = hand.fist;
    p[`hand${k}Open`] = hand.open;
    // ---------- the lace that falls from the elbow
    const L = PTS['lace' + k];
    p['lace' + k] = drape(
      [
        [L[0][0], L[0][1] - 14, 22],
        [L[1][0], L[1][1], 34],
        [L[2][0], L[2][1], 44],
        [L[3][0], L[3][1], 50]
      ],
      near ? CL : { ...CD, cj: CL.c },
      CD,
      {
        n: 3,
        seed: near ? 5 : 9,
        hem: 0.05,
        lace: 24,
        gap: 22,
        root: 0.3,
        w: 4.6,
        moon: 4,
        warm: 4,
        cut: q => (near ? 0.92 + 0.08 * q : 0.92 - 0.08 * q)
      }
    );
  };

  // ---------- the hands. grip, fist: the fingers across a shaft that leaves by the thumb; rest: they hold a fold of linen; open: a fan
  const hands = (f, near, S, V) => {
    const finger = (P, o = {}) => {
      const A = K.along(P);
      const j = (o.joints || [0.36, 0.68]).map(t => A.thin(q => mix(-1.1, 1.1, q), t - 0.02, t + 0.02, 3));
      // the lames: a line where each one goes under the next, and its light
      const cut = (o.joints || [0.36, 0.68]).map(t => {
        const a = A.at(t, -1.1),
          m = A.at(t + 0.04, 0),
          c = A.at(t, 1.1),
          a2 = A.at(t - 0.04, -1),
          m2 = A.at(t, 0),
          c2 = A.at(t - 0.04, 0.4);
        return [
          ribbon([
            [...a, 1.4],
            [...m, 1.5],
            [...c, 1.4]
          ]),
          ribbon([
            [...a2, 0.7],
            [...m2, 0.8],
            [...c2, 0.4]
          ])
        ];
      });
      return tube(P, S, {
        root: o.root,
        seed: 3,
        fine: 0.9,
        w: 3.8,
        moon: 3,
        warm: 2.6,
        as: 'finger',
        over: F(cut.map(q => q[0]).join(''), S.cn) + F(cut.map(q => q[1]).join(''), S.cl) + (j.length ? '' : ''),
        ...o
      });
    };
    // the frame of what is held: s along the shaft to its point, q away from the wrist
    const held = (tilt, palm) => (s, q) => f(palm + s * Math.cos(tilt) + q * Math.sin(tilt), -s * Math.sin(tilt) + q * Math.cos(tilt));
    const plate = (L, o = {}) => metal(G(f, L), S, { dir: undefined, w: 4.4, moon: 3.4, warm: 3, ...o });
    const wristed = (h, w) => {
      const a = h(33, -2),
        b = h(-34, 0);
      return [
        ...G(f, [
          [-12, -14, 2],
          [-14, 0, 2],
          [-12, 14, 0],
          [6, 17]
        ]),
        [...b, 0],
        [...h(-20, 8), 0],
        [...h(24, 8), 0],
        [...a, 0],
        ...G(f, [[10, -17]])
      ];
    };
    const palm = (h, back) =>
      metal(wristed(h), S, {
        w: 4.4,
        moon: 3.4,
        warm: 3,
        over: back
          ? F(
              [-17, 0, 16]
                .map(s =>
                  ribbon([
                    [...f(0, -s * 0.5), 0.6],
                    [...h(s * 0.9, -14), 1.7],
                    [...h(s, 4), 1.4]
                  ])
                )
                .join(''),
              S.cn
            ) +
            F(
              [-17, 0, 16]
                .map(s =>
                  ribbon([
                    [...f(2, -s * 0.5 - 2), 0.4],
                    [...h(s * 0.9 + 2.4, -14), 0.9],
                    [...h(s + 2.4, 2), 0.6]
                  ])
                )
                .join(''),
              S.cl
            )
          : F(
              ribbon([
                [...h(30, -8), 1],
                [...h(0, -9), 7],
                [...h(-32, -8), 1]
              ]),
              S.cn,
              0.8
            )
      });
    const closed = (tilt, c, back) => {
      const h = held(tilt, c),
        rows = [
          [25, 8.6, 17],
          [8.4, 9, 19],
          [-8.4, 8.6, 18],
          [-24, 7.6, 14]
        ];
      const fingers = [...rows].reverse().map(([s, r, q]) =>
        back
          ? finger(
              [
                [...h(s * 0.96, -7), r * 0.9],
                [...h(s, 4), r],
                [...h(s, q - 4), r * 0.96],
                [...h(s - 1, q + 2), r * 0.6]
              ],
              { joints: [0.45] }
            )
          : finger(
              [
                [...h(s, q + 1), r * 0.7],
                [...h(s, q - 7), r],
                [...h(s - 1, -4), r * 0.92],
                [...h(s - 3, -15), r * 0.62],
                [...h(s - 5, -24), 0.8]
              ],
              { joints: [0.4, 0.7] }
            )
      );
      const thumb = finger(
        back
          ? [
              [...f(6, -12), 9],
              [...f(22, -22), 9.4],
              [...h(30, -12), 8],
              [...h(47, -5), 5],
              [...h(58, -1), 0.8]
            ]
          : [
              [...f(6, -10), 10],
              [...f(22, -19), 10],
              [...h(26, -13), 8.6],
              [...h(44, -6), 5.4],
              [...h(56, -1), 0.8]
            ],
        { joints: [0.5, 0.74] }
      );
      return back ? thumb + palm(h, 1) + fingers.join('') : palm(h, 0) + fingers.join('') + thumb;
    };
    const fan = (spread, bend) =>
      [
        [22, 20, 0.34, 66, 6.6],
        [32, 9, 0.12, 80, 7.4],
        [34, -4, -0.1, 84, 7.8],
        [30, -17, -0.32, 76, 7.4]
      ].map(([u, v, a, l, r]) => {
        const t = a * spread,
          P = [0, 0.34, 0.68, 1].map((q, i) => {
            const b = t - bend * q * 0.5;
            return [...f(u + 8 + Math.cos(b) * l * q, v + Math.sin(b) * l * q), [r, r * 0.96, r * 0.7, 0.7][i]];
          });
        return finger(P);
      });
    const flatPalm = back =>
      plate(
        [
          [-12, -14, 2],
          [-14, 0, 2],
          [-12, 14, 0],
          [10, 22],
          [34, 28],
          [46, 12],
          [48, -6],
          [42, -26],
          [20, -23],
          [4, -17]
        ],
        {
          over: back
            ? F(
                [12, 2, -9]
                  .map((v, i) =>
                    ribbon([
                      [...f(0, v * 0.5), 0.6],
                      [...f(24, v), 1.7],
                      [...f(42, v * 1.25), 1.2]
                    ])
                  )
                  .join(''),
                S.cn
              )
            : F(
                ribbon([
                  [...f(8, -12), 0.6],
                  [...f(26, -2), 2.4],
                  [...f(34, 18), 0.6]
                ]),
                S.cn
              )
        }
      );
    const thumbOut = finger([
      [...f(4, -10), 9],
      [...f(20, -26), 9],
      [...f(38, -42), 7],
      [...f(62, -56), 0.8]
    ]);
    // a fold of linen that comes out above the fingers
    const tuft = (h, q) =>
      piece(
        [
          [...h(28, 4), 1],
          [...h(48, 14), 0],
          [...h(62, 6), 1],
          [...h(56, -4), 0],
          [...h(66, -18), 1],
          [...h(44, -16), 0],
          [...h(26, -10), 1]
        ],
        CL,
        {
          as: 'cloth',
          shade: [
            [
              [...h(26, -4), 1],
              [...h(50, -4), 0],
              [...h(70, -20), 1],
              [...h(40, -24), 1]
            ]
          ],
          w: 3.8,
          moon: 3,
          warm: 3
        }
      );
    const rest = () => {
      const h = held((66 * PI) / 180, 46);
      const L = [
        [24, 19, 0.02, 56, 6.6],
        [32, 9, -0.1, 66, 7.4],
        [33, -3, -0.2, 68, 7.8],
        [28, -15, -0.34, 60, 7.4]
      ].map(([u, v, a, l, r]) =>
        finger(
          [0, 0.36, 0.7, 1].map((q, i) => {
            const b = a - 0.95 * q * q;
            return [...f(u + 6 + Math.cos(b) * l * q, v + Math.sin(b) * l * q), [r, r * 0.96, r * 0.7, 0.7][i]];
          })
        )
      );
      return (
        tuft(h) +
        finger([
          [...f(4, -10), 9],
          [...f(22, -22), 9],
          [...f(44, -28), 7],
          [...f(66, -24), 0.8]
        ]) +
        L.join('') +
        flatPalm(1)
      );
    };
    const g = held(TILT, PALM);
    return {
      grip: closed(TILT, PALM, near),
      fist: closed((74 * PI) / 180, 44, near),
      open: near ? thumbOut + fan(1.25, 0.24).join('') + flatPalm(1) : fan(1.25, 0.24).join('') + flatPalm(0) + thumbOut,
      rest: near ? rest() : '',
      g
    };
  };
  arm('S', J.sword, 0);
  arm('N', J.near, 1);
  // ---------- the napkin: held by a corner, its hem stitched, one corner in the wine
  const N = PTS.napkin,
    linen = K.along([
      [N[0][0], N[0][1] - 10, 9],
      [N[0][0] + 1, N[0][1] + 40, 17],
      [N[1][0], N[1][1], 30],
      [N[2][0], N[2][1], 46],
      [N[3][0], N[3][1], 58]
    ]),
    along = (a, b) => linen.strip(0, 1, a, b),
    across = (a, b) =>
      K.path([
        ...[...Array(13)].map((_, i) => linen.at((a - 0.0) * (0.88 - 0.12 * (-1 + i / 6)), -1 + i / 6)),
        ...[...Array(13)].map((_, i) => linen.at(b * (0.88 - 0.12 * (-1 + i / 6)), -1 + i / 6)).reverse()
      ]),
    stripes = F(
      along(-0.8, -0.62) + along(-0.54, -0.48) + along(0.62, 0.8) + along(0.48, 0.54) + across(0.8, 0.86) + across(0.765, 0.78),
      MAT.WN.c,
      0.86
    );
  p.napkin = drape(
    [
      [N[0][0], N[0][1] - 10, 9],
      [N[0][0] + 1, N[0][1] + 40, 17],
      [N[1][0], N[1][1], 30],
      [N[2][0], N[2][1], 46],
      [N[3][0], N[3][1], 58]
    ],
    CL,
    CD,
    {
      n: 3,
      seed: 6,
      hem: 0.04,
      w: 4.8,
      lace: 14,
      gap: 14,
      moon: 5,
      warm: 4,
      cut: k => 0.88 - 0.12 * k,
      // the red stripes woven along its edges
      over: stripes
    }
  );
  return p;
};
Object.assign(module.exports, { at, long, HANG, PTS, TILT, PALM });
