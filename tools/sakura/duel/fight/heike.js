// ── 平 Heike: the armour of a drowned general, and the crab that has lived in it for eight hundred years ──
// His own rules (`kit`). The shell: standing still, he takes a blow from the front on it; it cracks, and at the third crack it falls: bare,
// he is faster for a while, then it grows again (`p.k.cr` its cracks, `p.k.bare` the seconds left; the drawing follows, `states`, body.js).
// The pincer that lands (M, H) holds: M or H shuts it, the throw key sends the one it holds over his shoulders.
// w - Su - Sf of a pose is how open the pincer is: 0 shut, 45 wide.
const HEIKE_ = "255,138,112", // the red of his laces
  FOAM_ = "214,240,230";
Object.assign(SND, {
  // shell and lacquer: a dry break
  crack(k = 1) {
    noise(0.05, 2100, "bandpass", 0.8 * k, 0, 1.6, 2);
    noise(0.12, 700, "bandpass", 0.5 * k, 0.02, 1.2, 2);
    tone(210, 0.09, 0.3 * k, 0, 90);
  },
  // the pincer shuts: two plates of horn
  snap(k = 1) {
    noise(0.03, 1300, "bandpass", 0.9 * k, 0, 2.4, 2);
    noise(0.04, 2700, "bandpass", 0.6 * k, 0.03, 2, 2);
    tone(130, 0.12, 0.45 * k, 0.03, 60);
  },
  surf(k = 1) {
    noise(1.5, 620, "lowpass", 0.55 * k, 0, 0.6, 1.2);
    noise(0.9, 2600, "highpass", 0.14 * k, 0.12, 0.7, 1.6);
  }
});
// ── his sea ──
// drops of it thrown from a point
const brine_ = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = o.an === undefined ? rnd(0, TAU) : o.an + rnd(-1, 1) * (o.sp || 0.5),
      s = v * rnd(0.25, 1.1);
    P_("splash", x + rnd(-1, 1) * (o.w || 30), y + rnd(-20, 20), rnd(0.35, 0.9), rnd(9, 28) * (o.s || 1), 4, {
      add: 0,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 0),
      g: 3400,
      run: 0.028,
      asp: 0.72,
      fade: 4,
      back: o.back,
      rgb: ["217,240,230", "77,154,156", "29,84,104"][i % 3],
      floor: 5
    });
  }
};
// how far the tide has come up, from 0 to 1
const tideUp_ = q => sm01(0, 0.55, q.t) * sm01(0, 0.7, q.life - q.t);
// the water across the whole place, h high: flat bands, each with its own waves, foam on their backs. The legs are seen through it
const tideDraw_ = (g, t, h, al = 1) => {
  if (h < 6) return;
  const x0 = cam.x - 4200,
    x1 = cam.x + 4200,
    line = (y, a, w, v, k) => {
      const L = [];
      for (let x = x0; x <= x1; x += 70)
        L.push([x, y - a * (Math.sin(x / w - t * v + k) + 0.45 * Math.sin((x / w) * 2.3 + t * v * 0.7 + k * 2))]);
      return L;
    },
    fill = (L, c, a) => {
      g.globalAlpha = a * al;
      g.fillStyle = c;
      g.beginPath();
      for (const p of L) g.lineTo(p[0], p[1]);
      g.lineTo(x1, F0 + 400);
      g.lineTo(x0, F0 + 400);
      g.fill();
    },
    foam = (L, c, w, a) => {
      g.globalAlpha = a * al;
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      for (const p of L) g.lineTo(p[0], p[1]);
      g.stroke();
    };
  const C_ = CH.heike.brine;
  g.save();
  g.lineJoin = "round";
  const A = line(F0 - h, 16, 210, 2.6, 0),
    B = line(F0 - h * 0.62, 13, 260, -2, 2),
    C = line(F0 - h * 0.2, 12, 330, 3, 4);
  fill(A, C_[1], 0.62);
  foam(A, C_[3], 13, 0.95);
  foam(line(F0 - h + 26, 13, 170, 3.1, 1), C_[2], 7, 0.7);
  fill(B, C_[1], 0.5);
  foam(B, C_[2], 9, 0.8);
  fill(C, C_[0], 0.6);
  foam(C, C_[2], 10, 0.6);
  g.restore();
};
// pieces of his shell and of his plates, thrown off him
const flakes_ = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = rnd(-Math.PI, 0) * 0.9,
      s = v * rnd(0.4, 1.2);
    stand_({
      x: x + rnd(-90, 90),
      y: y + rnd(-120, 120),
      vx: Math.cos(a) * s + (o.vx || 0),
      vy: Math.sin(a) * s - (o.up || 300),
      life: rnd(0.8, 1.3),
      r: rnd(0, 6),
      vr: rnd(-13, 13),
      z: rnd(0.55, 1.1) * (o.z || 1),
      n: i % 2 ? "shard" : "shardShell",
      step(q, d) {
        q.vy += 4600 * d;
        q.x += q.vx * d;
        q.y += q.vy * d;
        q.r += q.vr * d;
        if (q.y > F0 - 16 && q.vy > 0) {
          q.y = F0 - 16;
          q.vy *= -0.34;
          q.vx *= 0.6;
          q.vr *= 0.4;
        }
      },
      draw: (g, q, u) => extra_("heike", g, q.n, q.x, q.y, q.z, q.r, cl(u * 6))
    });
  }
};
// ── the pincer ──
// the middle of its mouth, in the room
const maw_ = p => at2(p, p.b, ap(p.b.blade, 190, 26)),
  // the one it holds: his belly in it. k: how fast he comes to it
  bitten_ = (p, o, k, x0 = o.x, y0 = o.y) => {
    const m = maw_(p);
    o.x = lerp(x0, m[0] + p.f * 40, k);
    o.y = Math.min(-10, lerp(y0, m[1] - F0 + 790 * o.c.size, k));
  },
  unhand_ = (p, o, vy = -500) => {
    p.k.on = null;
    if (o.st !== "hit" || o.po !== "held") return;
    o.y = Math.min(o.y, -4);
    o.vy = vy;
    o.vx = p.f * 300;
    setSt(o, "juggle", "fly", 5);
  };
// it shuts on something: the two plates of horn, sparks of bone, what it held gives
const crunch_ = (p, x, y, k = 1) => {
  SND.snap(1.2 * k);
  SND.crack(0.8 * k);
  P_("flare", x, y, 0.22, 120 * k, 520 * k, { e: 0.3, ro: 0.3 });
  sparks_(x, y, (22 * k) | 0, 2900 * k, "255,226,196", { up: 200 });
  for (const s of [-1, 1]) P_("arc", x - p.f * 60, y + s * 70 * k, 0.2, 150 * k, 330 * k, { rgb: p.c.glow, ro: (s * Math.PI) / 2, e: 0.3 });
  wave_(x, y, 0.5 * k, 0.4);
  shk = Math.max(shk, 13 * k);
};
// ── the anchor chain: links laid from A to B, hanging by `sag`, shaken by a wave ──
const links_ = (g, A, B, sag = 0, t = 0, z = 1.15, al = 1) => {
  const I = IMGS.heike,
    D = SHEETS.heike && SHEETS.heike[SIDE0],
    P = D && D.places;
  if (!I || !P || !P.link) return;
  const k = I.width / D.size[0],
    L = Math.hypot(B[0] - A[0], B[1] - A[1]),
    n = Math.max(1, Math.round(L / (40 * z))),
    at = u => [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * Math.PI) * (sag + 16 * Math.sin(u * 9 - t * 40))];
  g.save();
  g.globalAlpha = al;
  for (let i = 0; i < n; i++) {
    const a = at(i / n),
      b = at((i + 1) / n),
      r = P[i & 1 ? "linkSide" : "link"];
    g.save();
    g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    g.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
    g.scale(z, z);
    g.drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, -r[6] / 2, -r[7] / 2, r[6], r[7]);
    g.restore();
  }
  g.restore();
};
// ── what he carries: the banner of his house, the anchor ──
// the pole in his fan hand; al: how much of it is seen
const flagDraw_ = (p, g, al = 1, a = 0) => {
  if (!p.b || al <= 0) return;
  const h = at2(p, p.b, p.b.hands.N),
    e = at2(p, p.b, ap(p.b.N2, 0, 0)),
    an = Math.atan2(h[1] - e[1], h[0] - e[0]) + Math.PI / 2 + a,
    z = 1.75,
    c = Math.cos(an),
    s = Math.sin(an),
    dx = p.f * 79 * z,
    dy = 60 * z;
  // (his fist holds the pole: the picture turns around it)
  extra_("heike", g, "banner", h[0] - dx * c + dy * s, h[1] - dx * s - dy * c, z, an, al, -p.f);
};
const anchorDraw_ = (p, g, al = 1) => {
  if (!p.b || al <= 0) return;
  const x = p.x + p.f * 40,
    y = F0 + p.y - 70,
    h = at2(p, p.b, p.b.hands.N);
  links_(g, h, [x, y - 300], 30, clk, 1.05, al);
  extra_("heike", g, "anchor", x, y, 1.35, 0.05 * Math.sin(clk * 20), al, -p.f);
};
// ── the bottom of the strait, for his super: the fleet that burns above, the moon between the hulls, the great pincer ──
const straitT = {};
const straitPics = () => {
  const [line, body, lite, foam] = CH.heike.brine,
    key = line + body;
  if (straitT[key]) return straitT[key];
  const r = R(1185),
    pic = (w, h, f) => {
      const c = mk(w, h),
        g = c.getContext("2d");
      g.lineCap = g.lineJoin = "round";
      f(g);
      return tex(c);
    },
    // one of his pieces alone
    piece = n => {
      const I = IMGS.heike,
        D = SHEETS.heike[SIDE0],
        q = D.places["x_" + n],
        k = I.width / D.size[0];
      return pic(q[6], q[7], g => g.drawImage(I, q[0] * k, q[1] * k, q[2] * k, q[3] * k, 0, 0, q[6], q[7]));
    };
  return (straitT[key] = {
    water: pic(64, 512, g => {
      const q = g.createLinearGradient(0, 0, 0, 512);
      q.addColorStop(0, "#7a3a24");
      q.addColorStop(0.1, "#3c3f4c");
      q.addColorStop(0.3, body);
      q.addColorStop(0.72, line);
      q.addColorStop(1, "#040b14");
      g.fillStyle = q;
      g.fillRect(0, 0, 64, 512);
    }),
    // the light of the fires, coming down between the boats
    rays: pic(1024, 1024, g => {
      for (let i = 0; i < 13; i++) {
        const a = -0.66 + (i / 12) * 1.32 + (r() - 0.5) * 0.08,
          w = 0.01 + r() * 0.045,
          L = 640 + r() * 360,
          q = g.createLinearGradient(512, 0, 512 + Math.sin(a) * L, Math.cos(a) * L);
        q.addColorStop(0, `rgba(${i % 3 ? "255,170,96" : "240,240,220"},${0.16 + r() * 0.2})`);
        q.addColorStop(1, "rgba(120,170,170,0)");
        g.fillStyle = q;
        g.beginPath();
        g.moveTo(512 + Math.sin(a - w) * 60, 30);
        g.lineTo(512 + Math.sin(a + w) * 60, 30);
        g.lineTo(512 + Math.sin(a + w * 1.7) * L, Math.cos(a) * L);
        g.lineTo(512 + Math.sin(a - w * 1.7) * L, Math.cos(a) * L);
        g.fill();
      }
    }),
    // the surface seen from below: hulls, oars, and the fire around them
    fleet: pic(1024, 420, g => {
      const boat = (x, y, w, h) => {
        for (const [k, c] of [
          [1.9, "rgba(255,96,40,.20)"],
          [1.45, "rgba(255,140,60,.34)"],
          [1.18, "rgba(255,206,120,.75)"]
        ]) {
          g.fillStyle = c;
          g.beginPath();
          for (let i = 0; i <= 40; i++) {
            const a = (i / 40) * TAU,
              q = 1 + 0.13 * Math.sin(a * 5 + x) + 0.07 * Math.sin(a * 11 + y);
            g.lineTo(x + Math.cos(a) * w * (1 + (k - 1) * 0.42) * q, y + Math.sin(a) * h * k * q);
          }
          g.fill();
        }
        // the oars first, slanted, each with its blade
        for (let i = 0; i < 6; i++)
          for (const d of [-1, 1]) {
            const a = x - w * 0.55 + i * w * 0.24,
              b = a - w * 0.2,
              e = y + d * (h * 1.75 + 5 * (i & 1));
            g.strokeStyle = "#1c1218";
            g.lineWidth = 5;
            g.beginPath();
            g.moveTo(a, y + d * h * 0.5);
            g.lineTo(b, e);
            g.stroke();
            g.lineWidth = 11;
            g.beginPath();
            g.moveTo(lerp(a, b, 0.72), lerp(y + d * h * 0.5, e, 0.72));
            g.lineTo(b, e);
            g.stroke();
          }
        // the hull: a flat stern, a long prow, its planks lit from the sides
        const H_ = new Path2D(
          `M${x - w} ${y - h * 0.62}C${x - w * 0.3} ${y - h * 1.12} ${x + w * 0.55} ${y - h * 0.86} ${x + w * 1.16} ${y}C${x + w * 0.55} ${y + h * 0.86} ${x - w * 0.3} ${y + h * 1.12} ${x - w} ${y + h * 0.62}Z`
        );
        g.fillStyle = "#24161c";
        g.fill(H_);
        g.save();
        g.clip(H_);
        for (let i = -4; i <= 4; i++) {
          const e = Math.abs(i) / 4;
          g.strokeStyle = e > 0.7 ? "#e8874a" : e > 0.4 ? "#8a4630" : "#4a2a2a";
          g.lineWidth = 4 + 3 * e;
          g.beginPath();
          g.moveTo(x - w, y + i * h * 0.17);
          g.bezierCurveTo(x - w * 0.3, y + i * h * 0.27, x + w * 0.55, y + i * h * 0.22, x + w * 1.16, y);
          g.stroke();
        }
        for (let i = -3; i < 4; i++) {
          g.strokeStyle = "rgba(14,8,14,.55)";
          g.lineWidth = 4;
          g.beginPath();
          g.moveTo(x + i * w * 0.27, y - h);
          g.quadraticCurveTo(x + i * w * 0.27 + 10, y, x + i * w * 0.27, y + h);
          g.stroke();
        }
        g.restore();
        g.strokeStyle = "#0d0910";
        g.lineWidth = 9;
        g.beginPath();
        g.moveTo(x - w * 1.08, y);
        g.lineTo(x + w * 1.16, y);
        g.stroke();
        g.lineWidth = 6;
        g.stroke(H_);
      };
      // the fires' light on the water, first
      for (const [x, y, w] of [
        [230, 170, 330],
        [800, 130, 360],
        [560, 330, 220]
      ]) {
        const q = g.createRadialGradient(0, 0, 10, 0, 0, w);
        q.addColorStop(0, "rgba(255,150,64,.85)");
        q.addColorStop(0.45, "rgba(255,92,36,.42)");
        q.addColorStop(1, "rgba(200,50,30,0)");
        g.save();
        g.translate(x, y);
        g.scale(1, 0.46);
        g.fillStyle = q;
        g.fillRect(-w, -w, w * 2, w * 2);
        g.restore();
      }
      boat(230, 160, 210, 56);
      boat(800, 122, 226, 60);
      boat(560, 330, 130, 32);
      g.lineWidth = 6;
      for (let i = 0; i < 46; i++) {
        const x = 40 + r() * 940,
          y = 20 + r() * 380,
          w = 20 + r() * 70;
        g.strokeStyle = `rgba(${i % 3 ? "255,190,110" : "230,244,236"},${0.16 + r() * 0.3})`;
        g.beginPath();
        g.moveTo(x - w, y);
        g.quadraticCurveTo(x, y - 14, x + w, y + 3);
        g.stroke();
      }
    }),
    moon: pic(512, 512, g => {
      const q = g.createRadialGradient(256, 256, 110, 256, 256, 254);
      q.addColorStop(0, "rgba(255,240,214,.5)");
      q.addColorStop(1, "rgba(255,190,140,0)");
      g.fillStyle = q;
      g.fillRect(0, 0, 512, 512);
      for (let y = -150; y < 150; y += 8) {
        const w = Math.sqrt(Math.max(0, 150 * 150 - y * y)),
          k = Math.abs(y) / 150,
          x = Math.sin(y * 0.19) * 13 * (0.3 + k) + (r() - 0.5) * 9;
        g.fillStyle = r() < 0.12 ? "rgba(196,150,130,.9)" : "#fff2d8";
        g.beginPath();
        g.ellipse(256 + x, 256 + y + 4, w + 5, 5.6, 0, 0, TAU);
        g.fill();
      }
    }),
    // what lies there: the ribs of a ship, masts, spears
    wreck: pic(1024, 512, g => {
      g.fillStyle = g.strokeStyle = line;
      g.lineWidth = 26;
      for (let i = 0; i < 7; i++) {
        const x = 130 + i * 66,
          h = 200 + 130 * Math.sin(((i + 1) / 8) * Math.PI);
        g.lineWidth = 24 - i;
        g.beginPath();
        g.moveTo(x, 512);
        g.quadraticCurveTo(x - 74, 512 - h * 0.6, x + 12, 512 - h);
        g.stroke();
      }
      g.lineWidth = 30;
      g.beginPath();
      g.moveTo(70, 470);
      g.quadraticCurveTo(330, 500, 640, 440);
      g.stroke();
      g.lineWidth = 17;
      for (const [x, y, a] of [
        [742, 90, 0.16],
        [838, 210, -0.12],
        [918, 150, 0.09],
        [968, 280, 0.24]
      ]) {
        g.beginPath();
        g.moveTo(x, 512);
        g.lineTo(x + a * (512 - y), y);
        g.stroke();
        g.beginPath();
        g.moveTo(x + a * (512 - y) - 13, y + 8);
        g.lineTo(x + a * (512 - y) + 6, y - 58);
        g.lineTo(x + a * (512 - y) + 16, y + 8);
        g.fill();
      }
      // a banner still on its pole
      g.beginPath();
      g.moveTo(806, 104);
      g.quadraticCurveTo(730, 150, 700, 110);
      g.quadraticCurveTo(690, 190, 640, 250);
      g.quadraticCurveTo(720, 236, 788, 262);
      g.fill();
    }),
    bed: pic(1024, 256, g => {
      const top = x => 34 + 9 * Math.sin((x / 1024) * TAU * 2) + 6 * Math.sin((x / 1024) * TAU * 5);
      g.fillStyle = "#081521";
      g.beginPath();
      g.moveTo(0, 256);
      for (let x = 0; x <= 1024; x += 16) g.lineTo(x, top(x));
      g.lineTo(1024, 256);
      g.fill();
      g.strokeStyle = body;
      g.lineWidth = 6;
      g.beginPath();
      for (let x = 0; x <= 1024; x += 16) g.lineTo(x, top(x) + 2);
      g.stroke();
      for (let i = 0; i < 30; i++) {
        const x = 40 + r() * 940,
          y = 62 + r() * 130,
          w = 20 + r() * 60;
        g.strokeStyle = i % 4 ? "rgba(40,92,112,.55)" : "rgba(255,150,90,.28)";
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(x - w, y);
        g.quadraticCurveTo(x, y - 9, x + w, y);
        g.stroke();
      }
    }),
    // the arm of the great crab, from the ball of its joint down into the dark
    arm: pic(220, 900, g => {
      const P = new Path2D("M66 0C20 90 26 210 58 300C24 380 8 520 0 900L220 900C214 540 196 380 160 300C196 210 200 90 154 0Z"),
        q = g.createLinearGradient(0, 0, 220, 0);
      q.addColorStop(0, "#5a1626");
      q.addColorStop(0.35, "#c23c2c");
      q.addColorStop(0.62, "#8e2230");
      q.addColorStop(1, "#3c0f24");
      g.fillStyle = q;
      g.fill(P);
      g.save();
      g.clip(P);
      g.strokeStyle = "#ffb08a";
      g.lineWidth = 5;
      for (const [x, y, h] of [
        [62, 40, 200],
        [50, 350, 420]
      ]) {
        g.beginPath();
        g.moveTo(x, y);
        g.quadraticCurveTo(x - 22, y + h / 2, x - 6, y + h);
        g.stroke();
      }
      g.fillStyle = "#e8694a";
      for (let i = 0; i < 26; i++) {
        g.beginPath();
        g.arc(70 + r() * 70, 30 + r() * 700, 3 + r() * 5, 0, TAU);
        g.fill();
      }
      const d = g.createLinearGradient(0, 330, 0, 900);
      d.addColorStop(0, "rgba(6,16,28,0)");
      d.addColorStop(1, "rgba(6,16,28,.86)");
      g.fillStyle = d;
      g.fillRect(0, 300, 220, 600);
      g.restore();
      g.strokeStyle = "#2a0c20";
      g.lineWidth = 7;
      g.stroke(P);
      g.beginPath();
      g.moveTo(58, 300);
      g.quadraticCurveTo(108, 336, 160, 300);
      g.stroke();
    }),
    claw: piece("claw"),
    clawShut: piece("clawShut")
  });
};
// where the moon hangs over the bottom of the strait, in the room; the great pincer closes there
const MOON_ = 2520;
const straitStage = (W, H, gy, t, al, par, view) => {
  const T = straitPics(),
    o = { al, far: 0.001 },
    s = Math.max(W / 900, H / 620),
    c = scene_ || {},
    v = view[0];
  draw(T.water, [W / 64, 0, 0, 0, H / 512, 0], 64, 512, 0, o);
  const mx = view[0] * (c.x || 0) + view[1] * (F0 - MOON_) + view[2],
    my = view[3] * (c.x || 0) + view[4] * (F0 - MOON_) + view[5],
    z = (Math.max(W, H) * 1.7) / 1024;
  for (const [k, a] of [
    [0.05 * Math.sin(t * 0.5), 1],
    [-0.07 * Math.sin(t * 0.37 + 1), 0.6]
  ])
    draw(T.rays, mul(tr(W / 2 + par * 0.1, Math.min(0, my)), [z, k * z, -512 * z, 0, z, -40 * z]), 1024, 1024, 0, {
      al: al * a * (0.8 + 0.2 * Math.sin(t * 1.3)),
      far: 0.001
    });
  // the fleet, at the height of the moon: it slides with it
  for (let i = -2; i < 3; i++) {
    const w = 4300 * v,
      x = mx - w / 2 + i * w * 0.97,
      q = w / 1024;
    if (x < W && x + w > 0)
      draw(T.fleet, [q, 0.02 * q * Math.sin(t * 1.7), x, 0, q * (1 + 0.03 * Math.sin(t * 2.3 + i)), my - 560 * v], 1024, 420, 0, o);
  }
  const m = 1500 * v,
    shut = c.shut || 0;
  for (const [dx, k, a] of [
    [0, 1, 1],
    [Math.sin(t * 2.3) * 0.03, 1.05, 0.4]
  ]) {
    const q = (m / 512) * k;
    draw(
      T.moon,
      mul(tr(mx + dx * m, my), [q, 0.06 * q * Math.sin(t * 3.1 + k * 4), -256 * q, 0, q * (0.94 + 0.03 * Math.sin(t * 2.7)), -256 * q]),
      512,
      512,
      0,
      {
        al: al * a * (1 - 0.75 * shut),
        far: 0.001
      }
    );
  }
  // the pincer: it comes up behind them, open, around the moon
  if (c.claw > 0) {
    const q = 5.6 * v,
      n = shut ? T.clawShut : T.claw,
      h = shut ? 230 : 374,
      up = (1 - c.claw) * 2500 * v,
      a = Math.PI / 2 + 0.05 * Math.sin(t * 1.4) * (1 - shut),
      at = shut ? [-115, 4] : [-105, 32]; // the middle of its mouth, in the piece
    draw(T.arm, mul(mul(tr(mx, my + up), ro(a - Math.PI / 2)), [q, 0, -110 * q, 0, q, (shut ? 300 : 290) * q]), 220, 900, 0, o);
    draw(n, mul(mul(tr(mx, my + up), ro(a)), [q, 0, -(243 + at[0]) * q, 0, q, -(h / 2 + at[1]) * q]), 486, h, 0, o);
  }
  for (const [k, dy, x0, h, a] of [
    [0.35, -8, 0.1, 0.8, 0.6],
    [0.62, 12, 0.55, 1.1, 1]
  ])
    for (let i = -2; i < 3; i++) {
      const w = 1500 * s,
        x = W / 2 + par * k + (i + x0) * w - w / 2;
      if (x < W && x + w > 0) draw(T.wreck, [s * h, 0, x, 0, s * h, gy + dy * s - 512 * s * h], 1024, 512, 0, { al: al * a, far: 0.001 });
    }
  const w = 1024 * s;
  for (let i = -3; i < 4; i++) {
    const x = W / 2 + par + i * w;
    if (x < W && x + w > 0) draw(T.bed, [s * 1.002, 0, x, 0, Math.max(s, (H - gy + 60) / 200), gy - 44 * s], 1024, 256, 0, o);
  }
};
// ── the drowned of his house: his own armour, worn by foam. Each has a body of his own, posed as he is ──
const house_ = [];
// q: which one, when he started (t0), when he strikes (at), with which blow, how high he runs; T: the image of the scene
const houseDraw_ = (view, q, T, t) => {
  const { p, v } = scene_,
    F = p.c,
    L = looks.heike,
    u = cl((T - q.t0) / (q.at - q.t0)),
    out = cl((T - q.at) / 15);
  if (!L || out >= 1) return;
  if (!house_[q.i] || house_[q.i].sides !== L) house_[q.i] = makeBody(L);
  const o = house_[q.i],
    m = F.mv[q.key],
    lead = 11, // images of the blow that are seen before it lands
    hit = T > q.at - lead,
    Q = evalAnim(hit ? m.anim : F.po.scuttle_, hit ? Math.min(m.st + 5, m.st + 1.5 + (T - q.at)) : T, { ...FULL }),
    dt = cl(t - (o.tt || 0), 0, 0.05);
  o.tt = t;
  if (!hit) {
    // long strides; the pincer behind him, ready
    const a = T * 0.42 + q.i * 2;
    Object.assign(Q, { y: -170, l: 34, p: 12, n: -6, Lk: 0, Rk: 0, Su: -120, Sf: 116, w: 40, Nu: -150, Nf: 50, sa: 36, f: "shout", o: "" });
    Q.Lx = 60 + 330 * Math.cos(a);
    Q.Ly = 130 * Math.max(0, -Math.sin(a));
    Q.Rx = 60 - 330 * Math.cos(a);
    Q.Ry = 130 * Math.max(0, Math.sin(a));
  }
  Q.x = 0;
  const b = face(o, Q.v, 1).fk(Q, t, F),
    from = p.x - p.f * 1500,
    to = v.x - p.f * (m.reach - 240),
    x = lerp(from, to, u * (0.6 + 0.4 * u)) + p.f * 520 * out,
    M = [-p.f, 0, x + p.f * 555, 0, 1, v.y + 190 + q.y];
  o.mark = "";
  setBones(o, b, F);
  simBody(o, b, t, Math.max(1e-4, dt), 1.6, -26, 0, 1480 + 400);
  skinBody(o);
  const s = { look: o.look, order: o.order, flip: o.flip, vb: o.vb, out: o.out },
    al = cl(u * 4) * (1 - out);
  for (const [d, a, k] of [
    [260, 0.12, 0.95],
    [130, 0.26, 0.9],
    [0, 0.92, 0.56]
  ])
    drawBody(s, mul(view, mul(tr(-p.f * d, 0), M)), al * a, [0.84, 0.97, 0.93, k]);
};
const bub_ = (x, y, n, w = 200, fast = 0) => {
  for (let i = 0; i < n; i++)
    P_("ring", x + rnd(-w, w), y + rnd(-w, w) * 0.6, rnd(0.8, 2), rnd(8, 26), rnd(14, 40), {
      vx: rnd(-90, 90),
      vy: -rnd(260, 900) * (1 + fast * 0.7),
      drag: 0.4,
      rgb: i % 3 ? FOAM_ : "120,190,190",
      al: 0.85,
      fade: 4,
      asp: 1
    });
};
// ── his staged moves ──
const heikeScenes = {
  // the throw: caught by the neck, lifted, squeezed, hurled before him
  throw: {
    len: 84,
    steps: o => [
      [
        0,
        (p, v) => {
          act(p, "hoist_", 3);
          act(v, "held", 3);
          v.f = -p.f;
          scene_.x0 = v.x;
          SND.snap(0.8);
          look_("mid", 980, 2450, 12);
        }
      ],
      [14, () => look_("mid", 1280, 3050, 9)],
      [
        22,
        (p, v) => {
          const c = maw_(p);
          v.flash = 1;
          shk = 8;
          SND.crack(0.8);
          sparks_(c[0], c[1], 14, 1900, "255,226,196", { up: 200 });
        }
      ],
      [
        38,
        (p, v) => {
          act(v, "fly", 3);
          SND.swish(1.4);
          scene_.out = [v.x, v.y];
          look_("mid", 860, 2300, 9);
        }
      ],
      [
        48,
        (p, v, k) => {
          v.y = 0;
          act(v, "fall", 1);
          v.s = 3;
          k(o.dmg);
          quake(p, (v.x - p.x) * p.f, 26);
          smoke_(v.x, F0 - 20, 8, 1400, { flat: 1, s: 130 });
          brine_(v.x, F0 - 40, 14, 1500, { up: 700 });
          hs = 8;
        }
      ],
      [68, () => {}]
    ],
    each(p, v, t) {
      if (t > 0 && t < 38) bitten_(p, v, sm01(0, 9, t), scene_.x0, 0);
      else if (t >= 38 && t < 48 && scene_.out) {
        const u = (t - 38) / 10,
          [x, y] = scene_.out;
        v.x = lerp(x, p.x + p.f * 1050, u);
        v.y = lerp(y, 0, u * u);
      }
    }
  },
  // the claw has bitten: the chain tightens, he is dragged through the sea, and the anchor comes down
  ikari: {
    len: 128,
    beats: [44, 84],
    k: 1.2,
    steps: () =>
      steps_(
        [
          0,
          (p, v) => {
            act(p, "haulA_", 2);
            act(v, "hitC", 2);
            v.f = -p.f;
            scene_.x0 = v.x;
            SND.chain(1.4);
            SND.snap(1);
            look_(v, 760, 1500, 12, 0.03 * p.f);
          }
        ],
        [
          16,
          (p, v) => {
            act(p, "haulB_", 2);
            act(v, "fly", 3);
            SND.chain(1.2);
            SND.swish(1.2);
            look_("mid", 780, 2200, 9);
          }
        ],
        [36, p => (act(p, "K", 3), jumpTo(p, 3))],
        [
          44,
          (p, v, k) => {
            const [x, y] = meet(p, v);
            k(30);
            hs = 8;
            shk = 14;
            act(v, "fly", 2);
            bang(p, x, y, 1.6, m_(p, "K"));
            SND.drum(1);
            look_("mid", 1060, 2700, 9);
          }
        ],
        [
          62,
          (p, v) => {
            act(p, "drop_", 4);
            look_("mid", 1150, 2900, 8);
            SND.slowIn();
            slow_(0.2, 0.5);
          }
        ],
        [
          84,
          (p, v, k) => {
            v.y = 0;
            act(v, "fall", 1);
            v.s = 3;
            k(58);
            scene_.down = 1;
            kanji("錨", "rgb(" + p.c.glow + ")", 800);
            crash_(p, v.x, F0 - 120, 1.2);
            fxGround(v.x, 1.1, p.c.glow);
            P_("crack", v.x, F0 + 10, 2.4, 260, 760, { add: 0, fade: 4, back: 1, asp: 2.6 });
            for (const s of [-1, 1]) brine_(v.x + s * 260, F0 - 40, 24, 2300, { up: 1100, w: 160, s: 1.4 });
            SND.surf(1.4);
            look_("mid", 760, 2400, 12);
          }
        ]
      ),
    over(g, p, v, t) {
      if (t < 34 && p.b && v.b) {
        const A = at2(p, p.b, ap(p.b.S2, 246, 690)),
          x = v.x - p.f * 60,
          y = F0 + v.y - 820;
        links_(g, A, [x - p.f * 170, y], 60 * (1 - sm01(0, 12, t)), t / 60, 1.15);
        extra_("heike", g, "clawShut", x, y, 1.05, 0, cl((34 - t) / 4), -p.f);
      }
      if (t > 62) {
        const u = cl((t - 66) / 18),
          y = scene_.down ? F0 - 330 : lerp(F0 - 3600, F0 - 330, u * u),
          al = cl((t - 62) / 4) * cl((126 - t) / 10);
        links_(g, [v.x + p.f * 90, y - 3000], [v.x, y - 560], 0, 0, 1.9, al);
        extra_("heike", g, "anchor", v.x, y, 2.7, scene_.down ? 0.14 * p.f : 0, al, -p.f);
      }
    },
    each(p, v, t, f) {
      if (t >= 16 && t < 44) {
        const u = sm01(16, 40, t);
        v.x = lerp(scene_.x0, p.x + p.f * 640, u);
        v.y = -60 - 260 * Math.sin(u * Math.PI);
        if (Math.random() < f) brine_(v.x, F0 - 30, 2, 900, { up: 700 });
      } else if (t >= 44 && t < 84) {
        const u = cl((t - 44) / 40);
        v.x = glide_(v.x, p.x + p.f * 860, 0.05, f);
        v.y = -820 * Math.sin(u * Math.PI);
      }
    }
  },
  // up with the banner, before the moon: wrapped in it, then planted in the ground with it
  hata: {
    len: 132,
    beats: [34, 52, 96],
    k: 1.2,
    steps: () =>
      steps_(
        [
          0,
          (p, v) => {
            act(p, "soar_", 3);
            act(v, "fly", 2);
            v.f = -p.f;
            v.tk = 0.4;
            v.ts = 9;
            stage_("moon", p.c.glow);
            look_("mid", 1900, 2500, 12);
            SND.swish(1.4);
            SND.drum(0.8);
          }
        ],
        ...[34, 52].map((T, i) => [
          [
            T - 7,
            p => {
              act(p, i ? "lashB_" : "lashA_", 2);
              SND.swish(1.1);
            }
          ],
          [
            T,
            (p, v, k) => {
              const y = F0 + v.y - 800;
              k(22);
              hs = 5;
              shk = 10;
              act(v, i ? "hitH" : "hitL", 1);
              bang(p, v.x, y, 1.2, m_(p, "L"));
              line_(v.x, y, (i ? 0.7 : -0.7) * p.f, 2.2, p.c.glow, 0.4);
            }
          ]
        ]),
        [
          66,
          (p, v) => {
            act(p, "plant_", 5);
            act(v, "fly", 3);
            look_("mid", () => -p.y + 760, 3000, 12);
            SND.slowIn();
            slow_(0.25, 0.45);
          }
        ],
        [84, p => (SND.swish(1.6), look_("mid", () => Math.max(900, -p.y + 760), 2800, 18))],
        [
          96,
          (p, v, k) => {
            p.y = v.y = 0;
            v.ts = 0;
            act(v, "fall", 1);
            v.s = 3;
            k(50);
            stage_("moon", p.c.glow, 0);
            kanji("旗", "rgb(" + p.c.glow + ")", 800);
            crash_(p, v.x, F0 - 160, 1.2);
            fxGround(v.x, 1.2, p.c.glow);
            scene_.down = 1;
            brine_(v.x, F0 - 40, 30, 2400, { up: 1100, w: 200, s: 1.3 });
          }
        ],
        [104, p => act(p, "stand", 10)]
      ),
    over(g, p, v, t) {
      if (!scene_.down) flagDraw_(p, g, cl(t / 4));
      else {
        // it stays there, and beats in the wind
        const al = cl((130 - t) / 10);
        extra_("heike", g, "banner", v.x - p.f * 60, F0 - 440, 1.75, (0.1 + 0.03 * Math.sin(t * 0.5)) * p.f, al, -p.f);
      }
    },
    each(p, v, t, f) {
      if (t < 66) {
        const u = sm01(0, 22, t),
          h = -1250 * u - 60 * Math.sin(t * 0.06);
        p.y = h;
        v.y = h - 120;
        v.x = glide_(v.x, p.x + p.f * 620, 0.08, f);
      } else if (t < 96) {
        const w = cl((t - 82) / 14);
        p.y = -(1250 + 420 * sm01(66, 80, t)) * (1 - w * w) - 2;
        v.y = -(1370 + 100 * sm01(66, 80, t)) * (1 - w * w * w) - 1;
        v.x = glide_(v.x, p.x + p.f * 560, 0.08, f);
      } else p.y = 0;
    }
  },
  // carried away on the shell, sideways, faster and faster; then he stops dead, and the pincer does not
  yoko: {
    len: 124,
    beats: [22, 40, 88],
    k: 1.2,
    steps: () =>
      steps_(
        [
          0,
          (p, v) => {
            act(p, "scuttle_", 3);
            act(v, "hitC", 2);
            v.f = -p.f;
            stage_("speed", p.c.glow);
            look_("mid", 740, 1900, 10, -0.03 * p.f);
            SND.surf(1);
          }
        ],
        ...[10, 22, 32, 40].map((T, i) => [
          T,
          (p, v, k) => {
            const x = p.x + p.f * 420,
              y = F0 - 620 - 90 * (i & 1);
            k(9);
            v.flash = 1;
            shk = 9;
            hs = 2;
            act(v, i & 1 ? "hitH" : "hitL", 1);
            clash(x, y, 0.6);
            SND.fist(0.9);
            flakes_(x, y, 1, 900, { vx: p.f * 700, z: 0.7 });
          }
        ]),
        [
          54,
          (p, v) => {
            act(p, "brake_", 2);
            act(v, "fly", 2);
            stage_("speed", p.c.glow, 0);
            SND.swish(1.4);
            smoke_(p.x + p.f * 200, F0 - 10, 8, 1200, { flat: 1, s: 130 });
            brine_(p.x + p.f * 260, F0 - 40, 16, 1700, { an: p.f > 0 ? 0 : Math.PI, up: 700 });
            look_("mid", 860, 2300, 9);
          }
        ],
        [68, p => (act(p, "M", 3), jumpTo(p, 5), slow_(0.16, 0.5))],
        [
          75,
          (p, v) => {
            act(v, "held", 2);
            v.f = -p.f;
            scene_.got = [v.x, v.y];
            SND.snap(1);
            hs = 6;
          }
        ],
        [76, p => act(p, "shutH_", 4)],
        [
          88,
          (p, v, k) => {
            const c = maw_(p);
            k(48);
            crunch_(p, c[0], c[1], 1.6);
            kanji("鋏", "rgb(" + p.c.glow + ")", 800);
            crash_(p, c[0], c[1], 1.1);
            act(v, "fly", 1);
            v.vy = -900;
            scene_.got = null;
            scene_.off = [v.x, v.y];
          }
        ],
        [
          106,
          (p, v) => {
            v.y = 0;
            act(v, "fall", 2);
            v.s = 3;
            SND.fist(0.8);
          }
        ]
      ),
    each(p, v, t, f) {
      if (t < 54) {
        // the ground runs under them; the wall of the place stops nobody here
        const s = Math.min(1, t / 10) * 22 * f;
        if (Math.abs(p.x + p.f * 700) < ARENA) p.x += p.f * s;
        v.x = glide_(v.x, p.x + p.f * 560, 0.3, f);
        v.y = -20 - 26 * Math.abs(Math.sin(t * 0.3));
        if (Math.random() < 0.8 * f) brine_(p.x - p.f * 200, F0 - 20, 1, 1300, { an: p.f > 0 ? Math.PI : 0, up: 700 });
      } else if (t < 75) {
        const u = (t - 54) / 21;
        v.x = glide_(v.x, p.x + p.f * 980, 0.06, f);
        v.y = -40 - 420 * Math.sin(u * Math.PI * 0.8);
      } else if (scene_.got) bitten_(p, v, sm01(75, 83, t), scene_.got[0], scene_.got[1]);
      else if (scene_.off && t < 106) {
        const u = (t - 88) / 18;
        v.x = scene_.off[0] + p.f * 420 * u;
        v.y = lerp(scene_.off[1], 0, u * u) - 260 * Math.sin(u * Math.PI);
      }
    }
  },
  // the great wave: it lifts him, breaks, and something under it takes him by the leg
  shio: {
    len: 136,
    beats: [30, 96],
    k: 1.2,
    steps: () =>
      steps_(
        [
          0,
          (p, v) => {
            act(p, "tideA_", 4);
            act(v, "fly", 3);
            v.f = -p.f;
            v.ts = 9;
            v.tk = 0.4;
            scene_.x0 = v.x;
            look_(v, 1230, 2850, 9);
            SND.surf(1.8);
          }
        ],
        [
          30,
          (p, v, k) => {
            k(24);
            shk = 14;
            hs = 4;
            brine_(v.x, F0 + v.y - 700, 34, 2300, { w: 300, s: 1.4 });
            SND.surf(1);
          }
        ],
        [
          56,
          (p, v, k) => {
            v.y = 0;
            act(v, "fall", 2);
            v.s = 3;
            k(14);
            shk = 18;
            for (const s of [-1, 0, 1]) brine_(v.x + s * 420, F0 - 60, 20, 2300, { up: 1000, w: 220, s: 1.4 });
            SND.boom(0.7);
            look_("mid", 620, 2000, 8);
          }
        ],
        [
          72,
          (p, v) => {
            act(p, "scoop_", 3);
            v.ts = 0;
            SND.slowIn();
            slow_(0.2, 0.5);
          }
        ],
        [
          82,
          (p, v) => {
            act(v, "held", 3);
            v.f = -p.f;
            scene_.got = [v.x, v.y];
            SND.snap(1);
            brine_(v.x, F0 - 260, 20, 1900, { up: 1100, w: 160 });
            look_("mid", 900, 2300, 12);
          }
        ],
        [
          96,
          (p, v, k) => {
            const c = maw_(p);
            k(44);
            crunch_(p, c[0], c[1], 1.5);
            kanji("潮", "rgb(" + p.c.glow + ")", 800);
            crash_(p, c[0], c[1], 1);
            act(v, "fly", 1);
            scene_.got = null;
            scene_.off = [v.x, v.y];
          }
        ],
        [
          116,
          (p, v) => {
            v.y = 0;
            act(v, "fall", 2);
            v.s = 3;
            brine_(v.x, F0 - 40, 22, 1800, { up: 800, w: 200 });
            SND.fist(0.8);
          }
        ]
      ),
    over(g, p, v, t) {
      const h = sm01(0, 14, t) * (1 - sm01(118, 134, t));
      if (t < 60) {
        const u = sm01(0, 26, t),
          w = sm01(34, 56, t),
          z = 2.5 + 2.1 * u;
        extra_(
          "heike",
          g,
          "wave",
          v.x - p.f * lerp(700, 180, u) + p.f * 260 * w,
          F0 - 150 * z * (1 - 0.62 * w) + 40,
          z,
          0.24 * w * p.f,
          cl((60 - t) / 12) * 0.94,
          -p.f
        );
      }
      tideDraw_(g, t / 60, 400 * h);
    },
    each(p, v, t, f) {
      if (t < 56) {
        const u = sm01(0, 28, t),
          w = cl((t - 36) / 20);
        v.y = -1050 * u * (1 - w * w);
        v.x = glide_(v.x, p.x + p.f * 1050, 0.05, f);
        if (Math.random() < f) brine_(v.x + rnd(-500, 500), F0 + v.y - rnd(0, 700), 1, 900, { up: 300 });
      } else if (t < 82) {
        p.x = glide_(p.x, v.x - p.f * 760, 0.12, f);
      } else if (scene_.got) bitten_(p, v, sm01(82, 90, t), scene_.got[0], scene_.got[1]);
      else if (scene_.off && t < 116) {
        const u = (t - 96) / 20;
        v.x = scene_.off[0] + p.f * 520 * u;
        v.y = lerp(scene_.off[1], 0, u * u) - 360 * Math.sin(u * Math.PI);
      }
    }
  },
  // Dan-no-ura: the sea closes over both of them. On the bottom, under the fleet that burns, his house charges with him;
  // then the crab it all belongs to takes the moon
  super: {
    len: 434,
    beats: [136, 156, 176, 196, 232, 352],
    k: 1.6,
    steps: () => {
      // a warrior of foam goes through him, at image t; n: which one, y: how high he runs
      const pass = (t, n, y) => [
        [
          t - 34,
          () => {
            scene_.host.push({ t0: t - 34, at: t, key: ["M", "H", "cH"][n], y, i: scene_.host.length });
            SND.surf(0.6);
          }
        ],
        [
          t,
          (p, v, k) => {
            k(17);
            hs = 4;
            shk = 12;
            v.flash = 1;
            act(v, n === 1 ? "hitH" : "hitL", 1);
            line_(v.x, F0 + v.y - 780, [-0.1, -0.8, 0.12][n] * p.f, 2.4, FOAM_, 0.4);
            brine_(v.x, F0 + v.y - 780, 16, 2300, { an: p.f > 0 ? 0 : Math.PI, sp: 0.7 });
            bub_(v.x, F0 + v.y - 700, 8, 260, 1);
            SND.steel(0.8);
            SND.flesh();
          }
        ]
      ];
      return steps_(
        [
          0,
          (p, v) => {
            scene_.host = [];
            scene_.x0 = v.x;
            v.f = -p.f;
            act(p, "clasp_", 3);
            act(v, "held", 3);
            look_("mid", 780, 1500, 10, 0.03 * p.f);
            SND.snap(1.4);
            SND.gong();
          }
        ],
        [
          30,
          () => {
            SND.surf(2);
            SND.boom(0.6);
            look_("mid", 900, 2500, 5);
            shk = 14;
          }
        ],
        [
          76,
          (p, v) => {
            stage_("strait");
            scene_.under = 1;
            scene_.x = cl((p.x + v.x) / 2, -1500, 1500);
            act(p, "stand", 1);
            act(v, "fly", 1);
            v.ts = 9;
            v.tk = 0.25;
            washIt("8,26,44", 0.9);
            bub_(scene_.x, F0 - 600, 60, 900, 1);
            look_("mid", 1500, 3900, 30);
            SND.slowIn();
          }
        ],
        // he raises the pincer: they come out of the dark behind him
        [
          100,
          p => {
            act(p, "summon_", 6);
            look_("mid", 900, 2750, 5);
            SND.drum(1);
            SND.gong();
          }
        ],
        ...pass(136, 0, -40),
        ...pass(156, 1, 60),
        ...pass(176, 2, -90),
        ...pass(196, 0, 40),
        // and he, last
        [
          216,
          (p, v) => {
            act(p, "M", 3);
            jumpTo(p, 4);
            p.gT = 0.3;
            SND.swish(1.4);
            look_("mid", 760, 1900, 12);
          }
        ],
        [
          232,
          (p, v, k) => {
            const [x, y] = meet(p, v);
            k(34);
            hs = 11;
            shk = 20;
            act(v, "fly", 1);
            bang(p, x, y, 1.3, m_(p, "M")); // (stronger, it smokes: not under the sea)
            crunch_(p, x, y, 1.4);
            impact(4, p.c.glow);
            scene_.rise = 1;
            scene_.off = [v.x, v.y];
            look_("mid", 1150, 2900, 14);
          }
        ],
        [
          246,
          (p, v) => {
            act(p, "summon_", 8);
            p.s = 20;
            look_("mid", 1850, 4700, 6);
            SND.boom(0.9);
            SND.gong();
          }
        ],
        [
          322,
          () => {
            slow_(0.4, 0.4);
            SND.slowIn();
            look_("mid", 2350, 3900, 7);
          }
        ],
        // it closes
        [
          352,
          (p, v, k) => {
            k(118);
            scene_.shut = 1;
            const x = v.x,
              y = F0 - MOON_;
            act(v, "hitH", 1);
            act(p, "fist_", 2);
            SND.snap(2);
            crunch_(p, x, y, 2.4);
            crash_(p, x, y, 1.7, { hs: 22, clean: 1 });
            kanji("平", "rgb(" + p.c.glow + ")", 1100);
            bub_(x, y, 40, 700, 1);
            flakes_(x, y, 6, 1700);
          }
        ],
        // the sea goes away; he falls out of it
        [
          384,
          (p, v) => {
            stage_("strait", "", 0);
            bgA = 0;
            scene_.under = 0;
            scene_.rise = 0;
            scene_.claw = 0;
            v.ts = 0;
            act(v, "fly", 1);
            washIt("217,240,230", 0.9);
            scene_.off = [v.x, 900];
            for (let i = -2; i < 3; i++) brine_(v.x + i * 420, F0 - 60, 16, 2600, { up: 1100, w: 200, s: 1.5 });
            SND.surf(2);
            look_("mid", 800, 2600, 30);
          }
        ],
        [
          398,
          (p, v) => {
            v.y = 0;
            act(v, "fall", 1);
            v.s = 3;
            shk = 14;
            brine_(v.x, F0 - 40, 26, 2000, { up: 900, w: 200 });
            SND.fist(1);
          }
        ],
        [404, p => act(p, "stand", 12)]
      );
    },
    // the drowned pass before them both
    front(view, t, wh) {
      if (!wh) for (const q of scene_.host || []) houseDraw_(view, q, scene_.t, t);
    },
    // no dust under the sea: silt, low and dark, along the bottom; a blow higher up only frees bubbles
    dust(x, y, n, v) {
      if (!scene_.under) return smoke_(x, y, Math.ceil(n * 0.42), v * 1.2, { s: n > 20 ? 130 : 90, flat: y > F0 - 60 ? 1 : 0 });
      if (y < F0 - 200) return bub_(x, y, Math.ceil(n * 0.6), 160, 1);
      for (let i = 0; i < n; i++)
        P_("glow", x + rnd(-150, 150), F0 - rnd(0, 50), rnd(0.7, 1.5), rnd(50, 90), rnd(130, 220), {
          add: 0,
          vx: (i % 2 ? 1 : -1) * v * rnd(0.3, 1.6),
          vy: -rnd(5, 70),
          drag: 3,
          asp: rnd(1.8, 2.8),
          rgb: i % 3 ? [0.03, 0.09, 0.13] : [0.07, 0.17, 0.21],
          al: 0.34,
          in: 0.06,
          back: 1
        });
    },
    // the water that rises over them
    over(g, p, v, t) {
      if (t > 28 && t < 90) {
        const u = sm01(28, 74, t);
        tideDraw_(g, t / 60, 60 + 3400 * u * u, cl((90 - t) / 14));
      }
      if (t > 384) tideDraw_(g, t / 60, 900 * (1 - sm01(384, 420, t)), 0.9);
    },
    each(p, v, t, f) {
      const c = scene_.x;
      if (t < 76) bitten_(p, v, sm01(0, 9, t), scene_.x0, 0);
      if (scene_.under && Math.random() < 0.5 * f) bub_(c + rnd(-1500, 1500), F0 - rnd(0, 1200), 1, 60);
      if (t >= 76 && t < 232) {
        const u = sm01(76, 128, t);
        p.x = glide_(p.x, c - p.f * 1050, 0.1, f);
        p.y = -500 * (1 - sm01(76, 104, t));
        v.x = glide_(v.x, c + p.f * (620 + 26 * Math.sin(t * 0.07)), 0.1, f);
        v.y = -900 * (1 - u) - 190 - 30 * Math.sin(t * 0.09);
        if (t > 216) p.x = glide_(p.x, v.x - p.f * 720, 0.2, f);
      }
      if (t >= 232 && t < 384 && scene_.off) {
        const u = sm01(236, 330, t);
        v.x = lerp(scene_.off[0], c, u);
        v.y = lerp(scene_.off[1], -(MOON_ - 760), u);
        p.x = glide_(p.x, c - p.f * 900, 0.05, f);
        scene_.claw = sm01(250, 330, t);
        if (t > 250 && t < 330 && Math.random() < 0.8 * f) {
          shk = Math.max(shk, 5);
          bub_(c + rnd(-900, 900), F0 - 2700 * scene_.claw + rnd(0, 900), 2, 80, 1);
        }
      }
      if (t >= 384 && t < 398) {
        const u = (t - 384) / 14;
        v.y = -900 * (1 - u * u);
        v.x = glide_(v.x, p.x + p.f * 900, 0.12, f);
      }
      if (t >= 104) p.y = 0;
    }
  }
};
const heikeKit = {
  // how many times it has cracked, and what is left of the bare time
  still: p => !(p.k.bare > 0) && !(p.k.sore > 0) && p.k.still > 0.05,
  ask(p, o, c) {
    const N = p.k.on;
    if (!N) return false;
    // (first he has it: the key typed ahead waits)
    if (N.way || N.t < 6) return "wait";
    if (c.id === "M" || c.id === "H") {
      N.way = "shut" + c.id + "_";
      startMove(p, p.c.mv[N.way]);
      did(p, "shut");
      return true;
    }
    if (c.id === "throw") {
      N.way = "over_";
      startMove(p, p.c.mv.over_);
      did(p, "over");
      SND.swish(0.8);
      return true;
    }
    if (/^sp/.test(c.id) || (c.id === "super" && p.ki >= 200)) {
      unhand_(p, o, -700);
      setSt(p, "idle", "stand", 4);
      return false;
    }
    return "wait";
  },
  // a blow from the front breaks on the shell while he stands still
  ward(p, o, m, front, shot) {
    const K = p.k;
    if (!front || m.super || p.st !== "idle" || p.y < 0 || !heikeKit.still(p)) return false;
    const x = p.x + p.f * 300,
      y = m.low ? F0 - 330 : F0 - 900;
    K.cr = (K.cr || 0) + 1;
    K.sore = 0.95;
    K.still = 0;
    did(p, "shell");
    play_(p, p.c.po.taken_, 1);
    hs = m.big ? 9 : 6;
    shk = Math.max(shk, m.big ? 13 : 8);
    gain(p, 9);
    gain(o, 5);
    if (!shot && o.y === 0) {
      // the blow comes back into his arms: he is a moment late
      o.push = p.f * 420;
      o.ts = 0.42;
      o.tk = 0.45;
    }
    p.push = -p.f * (m.big ? 520 : 300);
    SND.crack(1.1);
    SND.steel(0.35);
    clash(x, y, 0.8);
    flakes_(x, y, 3 + K.cr, 900, { vx: p.f * 500, z: 0.8 });
    kit_(o, "touch", m, true);
    if (K.cr >= 3) {
      K.fall = 0.3;
      K.sore = 9;
    }
    say4(p, ["Shell", "It cracks", "It cracks", "It breaks"][K.cr] || "Shell", K.cr > 2 ? "bad" : "good");
    return true;
  },
  // it falls off him: bare, and faster
  bare(p) {
    const K = p.k,
      x = p.x + p.f * 40,
      y = F0 + p.y - 1000;
    K.cr = 0;
    K.fall = 0;
    K.sore = 0;
    K.bare = 8;
    did(p, "bare");
    flakes_(x, y, 15, 1700, { up: 700 });
    brine_(x, y, 22, 1500, { up: 500 });
    SND.crack(1.6);
    SND.boom(0.5);
    wave_(x, y, 0.8, 0.5);
    ring(x, y, 760, p.c.glow, 0.4);
    say4(p, "Bare", "bad");
  },
  touch(p, o, m, g) {
    const K = p.k;
    if (m.grip && !g && o.hp > 0 && o.y === 0 && !K.had && !o.iced && phase === "fight") {
      K.on = { t: 0 };
      K.had = 1; // once in a combo
    }
    if (m.crunch) {
      K.on = null;
      const c = maw_(p);
      crunch_(p, c[0], c[1], m.big ? 1.3 : 1);
    }
  },
  hurt(p, o, m) {
    const K = p.k;
    if (K.on) unhand_(p, o);
    heikeKit.drop(p);
    // (nothing protects him any more)
    if (m && m.dmg && K.bare > 0) hurt(o, p, m.dmg * 0.12);
  },
  // the claw comes home at once
  drop(p) {
    const K = p.k;
    if (K.claw) K.claw.t = 99;
    K.claw = K.back = null;
  },
  step(p, o, d) {
    const K = p.k,
      f = d * 60,
      m = p.mv;
    if (!p.combo) K.had = 0;
    // ── the shell
    K.still = p.st === "idle" && p.y === 0 && Math.abs(p.vx) < 170 && !(p.c0 && p.c0.dir) && phase === "fight" ? (K.still || 0) + d : 0;
    if (K.sore > 0) K.sore -= d;
    if (K.fall > 0 && (K.fall -= d) <= 0) heikeKit.bare(p);
    if (K.bare > 0) {
      K.bare -= d;
      if (K.bare <= 0) {
        // it has grown again
        K.bare = 0;
        SND.surf(0.5);
        brine_(p.x, F0 + p.y - 900, 16, 700, { up: 500, w: 240 });
        ring(p.x, F0 + p.y - 900, 620, FOAM_, 0.5);
      }
      // faster: his steps, his blows
      if (p.st === "idle" || p.st === "run") {
        const run = p.st === "run",
          G = p.c.G;
        p.x += p.vx * d * 0.26;
        p.walk += (0.26 * (p.vx * p.f * d * (run ? 0.48 : 0.6))) / (2 * (run ? G.run : G.s) * p.c.size);
      } else if (p.st === "move" && m && !m.jump && !m.air) p.s += f * 0.13;
    }
    p.body.mark = K.bare > 0 ? "B" : K.cr ? "" + Math.min(3, K.cr) : "";
    // (the jolt of a blow taken is over: he breathes again)
    if (p.st === "idle" && p.anim === p.c.po.taken_ && p.s > 17) play_(p, p.c.po.stand, 6);
    heikeKit.wade(p, o);
    // ── the claw at the end of its chain
    if (K.claw) {
      const q = K.claw;
      if (p.st !== "move" || !m || !m.claw) heikeKit.drop(p);
      else if (!K.back && (q.t >= 9 || q.t >= q.life - d * 2 || shots.indexOf(q) < 0)) {
        K.back = { x: cl(q.x, -ARENA - 200, ARENA + 200), s: p.s };
        SND.chain(0.9);
        // it holds: he comes with it
        if (o.st === "hit" && o.y === 0 && Math.abs(o.x - q.x) < 320) {
          o.push = (p.x + p.f * 760 - o.x) * 8.4;
          o.pulled = 1;
          K.back.got = 1;
          did(p, "drawn");
        }
        q.t = 99;
      }
    }
    // ── the one in the pincer
    const N = K.on;
    if (!N || (!N.t && hs > 0)) return;
    if (phase !== "fight" || o.hp <= 0 || (N.t && (p.st !== "move" || !p.mv.holds))) {
      if (o.hp > 0) unhand_(p, o);
      K.on = null;
      return;
    }
    // what the blow set off comes first: he is no longer there to be held (Varvara opens)
    if (!N.t && o.st === "move") {
      K.on = null;
      return;
    }
    if (!N.t) {
      startMove(p, p.c.mv.grip_);
      setSt(o, "hit", "held", 4);
      o.f = -p.f;
      o.vx = o.vy = o.push = 0;
      N.x = o.x;
      N.y = o.y;
      did(p, "held");
      say4(p, "In the pincer", "good");
      SND.snap(0.8);
    }
    N.t += f;
    o.stunT = 60;
    o.push = o.vx = o.vy = 0;
    // seen in time, he gets out, as from a throw
    if (N.t < 11 && o.techT > 0 && !N.way) {
      K.on = null;
      o.y = 0;
      forget(o);
      apart(p, o);
      did(p, "off");
      return;
    }
    bitten_(p, o, sm01(0, 7, N.t), N.x, N.y);
    if (!N.way && N.t >= 32) {
      N.way = "let_";
      startMove(p, p.c.mv.let_);
    }
    if (N.way === "let_" && p.s >= p.mv.go) {
      // let go, on his feet; he is the first to move
      K.on = null;
      o.y = 0;
      setSt(o, "hit", "hitC", 5);
      o.stunT = p.mv.len - p.s + 8;
    } else if (N.way === "over_" && p.s >= p.mv.go) {
      K.on = null;
      o.y = 0;
      land(p, o, { dmg: 88, hs: 24, rank: 3, big: 1, launch: -620, hit: "W", push: 1 });
      if (scene_ || o.st !== "juggle") return;
      o.vx = -p.f * 620;
      quake(p, (o.x - p.x) * p.f, 24);
      P_("crack", o.x, F0 + 10, 2.2, 200, 500, { add: 0, fade: 4, back: 1, asp: 2.6 });
      smoke_(o.x, F0 - 20, 8, 1400, { flat: 1, s: 130 });
      brine_(o.x, F0 - 40, 18, 1500, { up: 700 });
    }
  },
  // the tide: the sea comes up to the knees. The other one jumps lower and dashes shorter in it; the crab is at home
  tide(p, sec) {
    STAND = STAND.filter(q => !q.tide || q.own !== p);
    SND.surf(1.4);
    SND.drum(0.8);
    shk = Math.max(shk, 10);
    for (const s of [-1, 1]) brine_(p.x + s * 300, F0 - 40, 16, 1700, { up: 900, w: 120 });
    did(p, "tide");
    stand_({ tide: 1, own: p, x: p.x, life: sec, draw: (g, q, u) => tideDraw_(g, clk, 330 * tideUp_(q)) });
  },
  // what the water takes from the one who is not at home in it
  wade(p, o) {
    const K = p.k,
      q = STAND.find(q => q.tide && q.own === p),
      wet = q && tideUp_(q) > 0.5;
    if (!wet) {
      K.ox = undefined;
      return;
    }
    if (o.st === "air" && !K.low && o.vy < -900) {
      o.vy *= 0.8;
      K.low = 1;
      did(p, "waded");
      brine_(o.x, F0 - 260, 12, 1100, { up: 700 });
    }
    if (o.y === 0) K.low = 0;
    if ((o.st === "dash" || o.st === "bdash" || o.st === "run") && K.ox !== undefined) {
      o.x -= (o.x - K.ox) * 0.38;
      if (Math.random() < 0.4) brine_(o.x, F0 - 280, 1, 700, { up: 500 });
    }
    K.ox = o.x;
  },
  draw(p, o, g, t) {
    const m = p.mv;
    heikeKit.clawDraw(p, g, t);
    if (m && m.flag) flagDraw_(p, g, cl((p.s - m.flag[0]) / 3) * cl((m.flag[1] - p.s) / 6));
    if (m && m.anchor) anchorDraw_(p, g, cl((p.s - 4) / 3));
  },
  clawDraw(p, g, t) {
    const K = p.k,
      q = K.claw;
    if (!q || !p.b) return;
    const A = at2(p, p.b, ap(p.b.S2, 246, 690)),
      y = F0 - q.h0,
      u = K.back ? sm01(K.back.s, p.mv ? p.mv.home : K.back.s + 9, p.s) : 0,
      X = K.back ? lerp(K.back.x, A[0], u) : q.x,
      Y = K.back ? lerp(y, A[1], u) : lerp(A[1], y, cl(q.t * 9));
    links_(g, A, [X - p.f * 170, Y], K.back ? 90 * (1 - u) : 20, t);
    extra_("heike", g, K.back ? "clawShut" : "claw", X, Y, 1.05, K.back ? 0.1 * Math.sin(t * 30) * p.f : 0, 1, -p.f);
  },
  // the computer: it uses the shell, and what the pincer holds
  play(p, o, a, c, d) {
    const K = p.k,
      N = K.on;
    if (N) {
      c.cmd = null;
      c.down = false;
      if (!N.t || N.way) return;
      if (!N.ai) {
        const edge = ARENA + p.x * p.f; // the room behind him
        N.ai = level < 1 ? pick(["", "M", "H"]) : edge < 1500 ? pick(["throw", "throw", "H"]) : pick(["H", "H", "M", "throw"]);
        N.at = rnd(7, 16);
      }
      if (N.ai && N.t > N.at) c.cmd = { id: N.ai, s: 0 };
      return;
    }
    // it has broken on him: the other one is open
    if (K.sore > 0.72 && K.sore < 1 && level && free(p) && !c.cmd && Math.abs(o.x - p.x) < 1150) {
      c.down = false;
      c.dir = 0;
      c.cmd = { id: pick(["M", "M", "H", "K"]), s: 0 };
      return;
    }
    // a blow comes from the front: now and then he lets it break on him rather than guard (decided once for each blow)
    const m = o.st === "move" && o.mv && !o.mv.grab && !o.mv.super && !o.mv.noHit && o.s < o.mv.st + (o.mv.ac || 0) ? o.mv : null,
      D = Math.abs(o.x - p.x);
    if (m && D < (m.reach || 800) + 260 && level && free(p) && !(K.bare > 0) && !(K.sore > 0)) {
      if (a.saw !== m || !a.shell) {
        a.saw = m;
        a.shell = Math.random() < [0, 0.6, 0.75][level] ? 1 : 2;
      }
      if (a.shell === 1) {
        c.dir = 0;
        c.down = false;
        c.cmd = null;
      }
    } else if (!m) a.shell = 0;
    // he comes forward a few steps at a time and stands: what is thrown at him between two steps breaks on the shell
    if (level && free(p) && !c.cmd && c.dir === p.f && !(K.bare > 0) && !(K.sore > 0) && D < o.c.mv.M.reach + 420 && D > 760) {
      a.pace = (a.pace || 0) + d;
      if (a.pace > 0.75) a.pace = 0;
      if (a.pace > 0.3) c.dir = 0;
    }
    // someone shorter comes in: the pincer is there first
    const far = p.c.mv.M.reach + (o.c.hurt || 150);
    if (
      level &&
      free(p) &&
      !c.cmd &&
      o.c.mv.M.reach < p.c.mv.M.reach &&
      o.vx * o.f > 200 &&
      D > far - 260 &&
      D < far + 160 &&
      Math.random() < d * 5
    ) {
      c.down = false;
      c.dir = 0;
      c.cmd = { id: pick(["M", "M", "H"]), s: 0 };
      return;
    }
    // from afar, the sea first: he is at home in it
    if (level && free(p) && !c.cmd && D > 1400 && !(a.hold > 0) && Math.random() < d * 0.35 && !STAND.some(q => q.tide && q.own === p))
      c.cmd = { id: "sp4", s: pick([0, 1, 1]) };
  },
  against(p, o, a, c, d) {
    const N = p.k.on;
    // in the pincer: he knows a throw when he sees one
    if (N) {
      if (N.t > 4 && !N.out) {
        N.out = 1;
        if (Math.random() < [0.02, 0.14, 0.3][level]) c.cmd = { id: "throw", s: 0 };
      }
      return;
    }
    // he does not move: a hand on him, or a string of blows; bare, one goes for him
    if (!level || !free(o) || o.y < 0 || o.flurry > 0) return;
    const D = Math.abs(o.x - p.x);
    if (c.cmd) return;
    if (heikeKit.still(p) && p.k.still > 0.4 && D < 800 && Math.random() < d * (0.4 + 0.5 * level)) c.cmd = { id: "throw", s: 0 };
  }
};
// how he stands when the pincer holds someone before him
const heldBy_ = S => ({
  ...S,
  x: 0,
  y: -110,
  p: 0,
  l: 2,
  n: 0,
  tw: 0.7,
  Su: 6,
  Sf: 12,
  w: 36,
  Nu: -130,
  Nf: 40,
  Lx: 300,
  Rx: -260,
  Rr: -10,
  sa: 24,
  f: "calm"
});
CH.heike = {
  name: "HEIKE",
  kanji: "平",
  style: "Pincer",
  line: "A drowned general's armour, and the crab that wears it: stand before him, and the sea shuts on you.",
  superName: "Dan-no-ura",
  own: {
    name: "The shell",
    keys: ["~stand still"],
    text: "Standing still, a blow from the front breaks on his shell. Three cracks and it falls. Medium and heavy hold: strike again to shut the pincer, throw to send him over.",
    did: "shell"
  },
  states: 1, // his shell whole, cracked, gone: the orders of the drawing with "1", "2", "3", "B" after their name
  kit: heikeKit,
  size: 1,
  hp: 1150,
  power: 1.13,
  walk: 600,
  back: 600, // sideways: the same pace both ways
  jump: 2300,
  w: 700,
  tall: 1430,
  duck: 0.68,
  hurt: 210,
  leg: 0.77,
  lie: -340,
  lieW: -120,
  eye: 96,
  exact: 1, // his pincer goes where it is seen
  glow: HEIKE_,
  core: "255,240,222",
  brine: ["#0c2438", "#1d5468", "#4d9a9c", "#d9f0e6"], // his sea: its depth, its body, its light, its foam
  stars: [4, 4, 1],
  weapon: { tip: [380, -70], near: [90, -40] },
  place: "pool",
  S: { y: -120, p: 4, l: 12, n: 4, tw: 0.15, Su: -62, Sf: 88, w: 46, Nu: -116, Nf: 48, Lx: 250, Rx: -230, Rr: -4, sa: -20 },
  C: { y: -320, p: 12, l: 28, n: 4, Su: -50, Sf: 96, w: 62, Nu: -108, Nf: 60, Lx: 270, Rx: -250, Rr: -22, sa: -26 },
  AIR: { l: 12, p: 4, Lh: -36, Ln: 70, Rh: -92, Rn: 64, Lr: -30, Rr: -50, Su: -10, Sf: 66, w: 78, Nu: -150, Nf: 30, sa: 34 },
  TUCK: { Lh: -16, Ln: 96, Rh: -50, Rn: 96, l: 22 },
  BALL: { Lh: 0, Ln: 108, Rh: -24, Rn: 110, l: 38, n: 24, Su: -30, Sf: 110, w: 84, Nu: -60, Nf: 90, sa: -30 },
  DROP: { Lh: -68, Ln: 28, Rh: -98, Rn: 34, Lr: -26, Rr: -38, l: 8 },
  // the pincer, shut, stands before his face; the thin legs close on him
  GUARD: { y: -150, l: 12, p: 6, n: 14, tw: 0.4, Su: -28, Sf: 112, w: 88, Nu: -86, Nf: 80, Lx: 240, Rx: -230, Rr: -8, sa: -30, o: "front" },
  CGUARD: {
    y: -340,
    l: 28,
    p: 12,
    n: 14,
    tw: 0.4,
    Su: -22,
    Sf: 110,
    w: 92,
    Nu: -90,
    Nf: 70,
    Lx: 270,
    Rx: -250,
    Rr: -22,
    sa: -30,
    o: "front"
  },
  JOLT: { Su: -40, Sf: 122, w: 86 },
  PARRY: { y: -110, l: 2, tw: -0.3, Su: -36, Sf: 96, w: 66, Nu: -130, Nf: 50, Lx: 230, Rx: -230, sa: 10 },
  BEAT: [
    [{ w: 70 }, { y: -140, l: 20, tw: 0.7, Su: -6, Sf: 20, w: 18, x: 40, sa: 30 }, { w: 14 }],
    [{ Su: -70, w: 10 }, { y: -80, l: -6, tw: 0.5, Su: 54, Sf: 30, w: 88, x: 26, sa: 36, o: "up" }, { w: 84 }],
    [{ Su: 6, Sf: 80, w: 90 }, { y: -190, l: 28, tw: 0.6, Su: -48, Sf: 20, w: -22, x: 30, sa: 26 }, { w: -28 }]
  ],
  // small quick steps, sideways: his body slides, only the legs run
  G: { s: 92, up: 44, run: 150, runUp: 64, heavy: 1 },
  gait: { bob: 4, sway: 0.6, a: { sa: 4 }, b: { sa: -8 } },
  RUN: { y: -150, l: 24, p: 10, n: 4, Su: -48, Sf: 104, w: 66, Nu: -140, Nf: 44, sa: 24 },
  stride: { bob: 10, tw: 0.1 },
  last: { move: "H", from: 1480, line: -0.2 },
  ai: { far: ["sp1", "sp1", "sp3", "sp4"] },
  rush: { keys: ["L", "M", "cL", "K", "L", "M"], gap: 20, end: "cH", wait: 30 },
  // his claw in the air is drawn with its chain (heikeKit.clawDraw); the wave of the great tide
  shot(g, s) {
    if (s.kind !== "surge") return s.kind === "claw";
    const z = 2.7 * sm01(0, 0.22, s.t),
      al = cl((s.life - s.t) * 6);
    extra_("heike", g, "wave", s.x - s.f * 90 * z, F0 - 150 * z + 30, z, 0.03 * Math.sin(s.t * 14), al, -s.f);
    if (Math.random() < 0.6) brine_(s.x + s.f * 200, F0 - rnd(300, 260 * z + 20), 1, 900, { an: s.f > 0 ? 0 : Math.PI, sp: 0.8, up: 300 });
    return true;
  },
  pop(p, x, y, k) {
    brine_(x, y, (10 * k) | 0, 1900 * k, { an: p.f > 0 ? 0 : Math.PI, sp: 1.1, up: 260 });
  },
  po(S, C, c, back) {
    const F_ = {
        shell: {
          ...S,
          y: -330,
          p: 10,
          l: 30,
          n: 22,
          tw: 0.5,
          Su: -24,
          Sf: 112,
          w: 92,
          Nu: -100,
          Nf: 40,
          Lx: 270,
          Rx: -250,
          Rr: -20,
          sa: -30,
          f: "closed"
        }
      },
      H_ = heldBy_(S),
      AIR_ = { ...S, ...this.AIR, Lk: 1, Rk: 1, y: 0 };
    return {
      // he hardly breathes: only the pincer opens and shuts, slowly, and the thin legs stir
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, w: S.w, Su: S.Su, Nu: S.Nu, sa: S.sa }],
          [0.3, { w: S.w - 14, sa: S.sa - 6 }],
          [0.5, { y: S.y - 9, l: S.l + 1.4, w: S.w - 10, Su: S.Su + 2, Nu: S.Nu - 3, n: S.n + 2 }],
          [0.8, { w: S.w + 9, sa: S.sa + 3 }]
        ],
        170
      ),
      // the shell is all there is; it opens, he stands up, and the pincer shuts twice
      intro: c(
        [
          [0.1, { ...F_.shell, sa: -30 }],
          [22, { ...F_.shell, y: -324 }],
          [30, { y: -330, sa: 34, f: "calm" }, "x"],
          [44, { ...S, y: -100, l: 2, sa: 38, w: 60, Su: -20 }],
          [54, { Su: -6, Sf: 60, w: 96, f: "shout" }],
          [57, { w: 56 }, "x"],
          [61, { w: 98 }],
          [64, { w: 54 }, "x"],
          [72, { w: 60 }],
          [84, S, "s"]
        ],
        88
      ),
      // the pincer raised to the moon, the fan open at his side
      win: c(
        [
          [12, { y: -140, l: 18, n: 12, Su: -90, Sf: 80, w: 0, f: "closed" }],
          [26, { y: -50, l: -8, p: -2, n: -12, tw: 0.3, Su: 86, Sf: 14, w: 142, Nu: -140, Nf: 60, sa: 38, o: "up", f: "shout" }],
          [29, { w: 104 }, "x"],
          [34, { w: 140 }],
          [37, { w: 102 }, "x"],
          [62, { w: 104, f: "calm" }]
        ],
        62
      ),
      grab: c(
        [
          [
            4,
            {
              Lx: S.Lx + 160,
              Rx: S.Rx + 40,
              x: 90,
              y: -190,
              l: 22,
              p: 6,
              tw: 0.9,
              Su: 14,
              Sf: 6,
              w: 62,
              Nu: -150,
              Nf: 40,
              sa: 26,
              f: "shout"
            },
            "x"
          ],
          [7, { w: 34 }],
          [12, { Su: 16 }],
          [18, { Lx: S.Lx + 160 }],
          [23, { Ly: 20 }],
          [29, { ...back, x: 90, Lx: S.Lx + 90, Rx: S.Rx + 90 }, "s"]
        ],
        29
      ),
      // ── in his staged moves ──
      hoist_: c(
        [
          [0.1, H_],
          [10, { ...H_, y: -90, l: -8, Su: 14, w: 42 }],
          [20, { w: 48 }],
          [22, { w: 26, l: 2 }, "x"],
          [28, { y: -60, l: -18, p: -8, n: -10, Su: 60, Sf: 14, w: 108, sa: 38, o: "up" }],
          [34, { l: -22 }],
          [
            38,
            { x: 130, y: -230, Lx: 470, l: 32, p: 12, tw: 0.95, Su: -6, Sf: 0, w: 36, Nu: 172, Nf: 20, Rr: -38, o: "", f: "shout" },
            "x"
          ],
          [44, { l: 38, Su: -20, w: 30 }],
          [62, { f: "calm" }],
          [78, S, "s"]
        ],
        84
      ),
      clasp_: c(
        [
          [0.1, { ...H_, x: 60, Lx: 420, y: -200, l: 20 }],
          [16, { ...H_, w: 30, f: "shout" }],
          [40, { l: -4, Su: 12, w: 38 }],
          [80, { w: 42 }]
        ],
        90
      ),
      haulA_: c(
        [
          [
            0.1,
            {
              ...S,
              x: 60,
              y: -210,
              l: 26,
              p: 10,
              tw: 0.9,
              Su: 4,
              Sf: 0,
              w: 4,
              vis: 0,
              Nu: 4,
              Nf: 20,
              N: "fist",
              Lx: 420,
              Rx: -330,
              Rr: -40,
              sa: 24,
              f: "shout"
            }
          ],
          [15, { l: 20, y: -240, Lx: 440 }]
        ],
        20
      ),
      haulB_: c(
        [
          [
            4,
            {
              x: -40,
              y: -190,
              l: -20,
              p: -8,
              n: -4,
              tw: -0.4,
              Su: -30,
              Sf: 60,
              w: 30,
              vis: 0,
              Nu: -60,
              Nf: 80,
              N: "fist",
              Lx: 330,
              Lr: 14,
              Rx: -250,
              f: "shout"
            },
            "x"
          ],
          [12, { l: -26 }],
          [18, { l: -10 }]
        ],
        20
      ),
      // an arm called down: what hangs over him falls
      drop_: c(
        [
          [10, { y: -50, l: -12, p: -6, n: -14, Su: 84, Sf: 14, w: 132, Nu: 84, Nf: 10, N: "open", sa: 38, f: "shout", o: "up" }],
          [18, { l: -16 }],
          [21.5, { y: -290, l: 32, p: 12, n: 4, Su: -40, Sf: 20, w: 4, Nu: -50, Nf: 10, Lx: S.Lx + 60, sa: 6, o: "" }, "x"],
          [44, { f: "calm" }],
          [60, S, "s"]
        ],
        64
      ),
      soar_: c(
        [
          [
            2,
            { ...AIR_, x: 0, tw: 0.8, Nu: 74, Nf: 8, N: "fist", Su: -50, Sf: 100, w: 60, l: -8, n: -12, sa: 38, f: "shout", o: "front" },
            "x"
          ],
          [20, { Nu: 88, Lh: -44, Ln: 60, Rh: -90, Rn: 40 }],
          [40, { Nu: 92 }]
        ],
        60
      ),
      lashA_: c(
        [
          [4, { ...AIR_, Nu: 120, Nf: 30, N: "fist", l: -12, tw: -0.2, Su: -50, Sf: 100, w: 60, sa: 30, o: "front" }],
          [7.4, { Nu: -30, Nf: 0, l: 26, tw: 0.9, f: "shout" }, "x"],
          [18, { Nu: -40 }]
        ],
        30
      ),
      lashB_: c(
        [
          [4, { ...AIR_, Nu: -110, Nf: 20, N: "fist", l: 22, tw: -0.1, Su: -50, Sf: 100, w: 60, sa: 30, o: "front" }],
          [7.4, { Nu: 60, Nf: 6, l: -10, tw: 0.9, f: "shout" }, "x"],
          [18, { Nu: 72 }]
        ],
        30
      ),
      plant_: c(
        [
          [
            10,
            { ...AIR_, Nu: 104, Nf: 16, N: "fist", l: -20, p: -8, n: -8, tw: 0.2, Su: 60, Sf: 40, w: 128, sa: 38, f: "shout", o: "front" }
          ],
          [22, { l: -24, Nu: 108 }],
          [
            30.4,
            {
              Lk: 0,
              Rk: 0,
              Lr: 0,
              x: 20,
              y: -330,
              l: 38,
              p: 14,
              n: -4,
              tw: 0.8,
              Nu: -30,
              Nf: -10,
              Su: -70,
              Sf: 60,
              w: 0,
              Lx: 330,
              Rx: -280,
              Rr: -36
            },
            "x"
          ],
          [48, { f: "calm" }]
        ],
        60
      ),
      // his legs only: the shell before him does not move
      scuttle_: cycle(
        { ...F_.shell, x: 0, y: -240, sa: 30, Lx: 330, Rx: -270 },
        [0, 1, 2, 3].map(i => [
          i / 4,
          {
            Lx: i & 1 ? 200 : 400,
            Ly: i & 1 ? 50 : 0,
            Rx: i & 1 ? -170 : -330,
            Ry: i & 1 ? 0 : 50,
            y: i & 1 ? -226 : -246,
            sa: i & 1 ? 36 : 18
          }
        ]),
        10
      ),
      brake_: c(
        [
          [
            4,
            {
              ...S,
              y: -260,
              l: -24,
              p: -6,
              n: 10,
              Lx: 430,
              Lr: 26,
              Rx: -160,
              Su: -110,
              Sf: 110,
              w: 30,
              Nu: 150,
              Nf: 30,
              sa: 38,
              f: "shout"
            },
            "x"
          ],
          [14, { l: -16, y: -230 }]
        ],
        20
      ),
      tideA_: c(
        [
          [8, { y: -40, l: -14, p: -6, n: -12, tw: 0.2, Nu: 96, Nf: 10, N: "open", Su: 60, Sf: 40, w: 130, sa: 38, f: "shout", o: "up" }],
          [40, { l: -17, Nu: 92 }],
          [50, { y: -280, l: 34, p: 14, n: 6, Nu: -50, Nf: 10, Su: -46, Sf: 30, w: 6, Lx: S.Lx + 30, sa: 10, o: "" }, "x"],
          [70, { f: "calm" }]
        ],
        80
      ),
      // the pincer under the water, then up with what it has found
      scoop_: c(
        [
          [7, { ...C, l: 44, p: 16, tw: 0.5, Su: -70, Sf: 20, w: -36, Nu: 170, Nf: 20, sa: -20 }],
          [10, { w: -30 }],
          [18, { ...H_, y: -60, l: -10, Su: 14, w: 46, f: "shout", sa: 38 }],
          [22, { w: 52 }],
          [24.2, { w: 8, l: 8, y: -170 }, "x"],
          [44, { f: "calm" }],
          [62, S, "s"]
        ],
        64
      ),
      summon_: c(
        [
          [10, { y: -240, l: 26, p: 8, n: 18, Su: -80, Sf: 80, w: 0, Nu: -110, Nf: 60, sa: -30, f: "closed" }],
          [
            22,
            { y: -40, l: -12, p: -4, n: -16, tw: 0.2, Su: 84, Sf: 12, w: 141, Nu: 150, Nf: 20, N: "open", sa: 38, f: "shout", o: "up" },
            "x"
          ],
          [60, { w: 134, l: -14 }],
          [110, { w: 141 }]
        ],
        400
      ),
      // the same arm shuts its pincer, and the other one does as it does
      fist_: c(
        [
          [
            0.1,
            { y: -40, l: -12, p: -4, n: -16, tw: 0.2, Su: 84, Sf: 12, w: 141, Nu: 150, Nf: 20, N: "open", sa: 38, f: "shout", o: "up" }
          ],
          [2.4, { w: 96, y: -90, l: -4, sa: 10 }, "x"],
          [60, { w: 98 }]
        ],
        80
      ),
      // a blow has broken on the shell: he sinks a little behind it, and has not moved
      taken_: c(
        [
          [2, { y: S.y - 40, l: S.l + 10, n: 20, Su: -44, Sf: 108, w: 66, Nu: -100, Nf: 70, sa: -30, f: "closed" }, "x"],
          [9, { l: S.l + 6 }],
          [12, { f: "calm" }],
          [18, S, "s"]
        ],
        18
      )
    };
  },
  scenes: heikeScenes,
  stages: { strait: straitStage },
  blows(S, C) {
    const F = this,
      B = o => blow(F, o),
      D = o => blow(F, o, C),
      J = o => blow(F, { air: 1, ...o }),
      // from another pose than his stance: he holds someone
      from = (base, o) => {
        const len = o.st + o.ac + o.rc,
          K = [[0, base], ...o.keys],
          all = [...K, ...home(F, S, K, K[K.length - 1][0], len)].sort((a, b) => a[0] - b[0]);
        return { hit: "W", rank: 3, dmg: 0, holds: 1, ...o, len, anim: compile(base, all, len, { ov: 0.5 }) };
      },
      HELD = heldBy_(S);
    return {
      // the iron fan, shut, in the ribs
      L: B({
        mark: 0.45, // a small star: the fan, that opens as it strikes, stays seen
        hit: "N",
        st: 7,
        ac: 3,
        rc: 11,
        dmg: 38,
        hs: 16,
        bs: 12,
        reach: 860,
        keys: [
          [3.4, { x: -14, l: 6, tw: -0.2, Nu: -150, Nf: 110, N: "grip", Su: -110, o: "back" }],
          [
            7.4,
            {
              x: 200,
              Lx: S.Lx + 200,
              Rx: S.Rx + 90,
              l: 26,
              p: 8,
              tw: 0.9,
              Nu: -4,
              Nh: -78,
              Nf: 4,
              N: "rest",
              Su: -140,
              Sf: 96,
              w: -14,
              Rr: -20,
              sa: 12,
              o: "back"
            },
            "x"
          ],
          [11, { l: 24, Nh: -70 }]
        ]
      }),
      // the pincer, straight from the hip: it opens on the way and holds what it meets
      M: B({
        grip: 1,
        st: 11,
        ac: 3,
        rc: 18,
        dmg: 62,
        hs: 22,
        bs: 15,
        keys: [
          [6, { x: -30, y: -120, l: -4, p: -2, n: 4, tw: -0.4, Su: -128, Sf: 118, w: 26, Nu: -96, Nf: 60, Lx: S.Lx - 20, sa: -28 }],
          [8.6, { x: 20, w: 32, Lx: S.Lx + 150, Ly: 46 }],
          [
            11.6,
            {
              x: 430,
              Lx: S.Lx + 480,
              Ly: 0,
              Rx: S.Rx + 210,
              Ry: 26,
              y: -210,
              l: 22,
              p: 8,
              n: 0,
              tw: 0.9,
              Su: 4,
              Sf: -2,
              w: 36,
              Nu: -160,
              Nf: 40,
              Rr: -40,
              sa: 26,
              f: "shout"
            },
            "x"
          ],
          [13.4, { w: 8, Rx: S.Rx + 260, Ry: 0 }],
          [18, { x: 436, w: 4, f: "calm" }]
        ]
      }),
      // from behind his head, wide open, then all his weight falls forwards with it
      H: B({
        grip: 1,
        st: 19,
        ac: 4,
        rc: 29,
        dmg: 108,
        hs: 28,
        bs: 18,
        big: 1,
        keys: [
          [10, { x: -30, y: -70, p: -6, l: -18, n: -6, tw: 0.3, Su: 92, Sf: 44, w: 172, Nu: -150, Nf: 60, Lx: S.Lx - 40, sa: 36, o: "up" }],
          [15, { x: -50, y: -56, l: -23, w: 181, Lx: S.Lx + 20, Ly: 50 }],
          [17.6, { x: 200, Su: 60, Sf: 26, w: 122, Lx: S.Lx + 400, Ly: 70, Rx: S.Rx + 60, Rr: -30, f: "shout" }],
          [18.4, { o: "" }],
          [
            19.8,
            {
              x: 600,
              y: -300,
              p: 14,
              l: 40,
              n: -14,
              tw: 0.95,
              Su: -12,
              Sf: 0,
              w: 30,
              Nu: 178,
              Nf: 20,
              Lx: 970,
              Ly: 0,
              Rx: S.Rx + 330,
              Rr: -46
            }
          ],
          [21.4, { w: 0 }],
          [30, { x: 612, y: -310, w: -8, f: "calm" }]
        ]
      }),
      // the sole of an armoured boot
      K: B({
        kick: 1,
        hit: "L",
        st: 10,
        ac: 4,
        rc: 17,
        dmg: 58,
        hs: 20,
        bs: 13,
        push: 1300,
        keys: [
          [
            6,
            {
              x: 40,
              y: -60,
              l: 2,
              p: 0,
              n: 6,
              Lk: 1,
              Lh: 34,
              Ln: 104,
              Lr: 10,
              Rx: S.Rx + 90,
              Su: -70,
              Sf: 96,
              w: 46,
              Nu: -150,
              Nf: 50,
              sa: 10,
              o: "kick"
            }
          ],
          [10.4, { x: 190, y: -50, p: -14, l: -20, n: 12, Lh: 10, Ln: 4, Lr: 36, Rx: S.Rx + 230, sa: 30, f: "shout" }, "x"],
          [15, { Lh: 8 }],
          [19, { Lh: 6, Ln: 90, l: 0, p: 0, f: "calm" }]
        ]
      }),
      cL: D({
        mark: 0.45,
        low: 1,
        hit: "N",
        st: 7,
        ac: 3,
        rc: 11,
        dmg: 34,
        hs: 15,
        bs: 11,
        reach: 840,
        keys: [
          [3.4, { l: 22, tw: -0.1, Nu: -150, Nf: 90, N: "grip", Su: -100, o: "back" }],
          [
            7.4,
            {
              x: 190,
              Lx: C.Lx + 190,
              Rx: C.Rx + 90,
              l: 48,
              p: 16,
              n: -10,
              tw: 0.9,
              Nu: -14,
              Nh: -70,
              Nf: 4,
              N: "rest",
              Su: -146,
              Sf: 110,
              w: 4,
              sa: 10,
              o: "back"
            },
            "x"
          ],
          [11, { l: 46 }]
        ]
      }),
      // the pincer along the ground, at the ankles
      cM: D({
        low: 1,
        st: 11,
        ac: 3,
        rc: 19,
        dmg: 60,
        hs: 21,
        bs: 13,
        keys: [
          [6, { x: -20, l: 16, tw: -0.3, Su: -132, Sf: 100, w: 6, Nu: -90, Nf: 60, sa: -28 }],
          [
            11.6,
            {
              x: 340,
              Lx: C.Lx + 380,
              y: -390,
              p: 18,
              l: 54,
              n: -22,
              tw: 0.95,
              Su: -30,
              Sf: 14,
              w: 20,
              Nu: 178,
              Nf: 20,
              Rx: C.Rx + 150,
              Rr: -44,
              sa: 30,
              f: "shout"
            },
            "x"
          ],
          [13.4, { w: -14 }],
          [18, { w: -16, f: "calm" }]
        ]
      }),
      // from under him, up over his own head
      cH: D({
        up: 1,
        st: 12,
        ac: 5,
        rc: 27,
        dmg: 98,
        hs: 26,
        bs: 16,
        launch: -2150,
        big: 1,
        keys: [
          [7, { y: -380, l: 40, tw: -0.3, Su: -140, Sf: 100, w: 6, Nu: -90, Nf: 70, sa: -28 }],
          [10, { y: -390, w: 12 }],
          [12.8, { x: 190, Lx: C.Lx + 190, Rx: C.Rx + 90, y: -170, l: 10, p: 0, tw: 0.8, Su: -4, Sf: 8, w: 34, f: "shout" }],
          [15.4, { x: 210, y: -50, l: -16, p: -8, n: -14, Su: 78, Sf: 10, w: 104, Nu: -150, Nf: 30, Rr: -40, sa: 36, o: "up" }],
          [17, { w: 90 }],
          [25, { l: -14, w: 92, f: "calm" }]
        ]
      }),
      // on one hand almost, the back leg swept along the ground
      cK: D({
        kick: 1,
        hit: "R",
        low: 1,
        kd: 1,
        st: 10,
        ac: 4,
        rc: 23,
        dmg: 52,
        hs: 20,
        bs: 12,
        keys: [
          [6, { y: -370, l: 30, p: 10, Lx: 150, Rk: 1, Rh: -80, Rn: 100, Rr: -10, Nu: -90, Nf: 30 }],
          [
            10.4,
            {
              x: 130,
              y: -400,
              l: -16,
              p: -24,
              n: 20,
              tw: 0.4,
              Lx: 130,
              Lr: -30,
              Rh: -14,
              Rn: 4,
              Rr: 60,
              Su: -40,
              Sf: 90,
              w: 60,
              Nu: -120,
              Nf: 6,
              sa: 20,
              f: "shout"
            },
            "x"
          ],
          [15, { Rh: -12 }],
          [20, { Rh: -60, Rn: 90, Rr: 0, Lr: 0, f: "calm" }]
        ]
      }),
      // shut, it is a hammer: both feet leave the ground, and it comes down
      fH: B({
        over: 1,
        leap: [10, 24, -260],
        st: 24,
        ac: 4,
        rc: 26,
        dmg: 108,
        hs: 26,
        bs: 17,
        big: 1,
        keys: [
          [7, { y: -260, l: 26, p: 8, tw: 0, Su: -70, Sf: 60, w: -8, Nu: -80, Nf: 60, sa: -28 }],
          [
            15,
            {
              x: 230,
              y: 10,
              Lk: 1,
              Rk: 1,
              Lh: -40,
              Ln: 80,
              Rh: -90,
              Rn: 70,
              l: -16,
              p: -8,
              n: -6,
              tw: 0.4,
              Su: 96,
              Sf: 30,
              w: 126,
              Nu: 88,
              Nf: 30,
              sa: 38,
              o: "up"
            }
          ],
          [21, { x: 430, l: -20, Su: 100, w: 132 }],
          [22.4, { f: "shout" }],
          [
            24.6,
            {
              x: 610,
              y: -280,
              Lk: 0,
              Rk: 0,
              Lx: 870,
              Rx: 330,
              Rr: -40,
              l: 40,
              p: 14,
              n: -6,
              tw: 0.8,
              Su: -18,
              Sf: 2,
              w: -14,
              Nu: -60,
              Nf: 20,
              o: ""
            }
          ],
          [26, { y: -320, l: 48, Su: -36, w: -34 }],
          [36, { w: -34, f: "calm" }]
        ],
        ev: [[26, p => (quake(p, 700, 20), SND.crack(0.8), brine_(p.x + p.f * 700, F0 - 20, 14, 1300, { up: 700 }))]]
      }),
      jL: J({
        mark: 0.45,
        hit: "N",
        st: 6,
        ac: 7,
        rc: 9,
        dmg: 34,
        hs: 17,
        bs: 11,
        reach: 640,
        keys: [
          [3, { Nu: 150, Nf: 60, tw: -0.1, N: "grip" }],
          [6.6, { Nu: -30, Nh: -60, Nf: 4, l: 24, tw: 0.9, N: "rest" }, "x"],
          [13, { Nu: -36 }]
        ]
      }),
      jM: J({
        st: 9,
        ac: 6,
        rc: 13,
        dmg: 62,
        hs: 20,
        bs: 13,
        keys: [
          [5.6, { Su: -120, Sf: 116, w: 30, l: -6, tw: -0.3 }],
          [9.4, { Su: -24, Sf: 2, w: 14, l: 28, n: -6, tw: 0.9, Nu: 170, f: "shout" }, "x"],
          [11, { w: -20 }],
          [16, { w: -22 }]
        ]
      }),
      jH: J({
        st: 12,
        ac: 7,
        rc: 16,
        dmg: 98,
        hs: 25,
        bs: 16,
        spike: 1,
        big: 1,
        keys: [
          [8, { Su: 104, Sf: 34, w: 142, Nu: 90, Nf: 30, l: -20, p: -10, Lh: -50, Ln: 90, Rh: -104, Rn: 90, o: "up" }],
          [10.4, { w: 146, l: -23 }],
          [14, { Su: 0, Sf: 6, w: 8, Nu: -30, l: 34, p: 12, tw: 0.8, f: "shout", o: "" }],
          [17, { Su: -52, w: -44, l: 46 }],
          [26, { w: -48 }]
        ]
      }),
      jK: J({
        kick: 1,
        hit: "L",
        st: 7,
        ac: 11,
        rc: 9,
        dmg: 52,
        hs: 19,
        bs: 12,
        keys: [
          [3.6, { Lh: 10, Ln: 110, Rh: -40, Rn: 110, l: 8, o: "kick" }],
          [7.4, { Lh: -24, Ln: 2, Lr: 34, Rh: -60, Rn: 110, l: -14, p: -10, Su: -40, Sf: 90, w: 60, f: "shout" }, "x"],
          [18, { Lh: -26 }]
        ]
      }),
      // ── in the pincer ──
      grip_: from(HELD, {
        noHit: 1,
        st: 60,
        ac: 0,
        rc: 6,
        keys: [
          [0.1, { x: 0, y: -220, l: 22, Su: 2, Sf: 0, w: 16, Lx: 460, Rx: -390, Rr: -36 }],
          [9, { ...HELD, w: 34 }],
          [18, { w: 30, Su: 8 }],
          [28, { w: 34, Su: 6 }]
        ]
      }),
      // it shuts
      shutM_: from(HELD, {
        crunch: 1,
        st: 8,
        ac: 2,
        rc: 20,
        dmg: 58,
        hs: 24,
        bs: 14,
        reach: 1000,
        kd: 1,
        keys: [
          [5.4, { w: 50, Su: 10, l: -4, sa: 34 }],
          [8.2, { w: 4, Su: 0, Sf: 2, l: 14, y: -180, sa: -10, f: "shout" }, "x"],
          [14, { w: 2, f: "calm" }]
        ]
      }),
      // it shuts, with the whole weight of him, on the ground
      shutH_: from(HELD, {
        crunch: 1,
        st: 14,
        ac: 2,
        rc: 26,
        dmg: 92,
        hs: 28,
        bs: 16,
        reach: 1000,
        big: 1,
        kd: 1,
        keys: [
          [9, { y: -40, l: -20, p: -8, n: -8, Su: 62, Sf: 16, w: 118, sa: 38, o: "up" }],
          [11, { w: 122, l: -22 }],
          [14.2, { x: 60, Lx: 360, y: -250, l: 36, p: 12, tw: 0.9, Su: -20, Sf: 4, w: -14, Nu: 172, Nf: 20, Rr: -36, o: "", f: "shout" }],
          [22, { l: 38, f: "calm" }]
        ]
      }),
      // over his shoulders, on the ground behind him
      over_: from(HELD, {
        noHit: 1,
        st: 19,
        go: 19,
        ac: 0,
        rc: 23,
        keys: [
          [5, { y: -240, l: 20, Su: -8, Sf: 14, w: 26 }],
          [12, { y: -30, l: -14, p: -6, n: -10, tw: 0.4, Su: 86, Sf: 12, w: 122, sa: 38, o: "up", f: "shout" }],
          [19, { y: -170, l: -44, p: -14, n: -20, tw: 0, Su: 158, Sf: 14, w: 190, Rx: -330, Lr: 14 }],
          [27, { w: 200, f: "calm" }]
        ]
      }),
      let_: from(HELD, {
        noHit: 1,
        st: 9,
        go: 9,
        ac: 0,
        rc: 13,
        keys: [
          [7, { y: -150, l: 12, Su: -8, Sf: 10, w: 26 }],
          [10, { w: 46 }],
          [14, { w: 44 }]
        ]
      }),
      // ── his skills ──
      // the claw leaves his arm at the end of its anchor chain, and comes back with what it took
      ...three("sp1", s =>
        B({
          name: "Ikari-zume",
          noHit: 1,
          claw: 1,
          reach: 900,
          st: 17 - s,
          ac: 0,
          rc: 41 - 2 * s,
          home: 46 - 3 * s,
          dmg: 0,
          keys: [
            [8, { x: -40, y: -130, l: -14, p: -6, n: 2, tw: -0.4, Su: -146, Sf: 108, w: 0, Nu: -40, Nf: 50, Lx: S.Lx - 30, sa: -28 }],
            [14 - s, { x: -48, l: -17 }],
            [
              17 - s,
              { x: 90, Lx: S.Lx + 190, y: -210, l: 28, p: 10, tw: 0.9, Su: 4, Sf: 0, w: 30, Nu: 176, Nf: 20, Rr: -42, sa: 28, f: "shout" },
              "x"
            ],
            [17.2 - s, { vis: 0 }],
            [27 - s, { l: 26 }],
            [36 - 2 * s, { x: 40, l: -12, p: -8, tw: -0.2, Su: -30, Sf: 40, w: 20, Nu: -60, Nf: 60, f: "calm" }],
            [46 - 3 * s, { vis: 1, x: 20, l: -6, w: 14 }],
            [48 - 3 * s, { l: -16, Su: -60, Sf: 70, w: 14 }]
          ],
          ev: [
            [
              17 - s,
              p => {
                const h = at2(p, p.b, ap(p.b.blade, 150, 0)),
                  v = 4300 + 200 * s;
                shoot(p, {
                  kind: "claw",
                  v,
                  life: (1250 + 260 * s) / v,
                  x: h[0],
                  dmg: 62 + 10 * s,
                  hs: 34,
                  bs: 16,
                  hit: "W",
                  h0: 830,
                  cine: s === 2 ? "ikari" : 0
                });
                p.k.claw = shots[shots.length - 1];
                p.k.back = null;
                SND.chain(1.3);
                SND.swish(1.2);
              }
            ],
            [46 - 3 * s, () => SND.snap(0.7)]
          ]
        })
      ),
      // the torn banner planted in the air: he goes up with it
      ...three("sp2", s =>
        B({
          name: "Akahata",
          up: 1,
          hit: "N",
          st: 7,
          ac: 14,
          rc: 34 + 3 * s,
          multi: 2,
          gap: 8,
          dmg: 40 + 5 * s,
          hs: 28,
          bs: 15,
          big: 1,
          reach: 620,
          launch: -1700,
          last: { dmg: 56 + 8 * s, launch: -2150, stage: 1 },
          inv: [0, 9 + 2 * s],
          jump: [7, -1750 - 150 * s, 240],
          flag: [4, 34],
          cine: s === 2 ? "hata" : 0,
          keys: [
            [4.6, { y: -340, l: 36, p: 12, tw: -0.2, Nu: -110, Nf: 60, N: "fist", Su: -50, Sf: 100, w: 60, sa: -30 }],
            [
              8,
              {
                x: 40,
                y: -40,
                l: 0,
                tw: 0.8,
                Nu: 40,
                Nf: 20,
                Lk: 1,
                Rk: 1,
                Lh: -66,
                Ln: 24,
                Rh: -104,
                Rn: 20,
                Lr: -36,
                Rr: -56,
                sa: 20,
                f: "shout"
              },
              "x"
            ],
            [12, { Nu: 84, Nf: 6, l: -14, p: -6, n: -12, sa: 38, o: "front" }],
            [26, { Nu: 90, Lh: -44, Ln: 60, Rh: -90, Rn: 40 }],
            [40, { Nu: 20, Nf: 40, l: 8, Lh: -70, Ln: 28, Rh: -98, Rn: 32, f: "calm" }]
          ]
        })
      ),
      // sideways, all legs out, the shell before him: one blow breaks on it
      ...three("sp3", s =>
        B({
          name: "Yokobashiri",
          hit: "S",
          st: 13 - s,
          ac: 22,
          rc: 26,
          dmg: 82 + 9 * s,
          hs: 28,
          bs: 18,
          reach: 420,
          big: 1,
          wall: 1,
          armor: [4, 34 - s],
          cine: s === 2 ? "yoko" : 0,
          keys: [
            [
              7,
              {
                x: -60,
                y: -260,
                p: 12,
                l: 24,
                n: 20,
                tw: 0.3,
                Su: -30,
                Sf: 116,
                w: 88,
                Nu: -110,
                Nf: 60,
                Lx: S.Lx - 40,
                sa: -30,
                f: "closed"
              }
            ],
            [11 - s, { x: -70 }],
            [13 - s, { x: 60, l: 34, sa: 34, Lx: S.Lx + 190, Ly: 40 }],
            [18 - s, { x: 420 + 40 * s, Lx: S.Lx + 330, Ly: 0, Rx: S.Rx + 520, Ry: 40 }],
            [23 - s, { x: 720 + 80 * s, Lx: S.Lx + 860, Ly: 40, Rx: S.Rx + 560, Ry: 0, f: "shout" }],
            [28 - s, { x: 940 + 110 * s, Lx: S.Lx + 1000 + 110 * s, Ly: 0, Rx: S.Rx + 900, Ry: 40 }],
            [34 - s, { x: 1060 + 130 * s, Lx: S.Lx + 1090 + 130 * s, Rx: S.Rx + 1010 + 130 * s, Ry: 0, l: 26, sa: 20 }],
            [42 - s, { f: "calm" }]
          ],
          ev: [[12 - s, () => SND.surf(0.7)]]
        })
      ),
      // the tide
      ...three("sp4", s =>
        B({
          name: "Shio",
          noHit: 1,
          trace: "",
          st: 19 - 2 * s,
          ac: 0,
          rc: 23 - s,
          dmg: 0,
          keys: [
            [
              10,
              { y: -40, l: -14, p: -6, n: -12, tw: 0.2, Nu: 96, Nf: 10, N: "open", Su: 60, Sf: 40, w: 130, sa: 38, f: "shout", o: "up" }
            ],
            [16 - 2 * s, { y: -30, l: -17 }],
            [20 - 2 * s, { y: -300, l: 34, p: 14, n: 6, Nu: -50, Nf: 10, Su: -46, Sf: 30, w: 6, Lx: S.Lx + 30, sa: 10, o: "" }, "x"],
            [28 - 2 * s, { f: "calm" }]
          ],
          ev: [
            [19 - 2 * s, p => heikeKit.tide(p, 5 + s)],
            [
              22 - 2 * s,
              p => {
                if (s < 2) return;
                shoot(p, {
                  kind: "surge",
                  v: 2300,
                  life: 1.35,
                  x: p.x - p.f * 300,
                  dmg: 86,
                  hs: 34,
                  bs: 20,
                  h: 420,
                  launch: -1100,
                  cine: "shio"
                });
              }
            ]
          ]
        })
      ),
      super: B({
        name: "",
        rank: 5,
        super: 1,
        st: 11,
        ac: 8,
        rc: 42,
        dmg: 50,
        hs: 40,
        bs: 24,
        big: 1,
        inv: [0, 16],
        keys: [
          [6, { x: -40, y: -150, l: -10, p: -4, tw: -0.4, Su: -128, Sf: 118, w: 34, Nu: -96, Nf: 60, sa: -28 }],
          [
            11.4,
            {
              x: 420,
              Lx: 760,
              Rx: 60,
              y: -290,
              l: 34,
              p: 14,
              n: -8,
              tw: 0.95,
              Su: 2,
              Sf: -2,
              w: 40,
              Nu: 178,
              Nf: 20,
              Rr: -46,
              sa: 34,
              f: "shout"
            },
            "x"
          ],
          [14, { w: 6 }],
          [22, { x: 440 }]
        ]
      }),
      // Ikari: he jumps with the anchor in his arms, as Tomomori did
      jS: J({
        name: "Ikari",
        rank: 4,
        dive: 1,
        hit: ["L", "R"],
        kick: 1,
        anchor: 1,
        st: 10,
        ac: 34,
        rc: 12,
        dmg: 90,
        hs: 28,
        bs: 17,
        big: 1,
        kd: 1,
        reach: 420,
        ev: [
          DIVE[0],
          [
            9,
            p => {
              p.vy = 3400;
              p.vx = p.f * 900;
              SND.chain(1);
            }
          ]
        ],
        keys: [
          [7, { ...F.BALL, l: 20, n: 14, Su: -40, Sf: 90, w: 60, Nu: -50, Nf: 80, N: "fist" }],
          [11, { Lh: -76, Ln: 8, Lr: 4, Rh: -86, Rn: 8, Rr: 4, l: 6, p: 0, n: 16, sa: -30, f: "shout" }, "x"],
          [44, {}]
        ]
      })
    };
  }
};
