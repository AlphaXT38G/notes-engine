// What Silverine holds, and the things of her table the game takes out: weapon() -> her carving fork, { svg, x, y, w, h } told from the
// hand that holds it, its point along +x; extra() -> { tine, plate, knife, candle, cloche, fork, dish }, each { svg, w, h }.
// (the last three: silverine-cloche.js; cloth is only for the picture: the game drives her napkin and lays the table cloth by itself)
const PI = Math.PI;
module.exports = K => {
  const { MAT, F, mix, sm, path, flat, piece, tube, metal, beads, ball, relief, volute, ribbon, circle, blend } = K,
    { SV, BS, VM, IR, CL, CD } = MAT,
    G = require('./silverine-cloche.js')(K);
  // ---------- the carving fork: black iron, two tines, its shaft twisted as the bars of a gate. It is drawn as she points it, to the left,
  // then turned round: so the moon falls on it from above
  const weapon = () => {
    const rod = (a, b, r, M = IR, o = {}) =>
      tube(
        [
          [a, 0, r],
          [mix(a, b, 0.5), 0, r],
          [b, 0, r]
        ],
        M,
        { side: 1, w: 4, moon: 3, warm: 2.4, ...o }
      );
    const ring = (x, r, w, M) =>
      tube(
        [
          [x, -r, w],
          [x - 2, 0, w * 1.15],
          [x, r, w]
        ],
        M,
        { side: 1, w: 3.6, moon: 2, warm: 2, streak: 0 }
      );
    // a tine: out of the yoke, wide, then straight and long, a little bowed
    const tine = k =>
      tube(
        [
          [-192, 3 * k, 11],
          [-212, 19 * k, 12],
          [-240, 33 * k, 11.6],
          [-296, 37 * k, 10.8],
          [-384, 34 * k, 9.6],
          [-470, 29 * k, 7.8],
          [-538, 24 * k, 4.8],
          [-576, 20 * k, 0.6]
        ],
        IR,
        { side: 1, w: 4.6, moon: 4, warm: 3, seed: k + 3 }
      );
    // the twist: slanted lights along the bar
    let twist = '',
      dark = '';
    for (let x = -186; x < -66; x += 15) {
      twist += ribbon([
        [x, 10, 0.6],
        [x + 5, 0, 2.8],
        [x + 11, -10, 0.8]
      ]);
      dark += ribbon([
        [x + 7, 9, 1],
        [x + 12, 0, 2.6],
        [x + 18, -9, 1]
      ]);
    }
    const loop = [...Array(19)].map((_, i) => [262 + Math.cos((i / 18) * 2 * PI) * 17, Math.sin((i / 18) * 2 * PI) * 17, 4.6]);
    const svg =
      tube(loop, IR, { side: -1, w: 3.8, moon: 2, warm: 2, streak: 0 }) +
      rod(250, 40, 8.6) +
      rod(-204, -52, 10.4, IR, { over: F(dark, IR.cn) + F(twist, IR.cl, 0.85) }) +
      // the grip: silver wire on black, between two collars of vermeil
      rod(62, -56, 10.4, BS, {
        over: F(
          [...Array(13)]
            .map((_, i) =>
              ribbon([
                [56 - i * 9, -10, 1.3],
                [53 - i * 9, 0, 1.9],
                [54 - i * 9, 10, 1.1]
              ])
            )
            .join(''),
          SV.cj
        )
      }) +
      ring(66, 13, 4.8, VM) +
      ring(-60, 14, 4.8, VM) +
      ring(-69, 18, 4, IR) +
      ring(150, 12, 4.2, IR) +
      ring(236, 12, 4.2, IR) +
      tine(-1) +
      tine(1) +
      ring(-196, 16, 5.6, VM);
    const x = -288,
      y = -58,
      w = 874,
      h = 116;
    return { svg: `<g transform="translate(${-x} ${-y}) rotate(180)">${svg}</g>`, x, y, w, h };
  };
  // ---------- the things of her table. Each is told in its own box, its foot at the bottom of it
  // a great tine that comes out of the ground, bent as those of her head
  const tine = () => {
    const A = K.along([
      [128, 640, 50],
      [126, 560, 46],
      [134, 430, 41],
      [132, 290, 35],
      [112, 150, 25],
      [76, 44, 9],
      [58, 8, 0.8]
    ]);
    return (
      tube(A, SV, {
        side: 1,
        w: 6,
        moon: 7,
        warm: 6,
        root: 1,
        glint: 0.42,
        over:
          F(
            A.strip(0, 0.3, t => 0.3 + 0.5 * t, 1.2),
            MAT.TP,
            0.5
          ) +
          F(
            A.strip(0, 0.2, t => 0.1 + 0.9 * t, 1.2),
            MAT.TB,
            0.6
          ) +
          F(
            path([
              ...A.side(0, 0.16, -1.2),
              ...[...Array(9)].map((_, i) => A.at(0.15 - 0.03 * Math.abs(Math.sin(i * 1.9)), -1 + i / 4)),
              ...A.side(0, 0.16, 1.2).reverse()
            ]),
            SV.cn,
            0.62
          )
      }) +
      K.scroll(
        [
          [122, 560, 4],
          [114, 500, 4],
          [120, 430, 4],
          [118, 360, 4]
        ],
        SV,
        { n: 4, r: 17, end: 10, w: 3 }
      )
    );
  };
  // a plate of porcelain, tilted: blue flowers on its rim, a thread of gold
  const plate = () => {
    const ring = (r, n = 40, dy = 0) =>
        [...Array(n)].map((_, i) => [120 + Math.cos((i / n) * 2 * PI) * 112 * r, 60 + dy + Math.sin((i / n) * 2 * PI) * 50 * r]),
      PO = MAT.PO || { c: '#dfe2f3', cj: '#ffffff', co: '#a5acd6', cn: '#666ca6', cl: '#ffffff', fr: MAT.SV.fr, t: MAT.SV.t },
      open = P => ({ P, open: P.map(() => false) }),
      BL = K.art ? '#33466f' : '#3a4fa0';
    let d = '',
      e = '';
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * 2 * PI,
        q = (r, z) => [120 + Math.cos(a + z) * 112 * r, 58 + Math.sin(a + z) * 50 * r];
      if (i % 2) d += flat([[...q(0.76, 0), 1], q(0.84, -0.09), [...q(0.93, 0), 1], q(0.84, 0.09)]);
      else e += flat([[...q(0.79, -0.13), 1], q(0.86, 0), [...q(0.79, 0.13), 1], q(0.9, 0)]);
    }
    const band = (a, b, c, o) => F(path(ring(a, 40, -2)) + path(ring(b, 40, -2).reverse()), c, o);
    return (
      piece(
        open(ring(1, 40, 8)),
        { ...PO, c: PO.co },
        {
          w: 5,
          moon: 0,
          warm: 5,
          as: 'metal',
          shade: [
            [
              [120, 40, 1],
              [240, 40, 1],
              [240, 130, 1],
              [120, 130, 1]
            ]
          ],
          over: ''
        }
      ) +
      piece(open(ring(1, 40, -2)), PO, {
        w: 4.6,
        moon: 5,
        warm: 4,
        as: 'metal',
        over:
          F(
            flat([
              [0, 20, 1],
              [60, 0],
              [130, 6],
              [90, 40],
              [40, 90],
              [0, 90, 1]
            ]),
            PO.cj
          ) +
          F(
            flat([
              [240, 30, 1],
              [206, 66],
              [150, 96],
              [100, 112, 1],
              [240, 120, 1]
            ]),
            PO.co,
            0.8
          ) +
          F(d, BL) +
          F(e, BL, 0.8) +
          band(0.99, 0.955, VM.c) +
          F(path(ring(0.68, 40, 0)), PO.co) +
          F(path(ring(0.655, 40, 2)), PO.c) +
          F(
            flat([
              [60, 50, 1],
              [90, 34],
              [130, 34, 1],
              [100, 46],
              [76, 62, 1]
            ]),
            PO.cj
          ) +
          band(0.665, 0.64, BL, 0.7)
      })
    );
  };
  // a table knife as long as a sword, its point to the right: a pistol grip with a shell, a wide blade
  const knife = () =>
    metal(
      [
        [196, 26, 1],
        [300, 20],
        [420, 20],
        [486, 34],
        [514, 58, 1],
        [470, 64],
        [380, 66],
        [280, 64],
        [204, 58, 1]
      ],
      SV,
      {
        dir: 0,
        side: 1,
        w: 5,
        moon: 5,
        warm: 4,
        over:
          K.relief(
            [
              [
                [214, 34, 1],
                [320, 29, 1.6],
                [420, 30, 1.6],
                [470, 40, 0.6]
              ]
            ],
            SV
          ) +
          F(
            flat([
              [380, 50, 1],
              [430, 48],
              [462, 56],
              [440, 66, 1],
              [390, 68, 1]
            ]),
            MAT.WN.c,
            0.75
          )
      }
    ) +
    metal(
      [
        [18, 56],
        [10, 40],
        [22, 22],
        [48, 18],
        [90, 26],
        [140, 28],
        [186, 24, 1],
        [190, 60, 1],
        [140, 56],
        [92, 58],
        [58, 68],
        [32, 68]
      ],
      SV,
      { dir: 0, side: 1, w: 5, moon: 4, warm: 4 }
    ) +
    K.scroll(
      [
        [172, 43, 4],
        [130, 41, 4],
        [92, 42, 4],
        [66, 42, 4]
      ],
      SV,
      { n: 4, r: 7, end: 9, w: 2 }
    ) +
    K.shell((a, r) => [52 - Math.cos(mix(-1.4, 1.4, a)) * 42 * r, 43 + Math.sin(mix(-1.4, 1.4, a)) * 25 * r], 6, VM, {
      w: 3.6,
      moon: 2,
      warm: 2,
      rings: [0.84]
    }) +
    tube(
      [
        [196, 18, 6],
        [199, 42, 7],
        [196, 66, 6]
      ],
      VM,
      { side: 1, w: 4, moon: 2, warm: 2, streak: 0 }
    );
  // a candlestick, lit
  const candle = () => {
    const turned = (L, M, o = {}) => {
      const P = [...L.map(q => [80 - q[0], q[1], q[2] || 0]), ...[...L].reverse().map(q => [80 + q[0], q[1], q[2] || 0])];
      return metal(P, M, { dir: PI / 2, side: -1, w: 5, moon: 4, warm: 5, ...o });
    };
    const AM = MAT.AM,
      flame = (h, w, c, dy = 0) =>
        F(
          flat([
            [77, 92 + dy - h, 1],
            [80 + w * 0.8, 92 + dy - h * 0.42],
            [80 + w, 92 + dy - h * 0.14],
            [80, 92 + dy],
            [80 - w, 92 + dy - h * 0.16],
            [80 - w * 0.7, 92 + dy - h * 0.46]
          ]),
          c
        );
    const wax = piece(
      [
        [62, 112, 1],
        [72, 106],
        [90, 107],
        [98, 113, 1],
        [98, 150],
        [103, 172],
        [98, 184],
        [97, 214, 1],
        [63, 214, 1],
        [62, 178],
        [57, 166],
        [62, 150]
      ],
      CL,
      {
        as: 'cloth',
        shade: [
          [
            [84, 104, 1],
            [88, 150],
            [84, 214, 1],
            [110, 214, 1],
            [110, 104, 1]
          ]
        ],
        lit: [
          [
            [58, 104, 1],
            [80, 104, 1],
            [72, 140],
            [68, 214, 1],
            [58, 214, 1]
          ]
        ],
        w: 4.6,
        moon: 4,
        warm: 4
      }
    );
    return (
      circle(80, 66, 62, AM.c, 0.12) +
      circle(80, 66, 44, AM.c, 0.18) +
      wax +
      F(
        ribbon([
          [80, 110, 2],
          [81, 98, 2.2],
          [79, 88, 1.4]
        ]),
        MAT.SV.t
      ) +
      flame(82, 16, AM.co) +
      flame(68, 12.5, AM.c, -1) +
      flame(48, 8.5, AM.cj, -2) +
      flame(26, 5, '#ffffff', -3) +
      turned(
        [
          [14, 236],
          [10, 262],
          [22, 288],
          [24, 306],
          [12, 330],
          [10, 344],
          [26, 356]
        ],
        SV
      ) +
      turned(
        [
          [28, 206, 1],
          [30, 216],
          [16, 238, 1]
        ],
        SV,
        { dir: undefined }
      ) +
      turned(
        [
          [18, 350, 1],
          [28, 366],
          [58, 380],
          [70, 398],
          [72, 412, 1]
        ],
        SV
      ) +
      [
        [244, 13],
        [344, 14],
        [356, 24]
      ]
        .map(([y, r]) =>
          tube(
            [
              [80 - r, y - 2, 4.6],
              [80, y + 2, 5.2],
              [80 + r, y - 2, 4.6]
            ],
            VM,
            { side: -1, w: 3.6, moon: 2, warm: 2, streak: 0 }
          )
        )
        .join('') +
      beads(
        [
          [16, 402],
          [46, 409],
          [80, 411],
          [114, 409],
          [144, 402]
        ],
        VM,
        3.8
      )
    );
  };
  // the table cloth thrown open from the right: its far edge flies on the left
  const cloth = () =>
    K.drape(
      [
        [690, 66, 12],
        [604, 122, 46],
        [496, 186, 96],
        [364, 214, 138],
        [222, 194, 158],
        [66, 212, 170]
      ],
      CL,
      CD,
      {
        n: 7,
        seed: 3,
        hem: 0.026,
        stain: 0.8,
        lace: 26,
        gap: 27,
        rows: 6,
        cols: 5,
        root: 0.1,
        w: 5.4,
        moon: 7,
        warm: 6,
        side: -1,
        cut: k => 0.94 + 0.05 * Math.sin(k * 5)
      }
    );
  const extra = () => ({
    tine: { svg: tine(), w: 200, h: 620 },
    plate: { svg: plate(), w: 240, h: 124 },
    knife: { svg: knife(), w: 520, h: 90 },
    candle: { svg: candle(), w: 160, h: 420 },
    cloche: { svg: G.cloche(), w: 960, h: 720 },
    fork: { svg: G.fork(), w: 160, h: 620 },
    dish: { svg: G.dish(), w: 860, h: 190 }
  });
  return { weapon, extra, cloth };
};
