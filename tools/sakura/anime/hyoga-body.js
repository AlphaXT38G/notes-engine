// Hyōga's body: one sleek barrel cut in three slices (chest, belly, hips), each over the one below with its last row of feathers; the
// skirt of feathers over his short legs, the tail, the legs and the big clawed feet. The three slices are told by the same lines (his two
// sides, the edge of his black coat), so that they are one body when he stands and only slide on each other when he bends.
module.exports = K => {
  const { M, F, mix, clamp, sm, flat, line, stroke, piece, frame, limb, lookup, tufts, plumes, ticks, blend } = K,
    PI = Math.PI;
  const { COAT, IVORY, COPPER, SCALE, HORN } = M;

  // ---------- the barrel: its left side (towards the opponent), its right side (his back), where the ivory ends and the coat begins
  const LEFT = [
    [420, 560],
    [396, 600],
    [374, 652],
    [356, 724],
    [332, 806],
    [314, 902],
    [308, 1000],
    [316, 1096],
    [338, 1176],
    [372, 1240],
    [412, 1296]
  ];
  const RIGHT = [
    [708, 560],
    [738, 600],
    [764, 652],
    [778, 724],
    [804, 806],
    [824, 902],
    [832, 1000],
    [822, 1096],
    [796, 1176],
    [762, 1240],
    [720, 1296]
  ];
  const EDGE = [
    [600, 560],
    [632, 610],
    [658, 680],
    [678, 760],
    [694, 850],
    [704, 940],
    [712, 1030],
    [718, 1120],
    [728, 1206],
    [744, 1296]
  ];
  const xl = lookup(LEFT),
    xr = lookup(RIGHT),
    xe = lookup(EDGE);
  // a point of the barrel: y down, k across (0 his left side, 1 his back); what is round sags in its middle
  const at = (y, k, sag = 24) => {
    const q = clamp(k, -0.2, 1.2);
    return [mix(xl(y), xr(y), k), y + sag * Math.sin(PI * clamp(q))];
  };
  // one of these lines as points, from a height to another
  const side = (f, y0, y1, step = 14) => {
    const n = Math.max(2, Math.round(Math.abs(y1 - y0) / step)),
      o = [];
    for (let i = 0; i <= n; i++) {
      const y = mix(y0, y1, i / n);
      o.push([f(y), y]);
    }
    return o;
  };

  // what the barrel is painted with, from a height to another, cut by any outline: all its pieces show the same body
  const under = (y, z, seed) => {
    const P = [...Array(9)].map((_, i) => {
      const k = i / 8;
      return [mix(xl(y) - 20, xe(y) + 40, k), y + z * Math.sin(PI * k)];
    }); // a row of feathers; what is below is in the shade
    return flat([...tufts(P, { long: 24, gap: 38, lean: 0.1, seed, wild: 0.7 }), [900, 1500, 1], [200, 1500, 1]]);
  };
  const barrel = (L, top, end, o = {}) => {
    const T = top - 40,
      B = end + 60,
      row = 31,
      i0 = Math.floor(T / row),
      i1 = Math.ceil(B / row);
    const line = (f, o2) => tufts(side(f, T, B), o2),
      k = t => y => mix(xl(y), xr(y), typeof t === 'function' ? t(y) : t);
    const coat = (y, t) => [mix(xe(y) - 6, xr(y) + 12, t), y + 10 * Math.sin(PI * clamp(t))];
    // the rows are counted from the same height for every piece, or the feathers would not meet
    const fur = plumes(coat, {
      u0: i0 * row,
      u1: i1 * row,
      rows: i1 - i0,
      first: i0,
      cols: 3,
      pal: [COAT.cj, COAT.c, COAT.co, COAT.cn],
      seed: 3,
      size: 0.62,
      long: 2.1,
      arc: 4.6,
      sheen: v => (v < 0.5 ? 3 : 1.6),
      op: 0.5,
      wild: 0.24,
      tone: (v, u) => {
        const y = mix(i0 * row, i1 * row, u),
          z = v + 0.3 * sm(1080, 1290, y);
        return z < 0.24 ? 0 : z < 0.62 ? 1 : z < 0.9 ? 2 : 3;
      }
    });
    return piece(L, IVORY, {
      as: o.as || 'barrel',
      core: [492, 940, 270],
      fade: o.fade,
      skin: o.bare ? '' : fur,
      grid: { f: at, u0: T, u1: B, du: 58, cols: 6 },
      lit: [
        flat([
          ...line(
            k(y => 0.34 + 0.03 * Math.sin(y / 60)),
            { long: -15, gap: 44, lean: 0.75, seed: 5, wild: 0.7 }
          ),
          [100, B, 1],
          [100, T, 1]
        ])
      ],
      shade: [
        flat([
          ...line(
            k(y => 0.58 - 0.12 * sm(1050, 1290, y)),
            { long: 15, gap: 46, lean: 0.75, seed: 12, wild: 0.7 }
          ),
          [960, B, 1],
          [960, T, 1]
        ]),
        under(1214, 26, 21)
      ],
      // against the coat, and under him
      deep: [under(1274, 18, 23)],
      over:
        F(
          flat([...line(y => xe(y) - 15, { long: 13, gap: 34, lean: 0.75, seed: 8 }), [960, B, 1], [960, T, 1]]),
          blend(IVORY.co, IVORY.cn, 0.3)
        ) +
        (o.over || '') +
        F(
          ticks((y, t) => at(y, t, 8), o.ticks || [], 3.4),
          IVORY.co
        ) +
        (o.bare ? '' : fur) +
        (o.top || ''),
      moon: 9,
      warm: 5,
      w: 6
    });
  };
  // a slice of it. top: where it starts (hidden, no ink); low, mid: its hem, at the sides and in the middle. ink: it is inked (his last
  // one)
  const slice = (top, low, mid, o = {}) => {
    const hem = [...Array(9)].map((_, i) => {
      const k = i / 8,
        y = mix(low, mid, Math.sin(PI * k) ** 0.8);
      return [mix(xl(y), xr(y), k), y];
    });
    const H = tufts(hem, { long: o.long || 20, gap: o.gap || 34, lean: 0.12, seed: o.seed || 3, open: o.ink ? 0 : 2, wild: 0.5 });
    const L = [...side(xl, top, low), ...H, ...side(xr, low, top)];
    L[0] = [...L[0].slice(0, 2), 1];
    L[L.length - 1] = [...L[L.length - 1].slice(0, 2), 3];
    // the ink of its two sides thins out towards the hem: when he bends, the line would run on over the slice below
    const O = K.outline(L);
    if (!o.ink) O.k = O.r = O.P.map(p => 1 - sm(low - 110, low - 20, p[1]));
    return barrel(O, top, mid, { ...o, fade: o.ink ? 0 : [low - 60, mid - 24] });
  };
  const torso = () => ({
    chest: slice(556, 866, 926, {
      seed: 4,
      as: 'chest',
      over: copper(),
      ticks: [
        [716, 0.3],
        [742, 0.22, 1.1],
        [774, 0.33],
        [812, 0.19],
        [838, 0.3, 1.2],
        [872, 0.24]
      ]
    }),
    belly: slice(800, 1096, 1186, {
      seed: 7,
      ticks: [
        [884, 0.16],
        [930, 0.28, 1.2],
        [968, 0.2],
        [1008, 0.34],
        [1046, 0.22, 1.2],
        [1068, 0.31],
        [1118, 0.2],
        [1142, 0.32, 1.2]
      ]
    }),
    hips: slice(960, 1220, 1250, {
      seed: 11,
      ink: 1,
      ticks: [
        [1118, 0.2],
        [1142, 0.32, 1.2],
        [1170, 0.24]
      ]
    })
  });
  // the copper of his neck runs down his chest and thins out, feather after feather
  const copper = () => {
    const step = (x0, x1, y0, y1, c, seed) => {
      const P = [
        [x0, y0 - 60],
        [x0 + 24, y0 + 20],
        [mix(x0, x1, 0.36), y1],
        [mix(x0, x1, 0.66), y1],
        [x1 - 22, y0 + 10],
        [x1, y0 - 80]
      ];
      return F(flat([[x1, 520, 1], [x0, 520, 1], ...tufts(P, { long: 30, gap: 27, lean: 0.12, seed, wild: 0.8 })]), c);
    };
    return (
      step(410, 676, 744, 802, blend(IVORY.c, COPPER.cj, 0.5), 3) +
      step(436, 668, 716, 770, COPPER.cj, 5) +
      step(508, 662, 690, 742, COPPER.c, 9)
    );
  };

  // ---------- the tail: stiff black quills in a wedge
  const TAIL = [
    [728, 1206],
    [790, 1300],
    [846, 1402]
  ];
  const tail = () => {
    const [a, , b] = TAIL;
    let h = '';
    const q = [
      [-52, 58, 1],
      [44, 62, 1],
      [-26, 30, 2],
      [22, 24, 0],
      [0, 0, 3]
    ];
    for (const [dx, dy, s] of q) {
      const e = [b[0] + dx * 0.9, b[1] - dy],
        m = [mix(a[0], e[0], 0.5) + dx * 0.25, mix(a[1], e[1], 0.5) + 4];
      h += K.lock(
        [
          [a[0] + dx * 0.25, a[1], 13],
          [m[0], m[1], 21],
          [mix(m[0], e[0], 0.66), mix(m[1], e[1], 0.66), 17],
          [e[0], e[1], 0.5]
        ],
        COAT,
        { root: 1, lit: 0.55, strands: [[0.02, 0.08, 0.96, 2.4]], moon: 5, warm: 4, w: 5, seed: s }
      );
    }
    return h;
  };

  // ---------- the skirt: the last feathers of the barrel, over the root of each leg, that follow the thigh. The same painting as the
  // barrel's, so that nothing shows when he stands; a cleft between the two. The near one stops where the coat begins: the coat does not
  // follow a leg
  const SKIRT = {
    skirtL: [
      [486, 1092],
      [470, 1196],
      [468, 1312]
    ],
    skirtR: [
      [634, 1096],
      [646, 1200],
      [652, 1314]
    ]
  };
  const skirt = near => {
    const CL = [
        [566, 1120],
        [562, 1190],
        [560, 1250]
      ],
      H = near
        ? [
            [560, 1250],
            [600, 1294],
            [656, 1304],
            [708, 1290],
            [742, 1246]
          ]
        : [
            [364, 1232],
            [408, 1288],
            [466, 1304],
            [522, 1294],
            [560, 1250]
          ];
    const hem = tufts(H, { long: 34, gap: 27, lean: 0.1, seed: near ? 5 : 9, wild: 0.7 }),
      out = near
        ? tufts(
            side(y => xe(y) + 8, 1240, 1112),
            { long: -12, gap: 34, lean: 0.75, seed: 6, open: 2 }
          )
        : side(xl, 1110, 1230);
    const L = near
      ? [[572, 1070, 3], ...CL.slice(0, 2), ...hem, ...out, [700, 1050, 2]]
      : [
          [xl(1110), 1108, 3],
          ...out.slice(1),
          ...hem,
          ...[...CL]
            .reverse()
            .slice(1)
            .map(p => [...p, 2]),
          [560, 1070, 3],
          [430, 1050, 2]
        ];
    const O = K.outline(L);
    O.k = O.P.map(p => sm(1124, 1190, p[1]));
    O.r = O.P.map(p => 0.5 * sm(1124, 1190, p[1]));
    const quills = (
      near
        ? [
            [600, 1196, 1300],
            [640, 1210, 1300]
          ]
        : [
            [404, 1180, 1282],
            [446, 1206, 1308],
            [496, 1190, 1306],
            [534, 1210, 1292]
          ]
    )
      .map(([x, a, b]) =>
        stroke(
          [
            [x, a],
            [x + 3, (a + b) / 2],
            [x, b]
          ],
          3.4,
          { a: 0.1, b: 0.1 }
        )
      )
      .join('');
    return barrel(O, 1070, 1330, {
      bare: 1,
      top:
        F(quills, IVORY.cn, 0.7) +
        (near
          ? ''
          : F(
              stroke(
                [
                  [563, 1168],
                  [560, 1210],
                  [556, 1262]
                ],
                9,
                { a: 0.1, b: 0.6 }
              ),
              IVORY.cn
            ))
    });
  };

  // ---------- legs: short, strong, feathered down to the foot. The hip and the knee are inside him, as a penguin's are
  const thigh = ([H, Kn], near) => {
    const l = K.far(H, Kn),
      T = near ? { ...IVORY, c: IVORY.co, co: IVORY.cn } : IVORY;
    const f = limb(H, Kn, {
      ra: 70,
      rb: 52,
      a: 2,
      front: [
        [0, -70],
        [60, -72],
        [120, -62],
        [l, -52]
      ],
      back: [
        [0, 70],
        [60, 72],
        [120, 62],
        [l, 52]
      ]
    });
    // its top is the colour of the belly it comes out of, the rest is in the shade of the skirt
    return piece(f.O, T, {
      lit: near ? [] : [f.band(-70, 90, -1.1, t => -0.1 + 0.06 * Math.sin(t * 9))],
      shade: [
        flat([
          ...tufts([f(84, -90), f(100, 0), f(84, 90)], { long: -22, gap: 30, lean: 0.1, seed: 4 }),
          [...f(l + 80, 90), 1],
          [...f(l + 80, -90), 1]
        ])
      ],
      moon: 7,
      warm: 3
    });
  };
  const shin = ([, Kn, A], near) => {
    const l = K.far(Kn, A),
      T = near
        ? { ...IVORY, c: blend(IVORY.c, IVORY.co, 0.5), cj: IVORY.c }
        : { ...IVORY, c: blend(IVORY.c, IVORY.co, 0.7), cj: blend(IVORY.c, IVORY.co, 0.2), co: blend(IVORY.co, IVORY.cn, 0.4) };
    const f = frame(Kn, A),
      e = l + 12,
      hem = tufts([f(e - 6, -40), f(e + 6, -14), f(e + 6, 16), f(e - 8, 40)], {
        long: 24,
        gap: 17,
        lean: 0.08,
        seed: near ? 3 : 6,
        wild: 0.6
      });
    const L = [
      [...f(0, -52), 2],
      [...f(-30, -40), 2],
      [...f(-52, 0), 2],
      [...f(-30, 40), 2],
      f(0, 52),
      f(60, 50),
      f(l * 0.75, 41),
      ...[...hem].reverse(),
      f(l * 0.75, -42),
      f(60, -50)
    ];
    const st = (v, a, b) => stroke([f(a, v), f((a + b) / 2, v * 1.02), f(b, v * 0.9)], 3.4, { a: 0.1, b: 0.1 });
    return piece(L, T, {
      grid: { f: (u, k) => f(u, mix(-52, 50, k)), u0: -60, u1: e + 40, du: 38, cols: 4 },
      lit: [
        flat(
          f.L([
            [-60, -80, 1],
            [-60, -20, 1],
            [40, -22],
            [90, -14, 1],
            [92, -20],
            [l + 60, -12, 1],
            [l + 60, -80, 1]
          ])
        )
      ],
      shade: [
        flat(
          f.L([
            [-60, 14, 1],
            [30, 16],
            [70, 8, 1],
            [76, 14],
            [120, 10, 1],
            [124, 15],
            [l + 50, 6, 1],
            [l + 60, 90, 1],
            [-60, 90, 1]
          ])
        ),
        flat(
          f.L([
            [-60, -90, 1],
            [20, -90, 1],
            [34, -40, 1],
            [46, 0],
            [30, 60, 1],
            [-60, 90, 1]
          ])
        )
      ],
      deep: [
        flat(
          f.L([
            [-60, 38, 1],
            [60, 34],
            [l + 60, 26, 1],
            [l + 60, 90, 1],
            [-60, 90, 1]
          ])
        )
      ],
      over: F(st(-26, 50, l + 14) + st(-4, 80, l + 20) + st(22, 56, l + 18), T.cn, 0.8),
      moon: 6,
      warm: 3,
      w: 5.4
    });
  };

  // ---------- the feet: three toes and their webs, the skin in plates, claws that bite the ice. toe: up on its toes, bent back
  const foot = ([, , [ax, ay]], near, tip) => {
    const g = L =>
        L.map(q => [ax + q[0] * 1.12, ay + 76 + (q[1] - 76) * (q[1] < -20 ? 1 : 1.1), ...(q[2] > 3 ? [q[2] * 1.12] : q.slice(2))]),
      S = near ? SCALE : { ...SCALE, c: blend(SCALE.c, SCALE.co, 0.45), cj: blend(SCALE.cj, SCALE.c, 0.45), cl: '#b7c0ea' };
    // a toe: from its root to the root of its claw [x, y, half width], then the claw's end
    const digit = (P, c, lit = 1) => {
      const Q = line(P, 8),
        A = K.along(P),
        n = P.length - 1,
        e = P[n],
        a = Math.atan2(e[1] - P[n - 1][1], e[0] - P[n - 1][0]);
      const nail = piece(
        K.put(
          [
            [-8, -9, 1],
            [8, -11],
            [26, -6],
            [c, 8, 1],
            [22, 9],
            [4, 10],
            [-8, 8, 1]
          ],
          [e[0], e[1]],
          a
        ),
        HORN,
        {
          lit: [
            K.put(
              [
                [-8, -10, 1],
                [10, -11],
                [28, -5],
                [c, 8, 1],
                [20, -1],
                [-8, -3, 1]
              ],
              [e[0], e[1]],
              a
            )
          ],
          bright: [
            K.put(
              [
                [2, -8, 1],
                [14, -7.5],
                [24, -3.5, 1],
                [12, -4.5]
              ],
              [e[0], e[1]],
              a
            )
          ],
          moon: 0,
          warm: 0,
          w: 4.4
        }
      );
      const pts = [
          ...A.side(0, 1, -1),
          ...[...Array(5)].map((_, i) => {
            const t = -PI / 2 + (PI * (i + 1)) / 6,
              z = e[2];
            return [e[0] + Math.cos(a + t) * z * 0.7, e[1] + Math.sin(a + t) * z];
          }),
          ...A.side(0, 1, 1).reverse()
        ],
        O = { P: pts, open: pts.map((_, i) => i >= pts.length - 4) };
      const plates = [0.2, 0.36, 0.5, 0.63, 0.75, 0.86]
        .map(t => {
          const W = [-1, -0.5, 0, 0.4].map(k => A.at(t + 0.05 * Math.cos(k * 1.6), k));
          return stroke(W, 3.4, { a: 0.6, b: 0.1 });
        })
        .join('');
      return (
        nail +
        piece(O, S, {
          skin: F(plates, S.cl, 0.5),
          grid: { f: (u, k) => A.at(u, k * 2 - 1), u0: 0, u1: 1, du: 0.17, cols: 2 },
          lit: lit ? [A.strip(0, 1, -1.1, t => -0.24 + 0.16 * Math.sin(t * 11))] : [],
          shade: [A.strip(0, 1, t => 0.28 + 0.12 * Math.sin(t * 12), 1.2)],
          deep: [A.strip(0, 1, 0.74, 1.2)],
          over: F(plates, S.cn, 0.85),
          moon: 4,
          warm: 4,
          w: 5
        })
      );
    };
    const T = tip
      ? {
          far: [
            [-22, 18, 18],
            [-52, 38, 18],
            [-76, 44, 16],
            [-100, 34, 13]
          ],
          mid: [
            [-14, 26, 21],
            [-52, 58, 21],
            [-84, 62, 18],
            [-116, 46, 14]
          ],
          near: [
            [6, 30, 21],
            [-24, 66, 21],
            [-50, 72, 18],
            [-76, 62, 14]
          ],
          web: [
            [-20, 10, 1],
            [-104, 32, 1],
            [-88, 50],
            [-118, 48, 1],
            [-90, 66],
            [-78, 66, 1],
            [-10, 70, 1]
          ],
          hind: [
            [28, 34, 12],
            [44, 46, 10],
            [54, 50, 8]
          ],
          leg: [
            [-30, -34, 3],
            [-31, 2],
            [-40, 30],
            [-26, 54],
            [6, 60],
            [30, 44],
            [31, 4],
            [29, -34, 3]
          ]
        }
      : {
          far: [
            [-22, 22, 18],
            [-62, 34, 18],
            [-98, 48, 15],
            [-124, 58, 13]
          ],
          mid: [
            [-14, 30, 21],
            [-62, 48, 21],
            [-108, 62, 18],
            [-142, 66, 14]
          ],
          near: [
            [8, 34, 21],
            [-22, 56, 22],
            [-56, 66, 18],
            [-86, 68, 14]
          ],
          web: [
            [-20, 14, 1],
            [-122, 52, 1],
            [-112, 62],
            [-138, 70, 1],
            [-104, 72],
            [-82, 76, 1],
            [-10, 74, 1]
          ],
          hind: [
            [26, 46, 13],
            [42, 58, 11],
            [52, 63, 9]
          ],
          leg: [
            [-30, -34, 3],
            [-31, 2],
            [-46, 24],
            [-34, 52],
            [4, 66],
            [34, 64],
            [40, 40],
            [31, 4],
            [29, -34, 3]
          ]
        };
    const web = piece(
      g(T.web),
      { ...S, c: S.co, cj: S.c, co: S.cn },
      {
        lit: [
          g([
            [-20, 6, 1],
            [-120, 44, 1],
            [-110, 54, 1],
            [-20, 26, 1]
          ])
        ],
        w: 4,
        moon: 0,
        warm: 0
      }
    );
    const leg = piece(g(T.leg), S, {
      lit: [
        g([
          [-36, -40, 1],
          [-12, -40, 1],
          [-14, 4],
          [-30, 34],
          [-60, 40, 1],
          [-40, 0]
        ])
      ],
      shade: [
        g([
          [8, -40, 1],
          [10, 8],
          [0, 40],
          [10, 80, 1],
          [60, 80, 1],
          [50, -40, 1]
        ])
      ],
      deep: [
        g([
          [22, -40, 1],
          [24, 20],
          [22, 80, 1],
          [60, 80, 1],
          [50, -40, 1]
        ])
      ],
      over: F(
        [-4, 10, 24]
          .map((y, i) =>
            stroke(
              g([
                [-32 - i * 3, y + 2],
                [-18, y + 9],
                [-2, y + 10]
              ]),
              3.2,
              { a: 0.5, b: 0.1 }
            )
          )
          .join(''),
        S.cn,
        0.85
      ),
      moon: 4,
      warm: 5,
      w: 5
    });
    return digit(g(T.hind), 24, 0) + digit(g(T.far), 34) + web + leg + digit(g(T.mid), 38) + digit(g(T.near), 36);
  };

  return { at, xl, xr, xe, side, torso, tail, skirt, thigh, shin, foot, TAIL, SKIRT };
};
