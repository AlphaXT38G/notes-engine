// ── What is behind the two of them: the sky and its moon, the paper of the final blow, the backdrops of the staged moves ──
const solid = c => {
  const k = mk(4, 4),
    g = k.getContext("2d");
  g.fillStyle = c;
  g.fillRect(0, 0, 4, 4);
  return tex(k);
};
const paper = () => {
  const c = mk(1024, 640),
    g = c.getContext("2d");
  g.fillStyle = "#eee4d2";
  g.fillRect(0, 0, 1024, 640);
  const r = R(5);
  for (let i = 0; i < 5200; i++) {
    g.fillStyle = r() < 0.5 ? "rgba(120,90,60,.05)" : "rgba(255,255,255,.10)";
    g.fillRect(r() * 1024, r() * 640, 1 + r() * 26, 1);
  }
  const v = g.createRadialGradient(512, 300, 200, 512, 320, 640);
  v.addColorStop(0, "rgba(90,50,30,0)");
  v.addColorStop(1, "rgba(90,50,30,.36)");
  g.fillStyle = v;
  g.fillRect(0, 0, 1024, 640);
  return tex(c);
};
const sun = () => {
  const c = mk(512, 512),
    g = c.getContext("2d"),
    r = R(9);
  g.fillStyle = "#c8132b";
  g.beginPath();
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * TAU,
      q = 232 + 4 * Math.sin(a * 5) + r() * 7;
    g.lineTo(256 + Math.cos(a) * q, 256 + Math.sin(a) * q);
  }
  g.fill();
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 70; i++) {
    g.globalAlpha = 0.1 + r() * 0.16;
    g.fillRect(0, r() * 512, 512, 1 + r() * 3);
  }
  return tex(c);
};
// the sky and its moon, drawn once for a size of the window: flat tones, as the moon of the sakura screen (js/skscene.js)
const SEAS = new Path2D(
    "M-60-38C-44-62-12-60-6-42-2-28 14-34 18-20 22-4 2 2-8-6-20-14-26 4-42 2-60 0-70-22-60-38zM26 8C38-2 58 4 60 20 62 38 44 40 36 50 26 60 8 56 6 42 4 28 16 18 26 8zM-46 26C-38 18-24 22-24 34-24 46-40 50-48 42-54 36-52 30-46 26zM30-50C40-56 52-46 48-38 44-30 28-34 26-42 26-46 28-48 30-50z"
  ),
  LIMB = new Path2D("M74-20C78 40 30 86-34 72 20 70 62 36 52-54 66-48 72-34 74-20z");
const backdrop = (W, H) => {
  const tall = H > W * 1.1,
    mr = Math.min(H * 0.37, W * 0.42),
    mx = W / 2,
    my = tall ? H * 0.33 : H * 0.4,
    c = mk(W, H),
    g = c.getContext("2d"),
    q = g.createLinearGradient(0, 0, 0, H),
    r = R(31);
  q.addColorStop(0, "#0e0f38");
  q.addColorStop(0.42, "#26245f");
  q.addColorStop(0.78, "#6a4a8c");
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#e6e4ff";
  for (let i = 0; i < 240; i++) {
    const x = r() * W,
      y = Math.pow(r(), 1.2) * H * 0.7,
      k = r(),
      z = ((k > 0.9 ? 1.7 : 0.9) * H) / 810;
    g.globalAlpha = k > 0.9 ? 1 : 0.7;
    g.beginPath();
    g.arc(x, y, z, 0, TAU);
    g.fill();
  }
  g.globalAlpha = 1;
  g.translate(mx, my);
  g.scale(mr / 74, mr / 74);
  const h = g.createRadialGradient(0, 0, 60, 0, 0, 210);
  h.addColorStop(0, "rgba(255,196,220,.42)");
  h.addColorStop(0.5, "rgba(229,154,208,.13)");
  h.addColorStop(1, "rgba(192,128,216,0)");
  g.fillStyle = h;
  g.fillRect(-210, -210, 420, 420);
  const disc = (k, cc) => {
    g.fillStyle = cc;
    g.beginPath();
    g.arc(0, 0, k, 0, TAU);
    g.fill();
  };
  disc(94, "rgba(255,215,230,.10)");
  disc(83, "rgba(255,215,230,.14)");
  disc(74, "#ffeef0");
  g.save();
  g.beginPath();
  g.arc(0, 0, 74, 0, TAU);
  g.clip();
  g.fillStyle = "#f9cfdc";
  g.fill(SEAS);
  g.globalAlpha = 0.55;
  g.fillStyle = "#e9a3c4";
  g.fill(LIMB);
  g.restore();
  far = { t: tex(c), moon: [mx, my, mr] };
};
let coldA = 0,
  bgA = 0,
  bgNow = null;
const backs = {};
const back_ = (k, rgb) =>
  backs[k + rgb] ||
  (backs[k + rgb] = (() => {
    const r = R(k.length * 7 + rgb.length);
    // streaks: long thin leaves of light on the dark, across the whole picture
    if (k === "speed") {
      const c = mk(1024, 512),
        g = c.getContext("2d");
      for (let i = 0; i < 190; i++) {
        const y = r() * 512,
          w = 0.6 + Math.pow(r(), 4) * 15,
          l = 160 + r() * 620,
          x = r() * 1024,
          q = r();
        for (const dx of [-1024, 0]) {
          g.fillStyle = q < 0.16 ? "rgba(255,255,255,.85)" : `rgba(${rgb},${0.16 + q * 0.5})`;
          g.beginPath();
          g.moveTo(x + dx, y);
          g.quadraticCurveTo(x + dx + l * 0.3, y - w, x + dx + l, y);
          g.quadraticCurveTo(x + dx + l * 0.3, y + w, x + dx, y);
          g.fill();
        }
      }
      return tex(c);
    }
    // the same from the middle outwards
    if (k === "burst") {
      const c = mk(1024, 1024),
        g = c.getContext("2d");
      g.translate(512, 512);
      for (let i = 0; i < 230; i++) {
        const a = r() * TAU,
          q = r(),
          s = 190 + q * 180,
          w = 0.004 + Math.pow(r(), 3) * 0.03;
        g.fillStyle = q < 0.2 ? "rgba(255,255,255,.9)" : `rgba(${rgb},${0.2 + q * 0.5})`;
        g.beginPath();
        g.moveTo(Math.cos(a) * s, Math.sin(a) * s);
        g.lineTo(Math.cos(a - w) * 760, Math.sin(a - w) * 760);
        g.lineTo(Math.cos(a + w) * 760, Math.sin(a + w) * 760);
        g.fill();
      }
      return tex(c);
    }
    // the moon filling the sky, its flat seas (the sky's own moon, much bigger)
    if (k === "moon") {
      const c = mk(1024, 1024),
        g = c.getContext("2d");
      g.translate(512, 512);
      g.scale(512 / 92, 512 / 92);
      const disc = (q, cc) => {
        g.fillStyle = cc;
        g.beginPath();
        g.arc(0, 0, q, 0, TAU);
        g.fill();
      };
      disc(92, "rgba(255,215,230,.12)");
      disc(83, "rgba(255,215,230,.20)");
      disc(74, "#ffeef0");
      g.save();
      g.beginPath();
      g.arc(0, 0, 74, 0, TAU);
      g.clip();
      g.fillStyle = "#f9cfdc";
      g.fill(SEAS);
      g.globalAlpha = 0.55;
      g.fillStyle = "#e9a3c4";
      g.fill(LIMB);
      g.restore();
      return tex(c);
    }
    const c = mk(4, 4);
    return tex(c);
  })());
// the glass of a pocket game: its pale green, the scenery printed on it in thin colours, a line for the ground
let lcdT = null;
const lcdBack = (W, H, gy, al) => {
  const w = 1280,
    h = 720;
  if (!lcdT) {
    const c = mk(w, h),
      g = c.getContext("2d"),
      q = g.createLinearGradient(0, 0, w, h),
      r = R(12);
    q.addColorStop(0, "#d3dcb8");
    q.addColorStop(0.5, "#c6d0aa");
    q.addColorStop(1, "#b7c39c");
    g.fillStyle = q;
    g.fillRect(0, 0, w, h);
    g.lineJoin = "round";
    const line = (cc, lw, f) => {
      g.strokeStyle = cc;
      g.lineWidth = lw;
      g.beginPath();
      f();
      g.stroke();
    };
    // hills, a tower and its clock, houses, a moon: printed, never lit
    line("rgba(46,92,150,.5)", 3, () => {
      g.moveTo(0, 520);
      g.quadraticCurveTo(150, 380, 320, 500);
      g.quadraticCurveTo(470, 360, 660, 505);
      g.quadraticCurveTo(860, 390, 1010, 500);
      g.quadraticCurveTo(1150, 420, 1280, 500);
    });
    line("rgba(178,62,50,.55)", 3, () => {
      for (const [x, y, s] of [
        [90, 560, 1],
        [250, 560, 0.8],
        [960, 560, 1.1],
        [1130, 560, 0.85]
      ]) {
        g.moveTo(x - 46 * s, y);
        g.lineTo(x - 46 * s, y - 60 * s);
        g.lineTo(x, y - 104 * s);
        g.lineTo(x + 46 * s, y - 60 * s);
        g.lineTo(x + 46 * s, y);
        g.moveTo(x - 14 * s, y);
        g.lineTo(x - 14 * s, y - 34 * s);
        g.lineTo(x + 14 * s, y - 34 * s);
        g.lineTo(x + 14 * s, y);
      }
    });
    line("rgba(46,92,150,.55)", 3, () => {
      g.moveTo(596, 560);
      g.lineTo(596, 250);
      g.lineTo(640, 170);
      g.lineTo(684, 250);
      g.lineTo(684, 560);
      g.moveTo(596, 330);
      g.lineTo(684, 330);
      g.moveTo(668, 290);
      g.arc(640, 290, 28, 0, TAU);
      g.moveTo(640, 290);
      g.lineTo(640, 270);
      g.moveTo(640, 290);
      g.lineTo(652, 296);
    });
    line("rgba(190,140,40,.55)", 3, () => {
      g.arc(1090, 130, 52, 0, TAU);
    });
    // the frame of the screen
    g.strokeStyle = "rgba(23,26,31,.75)";
    g.lineWidth = 5;
    g.strokeRect(26, 26, w - 52, h - 52);
    g.strokeStyle = "rgba(23,26,31,.3)";
    g.lineWidth = 2;
    g.strokeRect(38, 38, w - 76, h - 76);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.05)" : "rgba(40,50,20,.045)";
      g.fillRect(r() * w, r() * h, 2, 2);
    }
    lcdT = tex(c);
  }
  const s = Math.max(W / w, H / h);
  draw(lcdT, [s, 0, (W - w * s) / 2, 0, s, (H - h * s) / 2], w, h, 0, { al, far: 0.001 });
  draw(X.dark, [W / 4, 0, 0, 0, (H * 0.006) / 4, gy + 4], 4, 4, 0, { al: al * 0.8, far: 0.001 });
};
let duskA = 0; // a staged move may put out the lights of the place it goes to (scene_.dusk, from 0 to 1)
const backing = (W, H, gy, t, dt, par, view) => {
  const b = scene_ && scene_.bg;
  if (b && (!bgNow || bgNow.k !== b.k || bgNow.rgb !== b.rgb))
    bgNow = { ...b, s: 0, paper: scene_.p.c.brush, manga: scene_.p.c.manga, own: (scene_.p.c.stages || {})[b.k] };
  bgA += ((b ? b.a : 0) - bgA) * Math.min(1, dt * (b ? 16 : 7));
  if (bgA < 0.01 || !bgNow) return;
  bgNow.s += dt;
  const k = bgNow.k,
    rgb = bgNow.rgb || "255,170,214",
    s = bgNow.s,
    F = scene_ ? scene_.p.f : 1;
  // (a backdrop of his own: `stages` in the fighter's file)
  if (bgNow.own) {
    bgNow.own(W, H, gy, t, bgA, par, view);
    return;
  }
  if (PLACES[k]) {
    if (k !== place) drawPlace(k, W, H, gy, par, bgA);
    if (scene_ && scene_.lamps) scene_.lamps(W, H, gy, par, bgA); // (its lamps one by one: arnaud.js)
    duskA += (((scene_ && scene_.dusk) || 0) - duskA) * Math.min(1, dt * 7);
    if (duskA > 0.01) draw(X.dark, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: bgA * duskA, far: 0.001 });
    return;
  }
  if (k === "lcd") {
    (CH.tick.px ? pixBack : lcdBack)(W, H, gy, bgA);
    return;
  }
  if (bgNow.manga) {
    mgPage(W, H, gy, t, dt, s, k, F, bgA, view);
    return;
  }
  if (bgNow.paper) {
    inkStage(W, H, gy, t, s, k, F, bgA, par);
    return;
  }
  draw(X.dark, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: bgA * (k === "moon" ? 0.8 : 0.93), far: 0.001 });
  if (k === "void") return;
  const T = back_(k, rgb);
  if (k === "speed") {
    const w = Math.max(W, H * 1.6),
      x = (-F * s * w * 3.1) % w;
    for (const i of [-1, 0, 1]) draw(T, [w / 1024, 0, x + i * w, 0, H / 512, 0], 1024, 512, 0, { al: bgA, far: 0.001 });
    return;
  }
  if (k === "burst") {
    const z = (Math.hypot(W, H) * 1.12) / 1024,
      a = Math.floor(t * 22) * 1.7,
      j = 1 + 0.06 * Math.sin(a * 3);
    draw(T, mul(mul(tr(W / 2, H / 2), ro(a)), mul(sc(z * j), tr(-512, -512))), 1024, 1024, 0, { al: bgA, far: 0.001 });
    return;
  }
  if (k === "moon") {
    const r = Math.min(H * 0.62, W * 0.75);
    draw(T, [(r * 2) / 1024, 0, W / 2 - r + par * 0.05, 0, (r * 2) / 1024, H * 0.44 - r - (s * 14 * H) / 810], 1024, 1024, 0, {
      al: bgA,
      far: 0.001
    });
  }
};
