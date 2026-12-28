// Silverine's head: a fork. From a ball of vermeil a long nape of silver rises, leans back, opens, and ends in four tines like a crown.
// Where they begin the metal is hollow: no eyes, no mouth, a dark mirror in which one small warm light lives. Its four states are four
// drawings laid over the same fork (calm, shout, hurt, closed). Everything is told in the drawing of the body, the head upright.
// The four tines, the far one first: middle lines [x, y, half width], from the root to the tip
const TINES = [
  [
    [506, 210, 14],
    [504, 170, 14],
    [507, 108, 13],
    [502, 40, 11.4],
    [484, -24, 7.6],
    [462, -74, 0.7]
  ],
  [
    [559, 202, 15],
    [560, 160, 15],
    [564, 98, 14],
    [558, 24, 12.2],
    [538, -44, 8],
    [514, -96, 0.7]
  ],
  [
    [614, 202, 16],
    [616, 160, 16],
    [621, 96, 15],
    [614, 22, 13],
    [592, -48, 8.6],
    [566, -100, 0.7]
  ],
  [
    [669, 210, 17],
    [673, 170, 17],
    [676, 106, 16],
    [668, 34, 14],
    [646, -32, 9.2],
    [619, -84, 0.7]
  ]
];
const LIGHT = [588, 284]; // the middle of the hollow
const PI = Math.PI;
module.exports = K => {
  const { MAT, F, mix, sm, path, flat, line, ribbon, blend, along, piece, mirror, relief, beads, ball, acanthus, circle, stroke, volute } =
      K,
    { SV, BS, VM, AM } = MAT,
    A = TINES.map(along);
  // one outline for the whole fork: up the front of the nape, round each tine, down the back
  const outline = () => {
    const L = [
      [528, 492, 2],
      [525, 456],
      [519, 424],
      [522, 396],
      [532, 366],
      [524, 336],
      [503, 300],
      [493, 250]
    ];
    TINES.forEach((T, i) => {
      const t0 = i === 0 ? 0.12 : 0.1,
        l = A[i].side(t0, 0.985, -1),
        r = A[i].side(i === 3 ? 0.12 : 0.1, 0.985, 1).reverse(),
        pick = Q => Q.filter((_, j) => j % 9 === 0 || j === Q.length - 1).map(p => [p[0], p[1]]);
      L.push(...pick(l), [...A[i].at(1, 0), 1], ...pick(r));
      if (i < 3) {
        const a = A[i].at(0.02, 1),
          b = A[i + 1].at(0.02, -1);
        L.push([mix(a[0], b[0], 0.2), a[1] - 6], [(a[0] + b[0]) / 2, mix(a[1], b[1], 0.5) + 4], [mix(a[0], b[0], 0.8), b[1] - 6]);
      }
    });
    L.push([693, 250], [686, 304], [660, 346], [617, 373], [582, 398], [567, 426], [568, 458], [576, 492]);
    return L;
  };
  const NAPE = along([
    [552, 492, 24],
    [547, 456, 22],
    [543, 424, 24],
    [552, 396, 30],
    [572, 368, 44],
    [589, 334, 70],
    [594, 296, 91],
    [594, 250, 99],
    [592, 200, 99]
  ]);
  // on each tine: its face, then its thick side, away from the light
  const tine = (T, i) => {
    const s = T.strip,
      f = 0.36 + 0.05 * i;
    return (
      F(
        s(0, 1, -1.2, t => mix(-1.1, -0.3, sm(0, 0.16, t))),
        SV.cj
      ) +
      F(
        s(0, 0.96, t => mix(f, 0.02 - 0.1 * t, sm(0, 0.2, t)), f),
        blend(SV.c, SV.co, 0.55)
      ) +
      F(
        s(0, 1, t => mix(1.2, f, sm(-0.02, 0.14, t)), 1.25),
        SV.co
      ) +
      F(
        s(
          0.03,
          1,
          t => f - 0.02,
          t => f - 0.02 + (0.28 - 0.1 * t) * sm(0, 0.16, t)
        ),
        SV.cn
      ) +
      F(
        s(
          0.06,
          0.94,
          t => 0.84 - 0.1 * Math.sin(PI * t),
          t => 0.84 + 0.11 * Math.sin(PI * t)
        ),
        SV.rf
      ) +
      F(
        s(
          0.06,
          0.5,
          t => -0.62 - 0.14 * Math.sin(PI * t),
          t => -0.62 + 0.16 * Math.sin(PI * t)
        ) +
          s(0.56, 0.62, -0.74, -0.46) +
          s(0.7, 0.98, -0.6, -0.2),
        SV.cl
      )
    );
  };
  const bowl = () => {
    const s = NAPE.strip,
      tail = t => sm(0, 0.5, t);
    return (
      // the nape and the back of the bowl, seen three quarters: light in front, a long dark reflection, a cold bounce behind
      F(
        s(0, 1, 1.2, t => mix(mix(0.4, 0.7, sm(0.3, 0.8, t)), 1.1, sm(0.8, 1, t))),
        SV.cj
      ) +
      F(
        s(0, 1, -1.2, t => mix(mix(-0.36, -0.8, sm(0.3, 0.8, t)), -1.1, sm(0.8, 1, t))),
        SV.co
      ) +
      F(
        s(
          0.0,
          0.7,
          t => mix(-0.44, -0.74, sm(0.2, 1, t)),
          t => mix(-0.02, -0.74, sm(0.1, 1, t))
        ),
        SV.cn
      ) +
      F(
        s(
          0.02,
          0.8,
          t => -0.86 - 0.08 * Math.sin(PI * t),
          t => -0.86 + 0.12 * Math.sin(PI * t)
        ),
        SV.rf
      ) +
      F(
        s(
          0.02,
          0.62,
          t => 0.72 + 0.12 * Math.sin(PI * t),
          t => 0.72 - 0.14 * Math.sin(PI * t)
        ),
        SV.cl
      )
    );
  };
  // what the chaser did: a thread along both edges, a leaf that climbs from the ball
  const thread = k =>
    relief(
      [
        NAPE.side(0.06, 0.93, t => k * mix(0.74, 0.92, sm(0, 1, t)))
          .filter((_, i) => i % 4 === 0)
          .map(p => [p[0], p[1], 1.7])
      ],
      SV,
      { z: 0.8 }
    );
  const nicks = [
    [A[1].at(0.52, -1.02), 5],
    [A[3].at(0.4, 1.02), 6]
  ];
  // where water stood for years: plum, then petrol blue, along the back of the bowl
  const tarnish =
    F(
      flat([
        [696, 236, 1],
        [676, 290],
        [648, 336],
        [604, 366],
        [566, 412, 1],
        [600, 400],
        [660, 372],
        [706, 310]
      ]),
      MAT.TP,
      0.5
    ) +
    F(
      flat([
        [697, 270, 1],
        [680, 312],
        [650, 350],
        [610, 376],
        [576, 412, 1],
        [612, 404],
        [670, 376],
        [712, 320]
      ]),
      MAT.TB,
      0.62
    );
  // the rays chased round the hollow, as round the mirror of a chapel
  const rays = () => {
    const n = 36,
      r = (i, q) => {
        const t = (i / n) * 2 * PI,
          f = 1 + 0.16 * Math.max(0, Math.sin(t)) ** 3;
        return [LIGHT[0] + 5 + Math.cos(t) * 56 * q, LIGHT[1] + 1 + Math.sin(t) * 62 * q * f * 0.98];
      };
    const wedge = (i, a, b, q) => path([r(i + a, 1.24), r(i + 0.5, q), r(i + b, 1.24), r(i + b, 1), r(i + a, 1)]);
    const len = i => (i % 2 ? 1.36 : 1.5),
      N = [...Array(n)].map((_, i) => i);
    return (
      F(N.map(i => wedge(i, 0, 1, len(i))).join(''), SV.co) +
      F(N.map(i => path([r(i, 1.24), r(i + 0.5, len(i)), r(i + 0.5, 1), r(i, 1)])).join(''), SV.cj)
    );
  };
  const fork = () =>
    piece(outline(), SV, {
      as: 'fork',
      moon: 5,
      warm: 4.4,
      w: 5.4,
      under: bowl() + A.map(tine).join('') + tarnish,
      over:
        // in her own art: the window in the bowl, and all along each tine
        (K.art
          ? K.glint(NAPE, SV, -1, { at: [0.72, 0.93, -0.94, -0.62] }) +
            A.map(T =>
              F(
                T.strip(
                  0.12,
                  0.93,
                  t => -0.44 - 0.2 * Math.sin(PI * t),
                  t => -0.44 + 0.16 * Math.sin(PI * t)
                ),
                SV.cl,
                0.92
              )
            ).join('')
          : '') +
        rays() +
        thread(1) +
        thread(-1) +
        nicks.map(([p, r]) => circle(p[0], p[1], r, SV.t)).join('')
    }) +
    acanthus(
      [
        [550, 484, 14],
        [545, 464, 17],
        [541, 442, 15],
        [541, 420, 9],
        [546, 404, 1]
      ],
      SV,
      { n: 3, z: 0.8 }
    );

  // ---------- the ball it turns on, its ring of beads
  const joint = () =>
    ball(552, 478, 33, VM) +
    beads(
      [
        [523, 462],
        [538, 470],
        [556, 472],
        [580, 464]
      ],
      VM,
      4.2
    );

  // ---------- the hollow. A concave mirror: dark above and in front, light where it turns up again, below and behind
  const H = [
    [592, 222],
    [622, 229],
    [643, 251],
    [648, 282],
    [638, 314],
    [617, 340],
    [594, 352],
    [571, 341],
    [550, 315],
    [539, 283],
    [543, 251],
    [563, 229]
  ];
  const about = (L, k, dx = 0, dy = 0) => L.map(p => [LIGHT[0] + (p[0] - LIGHT[0]) * k + dx, LIGHT[1] + (p[1] - LIGHT[1]) * k + dy, p[2]]);
  // a flame, still, that leans as the tines do: x, y its middle, h its height
  const flame = (x, y, h, wd = 0.42) => [
    [x - h * 0.1, y - h * 0.62, 1],
    [x + h * wd * 0.62, y - h * 0.1],
    [x + h * wd * 0.72, y + h * 0.22],
    [x + h * 0.04, y + h * 0.5],
    [x - h * wd * 0.66, y + h * 0.24],
    [x - h * wd * 0.6, y - h * 0.08]
  ];
  const oval = (x, y, a, b) => path([...Array(20)].map((_, i) => [x + Math.cos((i / 10) * PI) * a, y + Math.sin((i / 10) * PI) * b]));
  const lamp = (x, y, h, C = [AM.cn, AM.co, AM.c, AM.cj, '#ffffff']) =>
    C.map((c, i) => F(flat(flame(x, y + i * h * 0.05, h * [1.36, 1.08, 0.82, 0.54, 0.26][i], [0.56, 0.5, 0.46, 0.42, 0.4][i])), c)).join(
      ''
    );
  const face = kind => {
    const [x, y] = LIGHT,
      shout = kind === 'shout',
      hurt = kind === 'hurt',
      off = kind === 'closed',
      dark = blend(BS.cn, BS.t, 0.35);
    const mirrorIn =
      F(
        flat([
          [652, 240, 1],
          [640, 280],
          [622, 312],
          [594, 334],
          [562, 330, 1],
          [594, 362, 1],
          [660, 320, 1]
        ]),
        BS.co
      ) +
      F(
        flat([
          [652, 262, 1],
          [638, 296],
          [618, 324],
          [594, 341],
          [578, 340, 1],
          [596, 360, 1],
          [660, 320, 1]
        ]),
        BS.c
      ) +
      F(
        flat([
          [643, 276, 1],
          [632, 308],
          [614, 331],
          [596, 343, 1],
          [610, 328],
          [627, 304]
        ]),
        BS.cl,
        0.9
      );
    const glow = shout
      ? F(oval(x, y + 4, 70, 78), AM.cn) +
        F(oval(x, y + 10, 52, 60), AM.co) +
        lamp(x, y + 2, 104, [AM.co, AM.c, AM.cj, '#fff3cf', '#ffffff'])
      : off
        ? F(oval(x - 8, y + 6, 9, 13), BS.co) + F(oval(x - 9, y + 5, 4, 7), BS.c)
        : hurt
          ? F(oval(x + 8, y + 20, 26, 26), AM.cn, 0.5) + lamp(x + 8, y + 22, 26, [AM.cn, AM.cn, AM.co, AM.c])
          : F(oval(x, y + 6, 48, 50), AM.cn, 0.34) + F(oval(x, y + 8, 34, 38), AM.cn, 0.5) + lamp(x, y + 6, 52);
    const cracks = hurt
      ? F(
          [
            [
              [562, 226, 3.4],
              [570, 246, 2.6],
              [560, 262, 2.6],
              [576, 284, 2],
              [572, 306, 0.6]
            ],
            [
              [566, 254, 2],
              [588, 250, 1.8],
              [604, 260, 1.4],
              [626, 252, 0.5]
            ],
            [
              [572, 278, 1.8],
              [552, 284, 1.4],
              [542, 280, 0.5]
            ]
          ]
            .map(L => ribbon(L))
            .join(''),
          SV.cl
        )
      : '';
    // the light on the metal around: along the rim, and between the roots of the tines when it blazes
    const spill = shout
      ? A.flatMap((T, i) =>
          [1, -1]
            .filter(k => (i > 0 || k > 0) && (i < 3 || k < 0))
            .map(k => {
              const s = (l, z, c) =>
                F(
                  T.strip(
                    0.02,
                    l,
                    t => k * 1.05,
                    t => k * (1.05 - z * Math.pow(Math.sin(PI * Math.min(1, 0.12 + 0.88 * t)), 0.8))
                  ),
                  c
                );
              return s(0.62, 0.6, AM.co) + s(0.5, 0.46, AM.c) + s(0.34, 0.28, AM.cl);
            })
        ).join('')
      : '';
    const tongue = (x, y, h, w, s) =>
      [
        [1, AM.co],
        [0.74, AM.c],
        [0.46, AM.cl]
      ]
        .map(([z, c]) =>
          F(
            flat([
              [x + s * w * 0.9, y - h * z, 1],
              [x + w * 0.42 * z + s * w * 0.2, y - h * 0.52 * z],
              [x + w * 0.5 * z, y - h * 0.16 * z],
              [x + w * 0.2 * z, y + 10],
              [x - w * 0.2 * z, y + 10],
              [x - w * 0.5 * z, y - h * 0.2 * z],
              [x - w * 0.24 * z + s * w * 0.1, y - h * 0.56 * z]
            ]),
            c
          )
        )
        .join('');
    const fire = shout ? tongue(536, 214, 92, 26, -0.4) + tongue(588, 206, 138, 32, -0.3) + tongue(642, 212, 104, 28, -0.5) : '';
    const rimM = off ? SV : { ...VM, cl: shout ? '#ffffff' : VM.cl };
    const O = about(H, 1.13, 1, 1);
    return (
      spill +
      fire +
      piece(O, rimM, {
        as: 'rim',
        lit: [about(H, 1.06, -7, -6)],
        shade: [
          [
            [660, 236, 1],
            [646, 306],
            [594, 354, 1],
            [690, 360, 1]
          ]
        ],
        moon: 3,
        warm: 3.4,
        w: 4
      }) +
      piece(about(H, 0.98), { ...BS, c: dark }, { as: 'hollow', over: mirrorIn + glow + cracks, w: 4, moon: 0, warm: 0 })
    );
  };
  return { fork, joint, face };
};
Object.assign(module.exports, { TINES, LIGHT });
