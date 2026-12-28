// The arenas' renderer: volumes cut in facets, flat tints, no outline and no gradient (the "facettes" style of da-skill).
//   A scene is a heap of triangles, each with a material (a ramp of colours, dark to light). The light picks ONE tint of the
//   ramp for a whole facet; shadows are cast for real (their edges cut the facets), lanterns warm the facets around them step
//   by step, and the distance fades to the colour of the night. No browser, no dependency: node only, a few seconds a picture.
import { deflateSync } from "node:zlib";

export const rnd = seed => {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
};
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = a => mul(a, 1 / (Math.hypot(...a) || 1));
export const lerp = (a, b, k) => a + (b - a) * k;
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const ramp = (...hs) => hs.map(hex);

export class Scene {
  // w, h: the picture in points; cam: { eye, at, fov } (fov: the height of the picture, degrees); shift: moves the horizon
  constructor(o) {
    Object.assign(
      this,
      { ss: 2, amb: 0.2, sky: 0.22, kd: 0.8, rim: 0, fogTop: 0, tris: [], lights: [], flats: [], layer: "main", seed: 1 },
      o
    );
    this.r = rnd(this.seed);
  }
  on(layer, f) {
    const was = this.layer;
    this.layer = layer;
    f();
    this.layer = was;
    return this;
  }
  tri(a, b, c, m, o) {
    const n = cross(sub(b, a), sub(c, a)),
      l = Math.hypot(...n);
    if (l < 1e-9) return;
    this.tris.push({ a, b, c, n: mul(n, 1 / l), m, o, j: this.r() - 0.5, layer: this.layer });
  }
  // a flat face of any number of points (convex), cut in a fan: each blade of the fan has a tint of its own
  face(ps, m, o) {
    if (ps.length > 4) {
      const c = mul(ps.reduce(add), 1 / ps.length);
      for (let i = 0; i < ps.length; i++) this.tri(c, ps[i], ps[(i + 1) % ps.length], m, o);
    } else for (let i = 2; i < ps.length; i++) this.tri(ps[0], ps[i - 1], ps[i], m, o);
  }
  light(p, o) {
    this.lights.push({ p, R: 6, k: 1, c: hex("#ffb14a"), halo: 1, layer: this.layer, ...o });
  }
  // a shape laid flat on the picture, in points of the picture (sky, aurora, moon)
  flat(ps, c, al = 1, o = {}) {
    this.flats.push({ ps, c: typeof c === "string" ? hex(c) : c, al, layer: this.layer, ...o });
  }

  camera() {
    const { eye, at, fov } = this.cam,
      f = unit(sub(at, eye)),
      r = unit(cross([0, 1, 0], f)),
      u = cross(f, r),
      k = this.cam.k || this.h / 2 / Math.tan((fov * Math.PI) / 360);
    return { eye, f, r, u, k, flat: this.cam.flat, cx: this.w / 2 + (this.cam.sx || 0), cy: this.h / 2 + (this.cam.sy || 0) };
  }
  project(p) {
    const C = this.C || (this.C = this.camera()),
      d = sub(p, C.eye),
      z = dot(d, C.f);
    return [C.cx + (dot(d, C.r) / z) * C.k, C.cy - (dot(d, C.u) / z) * C.k, z];
  }

  // the two colours of a facet: in the light, in the shadow
  tint(t) {
    const { m, n } = t,
      C = this.C,
      g = mul(add(add(t.a, t.b), t.c), 1 / 3),
      away = sub(g, C.eye),
      dist = Math.hypot(...away),
      N = dot(n, away) > 0 ? mul(n, -1) : n,
      last = m.c.length - 1,
      sun = Math.max(0, dot(N, this.L)),
      // what the sky gives: more on what looks up
      sky = this.amb + this.sky * (0.5 + 0.5 * N[1]),
      rim = this.rim ? this.rim * Math.pow(Math.max(0, dot(N, this.RL)), 2) : 0,
      jit = t.j * (m.jit === undefined ? 0.13 : m.jit),
      pick = v => {
        const q = Math.round(clamp(v + jit) * last * 2) / 2,
          i = Math.floor(q);
        return lerp3(m.c[i], m.c[Math.min(last, i + 1)], q - i);
      };
    let lit = pick(sky + this.kd * sun + rim),
      dark = pick(sky * 0.86 + rim * 0.6);
    if (m.glow) lit = dark = pick(m.glow + t.j * 0.3);
    else
      for (const l of this.lights) {
        const d = sub(l.p, g),
          q = Math.hypot(...d);
        if (q > l.R) continue;
        const face = Math.max(m.soft || 0.12, dot(N, d) / (q || 1)),
          a = Math.round(clamp((m.lamp || 1) * l.k * face * Math.pow(1 - q / l.R, 1.5) * 1.5 + jit * 0.3) * 6) / 6;
        if (!a) continue;
        // the night's blue goes to amber through rose: straight, it would go through khaki
        const own = m.c[Math.max(0, last - 1)],
          to = mul(l.c, 0.5 + (0.5 * (own[0] * 0.4 + own[1] * 0.4 + own[2] * 0.2)) / 255),
          warm = c => lerp3(lerp3(c, l.via || [176, 78, 104], Math.min(0.62, a * 1.1)), to, a * a * 0.4 + a * 0.55);
        lit = warm(lit);
        dark = warm(dark);
      }
    if (this.fog && !m.nofog) {
      const F = this.fog,
        far = clamp((dist - F.from) / (F.to - F.from)),
        low = F.low ? clamp(1 - (g[1] - (F.base || 0)) / F.low) * (F.lowk || 0.5) * clamp(dist / F.to + 0.15) : 0,
        k = Math.min(F.max || 0.9, Math.pow(far, F.pow || 1) * (F.max || 0.9) + low) * (m.glow ? 0.45 : 1);
      lit = lerp3(lit, F.c, k);
      dark = lerp3(dark, F.c, k);
    }
    return [lit, dark];
  }

  // one map for what is far, another, finer, for the rest
  shadowMap(far) {
    const n = this.smap || 6144,
      L = this.L,
      r = unit(cross([0, 1, 0.01], L)),
      u = cross(L, r),
      list = this.tris.filter(t => !t.m.glow && !t.m.noshade && (t.layer === "back") === far);
    let x0 = 1e9,
      x1 = -1e9,
      y0 = 1e9,
      y1 = -1e9;
    const P = p => [dot(p, r), dot(p, u), dot(p, L)];
    const ts = list.map(t => [P(t.a), P(t.b), P(t.c)]);
    for (const t of ts)
      for (const p of t) {
        x0 = Math.min(x0, p[0]);
        x1 = Math.max(x1, p[0]);
        y0 = Math.min(y0, p[1]);
        y1 = Math.max(y1, p[1]);
      }
    const k = (n - 4) / Math.max(x1 - x0, y1 - y0, 0.01),
      bias = 3.2 / k,
      z = new Float32Array(n * n).fill(-1e9);
    for (const t of ts) {
      const [a, b, c] = t.map(p => [(p[0] - x0) * k + 2, (p[1] - y0) * k + 2, p[2]]);
      fill(a, b, c, n, n, (i, d) => {
        if (d > z[i]) z[i] = d;
      });
    }
    return p => {
      const X = Math.round((dot(p, r) - x0) * k + 2),
        Y = Math.round((dot(p, u) - y0) * k + 2);
      return X >= 0 && Y >= 0 && X < n && Y < n && z[Y * n + X] > dot(p, L) + bias;
    };
  }

  // the picture of some layers: RGBA, at the size asked for
  render(layers) {
    const has = Array.isArray(layers) ? l => layers.includes(l) : l => l === layers,
      s = this.ss,
      W = this.w * s,
      H = this.h * s;
    this.C = this.camera();
    this.L = unit(this.sun);
    this.RL = this.rimFrom ? unit(this.rimFrom) : [0, 0, 1];
    const C = this.C,
      id = new Int32Array(W * H).fill(-1),
      zb = new (C.flat ? Float64Array : Float32Array)(W * H).fill(C.flat ? -9 : 0),
      out = new Float32Array(W * H * 4),
      list = this.tris.filter(t => has(t.layer)),
      near = this.near || 0.3;
    for (const f of this.flats)
      if (has(f.layer) && !f.over)
        paint(
          out,
          W,
          H,
          f.ps.map(p => [p[0] * s, p[1] * s]),
          f.c,
          f.al,
          f.add
        );
    const V = p => {
      const d = sub(p, C.eye);
      return [dot(d, C.r), dot(d, C.u), dot(d, C.f)];
    };
    // flat: no perspective (a tile that repeats); the depth is then kept as a small number that grows towards us
    const S = C.flat
      ? v => [(C.cx + v[0] * C.k) * s, (C.cy - v[1] * C.k) * s, 1 - v[2] / 1000]
      : v => [(C.cx + (v[0] / v[2]) * C.k) * s, (C.cy - (v[1] / v[2]) * C.k) * s, 1 / v[2]];
    list.forEach((t, i) => {
      let ps = [V(t.a), V(t.b), V(t.c)];
      if (ps.every(p => p[2] < near)) return;
      if (ps.some(p => p[2] < near)) {
        const q = [];
        ps.forEach((p, k) => {
          const n = ps[(k + 1) % 3];
          if (p[2] >= near) q.push(p);
          if (p[2] >= near !== n[2] >= near) q.push(lerp3(p, n, (near - p[2]) / (n[2] - p[2])));
        });
        ps = q;
      }
      const q = ps.map(S);
      for (let k = 2; k < q.length; k++)
        fill(q[0], q[k - 1], q[k], W, H, (at, z) => {
          if (z > zb[at]) {
            zb[at] = z;
            id[at] = i;
          }
        });
    });
    const tints = new Array(list.length),
      far = has("back"),
      maps = (this.maps = this.maps || {}),
      dark = maps[far] || (maps[far] = this.shadowMap(far));
    for (let y = 0, at = 0; y < H; y++)
      for (let x = 0; x < W; x++, at++) {
        const i = id[at];
        if (i < 0) continue;
        const t = list[i],
          c = tints[i] || (tints[i] = this.tint(t));
        let k = 0;
        if (!t.m.glow && dot(t.n, this.L) * (dot(t.n, sub(t.a, C.eye)) > 0 ? -1 : 1) > 0) {
          const z = C.flat ? (1 - zb[at]) * 1000 : 1 / zb[at],
            q = C.flat ? 1 : z,
            vx = (((x + 0.5) / s - C.cx) / C.k) * q,
            vy = (-((y + 0.5) / s - C.cy) / C.k) * q,
            p = [0, 1, 2].map(j => C.eye[j] + C.f[j] * z + C.r[j] * vx + C.u[j] * vy);
          k = dark(p) ? 1 : 0;
        } else k = 1;
        const q = c[k],
          al = t.m.al === undefined ? 1 : t.m.al,
          j = at * 4,
          b = out[j + 3];
        out[j] = lerp(out[j], q[0], al);
        out[j + 1] = lerp(out[j + 1], q[1], al);
        out[j + 2] = lerp(out[j + 2], q[2], al);
        out[j + 3] = b + (1 - b) * al;
      }
    // what shines: a few rings of a polygon, one over the other
    for (const l of this.lights)
      if (l.halo && has(l.layer)) {
        const [x, y, z] = this.project(l.p);
        if (z < near) continue;
        const X = Math.round(x * s),
          Y = Math.round(y * s),
          seen = X >= 0 && Y >= 0 && X < W && Y < H ? zb[Y * W + X] < (1 / z) * 1.06 : true;
        if (!seen) continue;
        const R = ((l.hr || l.R * 0.42) / z) * C.k * s,
          fog = this.fog ? 1 - 0.5 * clamp((z - this.fog.from) / (this.fog.to - this.fog.from)) : 1;
        [1, 0.62, 0.34].forEach((k, n) => {
          const m = 14,
            ps = [];
          for (let i = 0; i < m; i++) {
            const a = ((i + n * 0.37) / m) * Math.PI * 2;
            ps.push([X + Math.cos(a) * R * k, Y + Math.sin(a) * R * k]);
          }
          paint(out, W, H, ps, l.c, [0.07, 0.09, 0.14][n] * l.halo * fog, true);
        });
      }
    for (const f of this.flats)
      if (has(f.layer) && f.over)
        paint(
          out,
          W,
          H,
          f.ps.map(p => [p[0] * s, p[1] * s]),
          f.c,
          f.al,
          f.add
        );
    return shrink(out, W, H, s);
  }
}

// a triangle, point by point: put(where, depth)
function fill(a, b, c, W, H, put) {
  const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))),
    x1 = Math.min(W - 1, Math.ceil(Math.max(a[0], b[0], c[0]))),
    y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))),
    y1 = Math.min(H - 1, Math.ceil(Math.max(a[1], b[1], c[1]))),
    d = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  if (!d || x0 > x1 || y0 > y1) return;
  const ux = (c[1] - a[1]) / d,
    uy = -(c[0] - a[0]) / d,
    vx = -(b[1] - a[1]) / d,
    vy = (b[0] - a[0]) / d,
    zu = b[2] - a[2],
    zv = c[2] - a[2];
  for (let y = y0; y <= y1; y++) {
    const py = y + 0.5 - a[1];
    for (let x = x0; x <= x1; x++) {
      const px = x + 0.5 - a[0],
        u = px * ux + py * uy,
        v = px * vx + py * vy;
      if (u < -1e-4 || v < -1e-4 || u + v > 1.0001) continue;
      put(y * W + x, a[2] + zu * u + zv * v);
    }
  }
}
// any shape, laid over the picture (even-odd); add: it lights what is under it
function paint(out, W, H, ps, c, al, add_) {
  let y0 = 1e9,
    y1 = -1e9;
  for (const p of ps) {
    y0 = Math.min(y0, p[1]);
    y1 = Math.max(y1, p[1]);
  }
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(H - 1, Math.ceil(y1)); y++) {
    const Y = y + 0.5,
      xs = [];
    for (let i = 0; i < ps.length; i++) {
      const a = ps[i],
        b = ps[(i + 1) % ps.length];
      if (a[1] <= Y !== b[1] <= Y) xs.push(a[0] + ((Y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2)
      for (let x = Math.max(0, Math.round(xs[i])); x < Math.min(W, Math.round(xs[i + 1])); x++) {
        const j = (y * W + x) * 4,
          b = out[j + 3];
        if (add_ && b > 0.5) for (let n = 0; n < 3; n++) out[j + n] = Math.min(255, out[j + n] + (c[n] - out[j + n] * 0.35) * al);
        else if (b < 0.004) for (let n = 0; n < 3; n++) out[j + n] = c[n];
        else for (let n = 0; n < 3; n++) out[j + n] = lerp(out[j + n], c[n], al / (al + b * (1 - al)));
        out[j + 3] = b + (1 - b) * al;
      }
  }
}
function shrink(f, W, H, s) {
  const w = W / s,
    h = H / s,
    o = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let r = 0,
        g = 0,
        b = 0,
        a = 0;
      for (let v = 0; v < s; v++)
        for (let u = 0; u < s; u++) {
          const j = ((y * s + v) * W + x * s + u) * 4,
            k = f[j + 3];
          r += f[j] * k;
          g += f[j + 1] * k;
          b += f[j + 2] * k;
          a += k;
        }
      const j = (y * w + x) * 4;
      if (a) {
        o[j] = r / a;
        o[j + 1] = g / a;
        o[j + 2] = b / a;
        o[j + 3] = (a / s / s) * 255;
      }
    }
  return { w, h, data: o };
}

// one picture over another, to look at all the planes together
export const over = (a, b, dx = 0, dy = 0) => {
  for (let y = 0; y < b.h; y++)
    for (let x = 0; x < b.w; x++) {
      const X = x + dx,
        Y = y + dy;
      if (X < 0 || Y < 0 || X >= a.w || Y >= a.h) continue;
      const i = (y * b.w + x) * 4,
        j = (Y * a.w + X) * 4,
        k = b.data[i + 3] / 255;
      for (let n = 0; n < 3; n++) a.data[j + n] = lerp(a.data[j + n], b.data[i + n], k);
      a.data[j + 3] = Math.max(a.data[j + 3], b.data[i + 3]);
    }
  return a;
};
const CRC = [...Array(256)].map((_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
export const png = ({ w, h, data }) => {
  const part = (type, d) => {
      const b = Buffer.concat([Buffer.from(type), d]);
      let c = 0xffffffff;
      for (const v of b) c = CRC[(c ^ v) & 255] ^ (c >>> 8);
      const l = Buffer.alloc(4),
        e = Buffer.alloc(4);
      l.writeUInt32BE(d.length);
      e.writeUInt32BE((c ^ 0xffffffff) >>> 0);
      return Buffer.concat([l, b, e]);
    },
    head = Buffer.alloc(13),
    raw = Buffer.alloc((w * 4 + 1) * h);
  head.writeUInt32BE(w, 0);
  head.writeUInt32BE(h, 4);
  head.set([8, 6, 0, 0, 0], 8);
  for (let y = 0; y < h; y++) data.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    part("IHDR", head),
    part("IDAT", deflateSync(raw, { level: 5 })),
    part("IEND", Buffer.alloc(0))
  ]);
};
