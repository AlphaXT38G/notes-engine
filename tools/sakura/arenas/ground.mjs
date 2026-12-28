// The strip the two fight on: one tile that repeats, seen from a little above and without perspective, so that its ends meet.
import { Scene, rnd } from "./facets.mjs";

export const strip = light => {
  const P = 5.6, // one tile, in metres
    w = 2304, // and in points: 1536 of view.js, half as many again
    h = 450,
    a = (20 * Math.PI) / 180,
    S = new Scene({
      w,
      h,
      seed: 9,
      // the line the feet stand on is 90 points (of view.js) down from the top of the tile
      cam: { eye: [P / 2, 50 * Math.sin(a), -50 * Math.cos(a)], at: [P / 2, 0, 0], fov: 1, k: w / P, flat: true, sy: 135 - h / 2 + 20 },
      ...light
    });
  S.layers = ["ground"];
  return {
    S,
    P,
    w,
    h,
    // the same things three times, one tile apart: what goes past one end comes in at the other
    thrice: f => {
      for (const d of [-P, 0, P]) {
        S.r = rnd(77);
        f(d, rnd(41));
      }
    }
  };
};
