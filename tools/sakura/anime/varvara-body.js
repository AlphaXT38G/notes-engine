// Varvara's trunk: the shell of her bust, that her head sits on, and her waist, that goes down inside the skirt. The gold seam between
// them is where she opens. Her kerchief's two tails and a great peony are painted on her breast.
//   module(pens) -> { bust(T), waist(T): T: turned() (varvara-things.js draws them empty, seen from elsewhere); parts() }
const { TURN, AXIS } = require('./varvara-joints.js');
module.exports = K => {
  const { MAT, PAINT, F, turned, lacquer, lip, piece } = K,
    P = require('./varvara-pattern.js')(K),
    { BL, VR, WD } = MAT;
  const specks = (f, L) => F(L.map((q, i) => P.blob(f, q[0], q[1], i % 2 ? 2 : 2.8)).join(''), PAINT.gold);
  // ---------- the bust
  const bust = T => {
    const f = T.map(-0.24, 540, 146),
      // an end of the kerchief: its folds, its border of gold, its fringe
      tail = (s, dark) => {
        const A = [
            [4, -124],
            [-10, -100],
            [-34, -62],
            [-56, -34]
          ],
          B = [
            [4, -124],
            [12, -98],
            [2, -60],
            [-16, -22]
          ],
          q = (t, k) => {
            const i = Math.min(2, Math.floor(t * 3)),
              u = t * 3 - i,
              e = (L, j) => K.mix(L[i][j], L[i + 1][j], u);
            return [s * K.mix(e(A, 0), e(B, 0), k), K.mix(e(A, 1), e(B, 1), k)];
          },
          zone = (t0, t1, k0, k1) =>
            P.shape(f, [
              [...q(t0, k0), 1],
              q((t0 + t1) / 2, k0),
              [...q(t1, k0), 1],
              [...q(t1, k1), 1],
              q((t0 + t1) / 2, k1),
              [...q(t0, k1), 1]
            ]);
        let fringe = '';
        for (let i = 0; i <= 8; i++) {
          const a = q(1, i / 8);
          fringe += P.thin(f, [a, [a[0] - s * 3, a[1] + 7], [a[0] - s * 4, a[1] + 14]], 3.4);
        }
        return (
          F(fringe, PAINT.gold) +
          F(zone(0, 1, 0, 1), dark ? PAINT.wine : PAINT.red) +
          F(zone(0, 1, 0.62, 1), dark ? VR.cn : PAINT.wine) +
          F(zone(0.1, 0.9, 0.16, 0.34), dark ? PAINT.red : PAINT.coral) +
          F(zone(0.86, 0.93, 0, 1) + zone(0.96, 1, 0, 1), PAINT.gold) +
          F(
            P.thin(f, [q(0.05, 0), q(0.4, 0), q(0.7, 0), q(1, 0)], 3) + P.thin(f, [q(0.05, 1), q(0.4, 1), q(0.7, 1), q(1, 1)], 3),
            PAINT.light
          )
        );
      };
    const painted =
      P.rowan(
        f,
        [
          [-50, 30],
          [-92, 4],
          [-124, -52]
        ],
        6,
        32
      ) +
      P.rowan(
        f,
        [
          [52, 26],
          [104, 0],
          [140, -56]
        ],
        6,
        34
      ) +
      P.leaf(f, [
        [30, 60, 2],
        [66, 78, 9],
        [104, 60, 1]
      ]) +
      P.leaf(f, [
        [-30, 60, 2],
        [-58, 78, 8],
        [-84, 56, 1]
      ]) +
      P.leaf(f, [
        [0, 60, 2],
        [10, 92, 8],
        [4, 122, 1]
      ]) +
      P.tendril(f, 40, 70, 1.1, 70, -1, 2.8) +
      P.berries(f, 98, -34, 8, 9.4, { seed: 5 }) +
      P.berries(f, -96, -30, 7, 9, { seed: 8 }) +
      P.peony(f, 0, 18, 70, { seed: 9 }) +
      specks(f, [
        [-52, 92],
        [52, 96],
        [28, 108],
        [-24, 104],
        [-70, -16],
        [72, -22],
        [62, -46],
        [-64, -44],
        [118, 24],
        [-112, 22],
        [84, 40]
      ]) +
      tail(-1, 1) +
      tail(1, 0) +
      F(
        P.shape(f, [
          [-13, -132],
          [0, -138],
          [13, -131],
          [15, -116],
          [2, -108],
          [-13, -116]
        ]),
        PAINT.red
      ) +
      F(
        P.shape(f, [
          [-9, -131],
          [2, -134],
          [9, -128],
          [0, -124]
        ]),
        PAINT.coral
      ) +
      F(
        P.thin(
          f,
          [
            [-14, -120],
            [0, -110],
            [15, -118]
          ],
          3
        ),
        PAINT.light
      );
    // where she was knocked
    const worn =
      K.chip(T.map(0.34, 640), 0, 0, 9, 6, { long: 2.2 }) +
      K.chip(T.map(-0.62, 618), 0, 0, 5, 9) +
      K.chip(T.map(0.98, 470), 0, 0, 8, 12, { a: 0.6 }) +
      K.crack(
        T.down(0.52, 560, 640).filter((_, i) => i % 3 === 0),
        2,
        4,
        { lip: BL.edge }
      );
    return piece(T.outline(T.y0, T.y1, { near: 1 }), BL, {
      as: 'lacquer',
      moon: 6,
      warm: 6,
      w: 5.6,
      lit: [T.strip(-1.36, u => -0.7 + 0.08 * Math.sin(u * 5), 400, 660)],
      over:
        painted +
        lacquer(T, 412, 656, { t: -0.98, low: 0.9, high: 0.08 }) +
        worn +
        // the ball her head turns on
        F(T.band(T.y0 - 4, 404), WD.co) +
        F(T.band(T.y0 - 4, 404, -1.3, -0.2), WD.c) +
        F(T.band(356, 359) + T.band(376, 379) + T.band(398, 405), WD.cn),
      top: lip(T, 655, 13, { k: 1.03 })
    });
  };
  // ---------- the waist: grooves of gold on vermilion
  const waist = T =>
    piece(T.outline(T.y0, T.y1, { near: 1, foot: 'hid', top: 'hid' }), VR, {
      as: 'lacquer',
      moon: 5,
      warm: 5,
      w: 5.2,
      lit: [T.strip(-1.3, -0.5)],
      over:
        lip(T, 682, 5, { k: 1 }) +
        P.border(T, 690, 14, { a: PAINT.gold, b: PAINT.light }) +
        lip(T, 706, 5, { k: 1 }) +
        lacquer(T, 664, 730, { t: -0.7, w: 0.12, high: 0.24 }) +
        F(T.band(730, T.y1), WD.co)
    });
  return { bust, waist, parts: () => ({ chest: bust(turned(TURN.chest, AXIS)), belly: waist(turned(TURN.belly, AXIS)) }) };
};
