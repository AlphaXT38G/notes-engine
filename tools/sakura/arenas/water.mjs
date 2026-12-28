// Still water, in facets: what stands over it seen again upside down, dimmer, under a skin of slivers.
//   A plane that has water is left open there: what the slivers and the reflections do not cover shows the plane behind it.
import { Scene, sub, add, mul, dot, lerp3, hex } from "./facets.mjs";

export class Wet extends Scene {
  // what is over `level` seen in the water: c its colour, keep how much of a thing is left in it, low: down to which line of the picture
  mirror(level, { layer = "main", c = "#123458", keep = 0.6, low = this.h, only = () => true } = {}) {
    const was = this.layer,
      F = p => [p[0], 2 * level - p[1], p[2]],
      C = hex(c),
      mats = new Map(),
      mat = m => mats.get(m) || (mats.set(m, { ...m, noshade: true, glow: m.glow || 0.001, al: 1 }), mats.get(m));
    this.layer = layer;
    for (const t of this.tris.slice()) {
      if (t.layer !== layer || t.of || t.m.sliver || !only(t)) continue;
      // only the part of it that is out of the water
      let ps = [t.a, t.b, t.c];
      if (ps.every(p => p[1] <= level + 0.005)) continue;
      if (ps.some(p => p[1] < level)) {
        const q = [];
        ps.forEach((p, i) => {
          const n = ps[(i + 1) % 3];
          if (p[1] >= level) q.push(p);
          if (p[1] >= level !== n[1] >= level) q.push(lerp3(p, n, (level - p[1]) / (n[1] - p[1])));
        });
        ps = q;
      }
      ps = ps.map(F);
      const at = ps.map(p => this.project(p));
      if (at.some(p => p[2] < 1) || at.every(p => p[1] > low) || at.every(p => p[0] < 0) || at.every(p => p[0] > this.w)) continue;
      for (let i = 2; i < ps.length; i++) {
        const n = [t.n[0], -t.n[1], t.n[2]];
        this.tris.push({ a: ps[0], b: ps[i - 1], c: ps[i], n, m: mat(t.m), j: t.j, layer, of: t, sea: C, keep });
      }
    }
    this.layer = was;
  }
  tint(t) {
    if (!t.of) return super.tint(t);
    const s = t.of,
      [lit, dark] = s.tint || (s.tint = super.tint(s)),
      g = mul(add(add(s.a, s.b), s.c), 1 / 3),
      up = dot(s.n, this.L) * (dot(s.n, sub(g, this.C.eye)) > 0 ? -1 : 1) > 0,
      far = this.maps && this.maps[s.layer === "back"],
      c = s.m.glow || (up && !(far && far(g))) ? lit : dark,
      k = s.m.glow ? Math.min(1, t.keep * 1.25) : t.keep,
      q = lerp3(t.sea, c, k);
    return [q, q];
  }
  // the point of the level `y` that is seen at (px, py) of the picture
  onto(px, py, y) {
    const C = this.C || (this.C = this.camera()),
      u = (px - C.cx) / C.k,
      v = -(py - C.cy) / C.k,
      d = add(C.f, add(mul(C.r, u), mul(C.u, v)));
    return add(C.eye, mul(d, (y - C.eye[1]) / d[1]));
  }
  // one sliver of the skin, w x h points of the picture
  sliver(px, py, w, h, y, m, r = this.r) {
    const k = () => (r() - 0.5) * 0.5,
      P = [
        [-0.5, k() * 0.3],
        [-0.18 + k() * 0.3, -0.5],
        [0.22 + k() * 0.3, -0.42],
        [0.5, k() * 0.3],
        [0.16 + k() * 0.3, 0.5],
        [-0.24 + k() * 0.3, 0.42]
      ].map(([a, b]) => this.onto(px + a * w, py + b * h, y));
    if (P.some(p => p[2] < 1)) return;
    for (let i = 2; i < P.length; i++) this.tri(P[0], P[i - 1], P[i], m);
  }
  // the skin of the level `y`: n slivers from the line `top` of the picture down over `tall` points; warm under a lamp, bright on the path of the moon.
  //   dry(p): no water there; M: skin, skin2 (dark, less dark), glint, warm
  skin(y, { n, top, tall, far = 95, dry = () => false, path = -999, wide = 74, high = 7, M, r = this.r }) {
    const lamps = this.lights.filter(l => l.layer === "main" && l.k && l.p[1] < high).map(l => [...this.project(l.p), l.R]);
    for (let i = 0; i < n; i++) {
      const k = Math.pow(r(), 0.8),
        py = top + k * tall,
        px = r() * this.w,
        p = this.onto(px, py, y);
      if (p[2] > far || dry(p)) continue;
      const hot = lamps.some(l => Math.abs(px - l[0]) < 5 + (l[3] * 60) / l[2] && p[2] < l[2] + 1 && p[2] > l[2] * 0.45),
        lit = Math.abs(px - path + (r() - 0.5) * 60) < wide,
        q = r(),
        m = hot && q < 0.42 ? M.warm : lit && q < 0.55 ? M.glint : q < 0.42 ? M.skin : q < 0.8 ? M.skin2 : q < 0.84 ? M.glint : null;
      if (m) this.sliver(px, py, (m === M.warm ? 14 : 26) + r() * 60 * (0.5 + k), 1.6 + k * 5 * (0.4 + r()), y + 0.012, m, r);
    }
  }
}
