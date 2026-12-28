// ── The picture: the camera, the size of the drawing, every plane from the sky to the petals ──
let far = null,
  still_ = false,
  Qk = 1,
  slowMs = 0,
  slowN = 0,
  frN = 0,
  frT = 0;
const base = () => Math.min(devicePixelRatio || 1, 1.5);
const fit = () => {
  if (!opened) return;
  const d = base() * Qk,
    was = cv.height;
  cv.width = innerWidth * d;
  cv.height = innerHeight * d;
  // the camera counts in points: with more or fewer of them it goes on showing the same thing (or the picture jumps for an instant)
  if (was) cam.v *= cv.height / was;
  const e = Math.min(d, innerWidth < 760 ? 1.1 : 1.2);
  ov.width = innerWidth * e;
  ov.height = innerHeight * e;
  still_ = false;
  if (far) gl.deleteTexture(far.t);
  far = null;
};
addEventListener("resize", () => fit());
// slower than the screen for a while: fewer points, never a slower fight. Before the picture is drawn: a new size empties it
const keepUp = raw => {
  if (phase === "pick") return;
  frN++;
  frT += Math.min(raw, 0.2);
  if (frN >= 50) {
    const ms = (frT / frN) * 1000;
    // three steps down, then judged once: if they changed nothing (a screen at 30 Hz), sharp again for good
    if (ms > 21 && slowMs < 1e9) {
      if (Qk <= 0.56) {
        if (ms > slowMs * 0.93) {
          Qk = 1;
          fit();
        }
        slowMs = 1e9;
      } else if (++slowN >= 2) {
        if (!slowMs) slowMs = ms;
        Qk *= 0.82;
        slowN = 0;
        fit();
      }
    } else slowN = 0;
    frN = frT = 0;
  }
};
// a computer that was busy a while is given its sharpness back at the next fight: three times at most
let again_ = 3;
const sharpAgain = () => {
  if (Qk >= 1 || again_-- <= 0) return;
  Qk = 1;
  slowMs = slowN = frN = frT = 0;
  fit();
};
const picture = (t, dt, d) => {
  const W = cv.width,
    H = cv.height,
    q = H / 810,
    tall = H > W * 1.1,
    L_ = scene_ && scene_.look;
  const gap = Math.abs(him.x - me.x),
    hi = Math.max(0, -Math.min(me.y, him.y) - 120),
    pick = phase === "pick";
  let v = Math.min(H / (2250 + hi * 1.12), W / (gap + (tall ? 1250 : 1650) + hi * 0.3));
  v = Math.max(v, W / 7600);
  let tx = (me.x + him.x) / 2,
    z = 1 + cam.punch * 0.075;
  if (cine) {
    z = 1.55;
    tx = cine.p.x + cine.p.f * 160;
  } else if (scene_ && scene_.name !== "finish") z *= hi > 700 ? 1 : 1.1;
  else if (me.flurry > 0 || him.flurry > 0) z *= 1.16;
  if (pick) {
    // he stands on his side of the screen, the menu on the other; on an upright phone, above it
    const p = turn ? him : me;
    v = Math.min(H / (tall ? 3250 : 1950), W / (tall ? 1620 : 2700));
    tx = p.x + (tall ? 0 : p.f * 0.31 * (W / v));
  } else if (phase === "over" && !tall) {
    // at the end, the winner beside the result (menus.js: the sheet hangs on the other side)
    const w = me.wins > him.wins ? me : him;
    tx -= (Math.sign(w.x - other(w).x) * 0.17 * W) / v;
  }
  // a super opens on his face
  const face_ =
      cine && cine.p.b
        ? {
            who: cine.p,
            y: F0 - at2(cine.p, cine.p.b, ap(cine.p.b.HEAD, ...cine.p.body.look.R.joints.neck))[1] + 90,
            vh: cine.t < 0.55 ? 860 : 1500,
            k: cine.t < 0.55 ? 60 : 11,
            roll: cine.t < 0.55 ? -0.05 * cine.p.f : 0
          }
        : null,
    L = face_ || L_;
  let ly = 0;
  if (L) {
    v = Math.min(H / L.vh, W / (L.vh * (tall ? 0.8 : 0.95)));
    // on an upright phone, a scene that looks at both of them keeps both in the picture
    if (tall && L.who === "mid") v = Math.min(v, W / (Math.min(gap, 2600) + 900));
    z = 1 + cam.punch * 0.05;
    tx = typeof L.who === "number" ? L.who : L.who === "mid" ? (me.x + him.x) / 2 : L.who.x + (face_ ? L.who.f * 60 : 0);
    ly = typeof L.y === "function" ? L.y() : L.y;
  }
  const k = Math.min(1, dt * (mgHit && W > H ? 3.5 : L ? L.k : phase === "fight" && !scene_ && hi < 200 ? 7 : 13));
  cam.v += (v * z - cam.v) * k;
  cam.x += (tx - cam.x) * k;
  cam.ly = (cam.ly || 0) + ((L ? ly : 760) - (cam.ly || 0)) * k;
  cam.lk = (cam.lk || 0) + ((L ? 1 : 0) - (cam.lk || 0)) * Math.min(1, dt * (L ? L.k : 9));
  cam.ro = (cam.ro || 0) + ((L ? L.roll || 0 : 0) - (cam.ro || 0)) * Math.min(1, k * 1.4);
  const V = cam.v,
    lim = Math.max(0, ARENA + 520 - W / 2 / V);
  if (!L) cam.x = cl(cam.x, -lim, lim);
  const gy0 = H * (pick ? (tall ? 0.45 : 0.93) : tall ? (phase === "over" ? 0.4 : 0.68) : 0.87) + hi * V * 0.07,
    gy = lerp(gy0, H / 2 + cam.ly * V, cam.lk),
    sx = Math.sin(t * 71) * shk * q * 0.8,
    sy = Math.cos(t * 83) * shk * q * 0.8,
    flat = [V, 0, W / 2 - cam.x * V + sx, 0, V, gy - F0 * V + sy],
    view = Math.abs(cam.ro) > 0.002 ? mul(mul(mul(tr(W / 2, H / 2), ro(cam.ro)), tr(-W / 2, -H / 2)), flat) : flat,
    par = -cam.x * V;
  cam.gy = gy / H;
  CLIP = [2 / W, 0, -1, 0, -2 / H, 1];
  gl.useProgram(pr);
  gl.uniform1f(U.t, t % 3000);
  gl.uniform1f(U.wind, wind);
  gl.uniform1f(U.gust, 0);
  gl.uniform1f(U.N, 0);
  if (!far && place === "sakura") backdrop(W, H);
  post.pale = scene_ && scene_.bg && scene_.p.c.brush ? 0.1 : scene_ && scene_.bg && scene_.bg.k === "moon" ? 0.3 : 1;
  post.base = (scene_ && scene_.name !== "throw") || cine ? 0.6 : me.flurry > 0 || him.flurry > 0 ? 0.35 : 0;
  post.to = me.flurry > 0 || him.flurry > 0 ? 0.62 : 1;
  post.vig += ((scene_ || cine || me.flurry > 0 || him.flurry > 0 ? 0.55 : 0) - post.vig) * Math.min(1, dt * 6);
  mgFrame(dt);
  // a page neither shines nor darkens at its edges
  if (mgWorld()) post.base = post.vig = post.glow = 0;
  const through = postStart(W, H);
  PXV.view = view;
  PXV.all = CH.tick.px && bgNow && bgNow.k === "lcd" && bgA > 0.4 ? CH.tick.px : 0;
  PXV.fb = through ? FX_.buf.A.f : null;
  gl.viewport(0, 0, W, H);
  // the night, plane after plane (scene/): the clouds, the mountains, the pagoda on its rock before the moon, the great tree
  // (under a printed page nothing of it is seen)
  const seen = inkT < 0.99 && !mgCovers();
  if (seen && place !== "sakura") drawPlace(place, W, H, gy, par, 1);
  else if (seen) {
    const bs = Math.max(W * 1.12, H * 1.42) / 1536,
      bx = (k, x) => W / 2 - x * bs + par * k,
      by = y => gy - y * bs;
    draw(far.t, [1.06, 0, -W * 0.03 + par * 0.03, 0, 1.03, -H * 0.015], W, H);
    draw(X.clouds, [bs, 0, bx(0.05, 768), 0, bs, by(880)], 1536, 700);
    draw(X.far, [bs, 0, bx(0.09, 768), 0, bs, by(880 - 330)], 1536, 694);
    draw(X.peak, [bs, 0, bx(0.16, 708), 0, bs, by(880 - 239)], 1536, 785);
    // the evening mist rises between the land and the two of them: they stand out
    draw(X.haze, [W / 4, 0, 0, 0, (gy * 1.02) / 256, 0], 4, 256);
    const ts = Math.max(W, H * 1.25) / 1536;
    draw(X.tree, [ts, 0, W - 1240 * ts + par * 0.3, 0, ts, -150 * ts], 1536, 800, 1, { m: X.wind });
  }
  if (dim > 0.01 && inkT < 0.99) draw(X.dark, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: dim, far: 0.001 });
  // slowed time is cold; a scene has its own backdrop
  coldA += ((me.flurry > 0 || him.flurry > 0 || (scene_ && scene_.name === "flurry") ? 0.62 : 0) - coldA) * Math.min(1, dt * 9);
  if (coldA > 0.01) draw(X.cold, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: coldA, far: 0.001 });
  backing(W, H, gy, t, dt, par, view);
  if (inkT > 0.01) {
    draw(X.paper, [W / 1024, 0, 0, 0, H / 640, 0], 1024, 640, 0, { al: inkT, far: 0.001 });
    const r = Math.min(H * 0.36, W * 0.4);
    draw(X.sun, [r / 256, 0, W / 2 - r + par * 0.04, 0, r / 256, H * (tall ? 0.33 : 0.42) - r], 512, 512, 0, { al: inkT, far: 0.001 });
  }
  const gs = Math.max(1.1 * q, (H - gy) / 205),
    gw = 1536 * gs,
    k0 = Math.floor((-W / 2 - par) / gw) - 1;
  if (inkT < 0.99) {
    // a staged move that goes to another place takes its ground too
    const to = bgNow && PLACES[bgNow.k] && placeT[bgNow.k] && bgNow.k !== place ? bgNow.k : null,
      here = bgNow && PLACES[bgNow.k] ? (to ? bgA : 0) : bgA * (bgNow && bgNow.k === "lcd" ? 1 : 0.86),
      al = 1 - Math.max(inkT, dim * 0.55, here, mgA);
    for (let i = k0; i < k0 + Math.ceil(W / gw) + 3; i++) {
      const m = [gs, 0, W / 2 + par + i * gw + sx, 0, gs, gy - 90 * gs + sy];
      if (al > 0.004) drawGround(place, m, al);
      if (to) drawGround(to, m, bgA * (1 - Math.max(inkT, dim * 0.55)));
    }
  }
  if (inkT > 0.01) draw(X.dark, [W / 4, 0, 0, 0, H / 4, gy + 6 * q + sy], 4, 4, 0, { al: inkT, far: 0.001 });
  // shadows, then the two of them
  const wh = imp > 0 ? (imp > 3 ? 1 : 2) : 0,
    fdt = dt * (hs > 0 ? 0.14 : cine ? 0.55 : slowF > 0 ? Math.max(0.3, slowK) : 1);
  if (wh) draw(wh === 1 ? X.white : X.dark, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { far: 0.001 });
  else drawFx(view, true);
  // what stands on the ground under their feet (marks.js)
  if (!wh) for (const q of STAND) if (q.under) q.under(view, 1 - q.t / q.life);
  if (inkT < 0.5 && !wh && mgA < 0.5)
    for (const p of [me, him])
      if (p.on) {
        const h = cl(1 + p.y / 1900),
          w = 620 * p.c.size * (0.6 + 0.4 * h);
        draw(X.shade, mul(view, [w / 128, 0, p.x - w / 2, 0, 0.5, F0 - 34]), 128, 128, 0, { al: 0.62 * h, far: 0.001 });
      }
  if (!wh) {
    drawStrokes(view, true);
    mgBehind(view);
  }
  nT = 0;
  for (const p of [me, him]) p.flash = Math.max(0, (p.flash || 0) - dt * (cine ? 3 : 13));
  const front = me.st === "move" || (scene_ && scene_.p === me) ? me : him,
    back_ = front === me ? him : me,
    // the one who strikes is drawn over the other; not the giant: up against his belly nobody would be seen
    order = front.c.under && !scene_ ? [front, back_] : [back_, front];
  for (const p of order) {
    const S1_ = p.c.size,
      Mf = [-p.f * S1_, 0, p.x + p.f * 555 * S1_, 0, S1_, F0 * (1 - S1_) + p.y + (p.dip || 0)],
      o = p.body;
    setBones(o, p.b, p.c);
    simBody(
      o,
      p.b,
      t,
      Math.max(1e-4, d),
      wind,
      (-(p.x - (p.px === undefined ? p.x : p.px)) * p.f) / S1_,
      (p.y - (p.py || 0)) / S1_,
      1480 - p.y / S1_
    );
    p.px = p.x;
    p.py = p.y;
    skinBody(o);
    if (o.cutAt) cutHead(p, o);
    inkFollow(p, o, d);
    if (p.rope)
      stepRope(
        p.rope,
        p.c.whip ? null : at2(p, p.b, ap(p.b.blade, ...o.look.R.joints.butt)),
        p.c.whip ? at2(p, p.b, ap(p.b.blade, ...p.c.weapon.tip)) : at2(p, p.b, p.b.hands.N),
        p.lock && (scene_ || p.k.tie) ? p.lock : at2(p, p.b, p.b.weight),
        d,
        F0,
        p.c.whip
      );
    const last = p.ghosts[p.ghosts.length - 1];
    if (p.gT > 0 && d && (!last || clk - last.t > 0.022)) {
      const L = o.look,
        pts = L.pool.pop() || new Float32Array(o.out.length);
      pts.set(o.out);
      p.ghosts.push({ look: L, order: o.order, flip: [...o.flip], vb: o.vb, pts, M: Mf, t: clk });
    }
    while (p.ghosts.length && clk - p.ghosts[0].t > 0.2) {
      const g = p.ghosts.shift();
      g.look.pool.push(g.pts);
    }
    const rgb = p.c.glow.split(",").map(n => n / 255),
      sm = p.c.smear;
    for (const g of p.ghosts)
      if (p.c.manga) mgGhost(p, g, view);
      else
        drawBody(
          g,
          mul(view, g.M),
          (sm ? (scene_ ? 0.16 : 0.42) : 0.34) * (1 - (clk - g.t) / 0.2),
          inkT > 0.5 ? [0.78, 0.07, 0.17, 1] : sm ? [...sm, 0.92] : [...rgb, 0.7]
        );
    // struck, he shakes while everything is stopped
    if (p.on) {
      const f = p.flash || 0,
        jolt =
          hs > 0 && !cine && (p.st === "hit" || p.st === "juggle" || p.st === "block")
            ? Math.sin(t * 150) * (p.st === "block" ? 7 : 15) * Math.min(1, hs / 6)
            : 0,
        V_ = jolt ? mul(view, tr(jolt, 0)) : view,
        tint = wh
          ? wh === 1
            ? p === front
              ? [0.02, 0.01, 0.05, 1]
              : [...impRGB, 1]
            : p === front
              ? [...rgb, 1]
              : [1, 1, 1, 1]
          : inkT > 0.05
            ? [0.045, 0.03, 0.06, inkT]
            : !PXV.all && bgNow && bgNow.k === "lcd" && bgA > 0.05 && p.c.id !== "tick"
              ? [0.09, 0.1, 0.122, 0.93 * bgA]
              : f > 0.02
                ? [1, 0.94, 0.96, f * 0.75]
                : p.inv > 0 && p.st === "rise"
                  ? [1, 1, 1, 0.18 + 0.12 * Math.sin(t * 40)]
                  : cine
                    ? cine.p === p
                      ? [...rgb, 0.08]
                      : [0.05, 0.03, 0.1, 0.86]
                    : scene_ && scene_.dark
                      ? [0.04, 0.03, 0.11, 0.6 * scene_.dark] // (the light is on somebody else: varvara.js)
                      : [0, 0, 0, 0];
      // charged: his own shape, larger, burning behind him
      if (p.aura > 0) {
        p.aura -= fdt;
        if (!wh && p.c.manga) fxAura(p, fdt, p.c.glow, Math.min(1, p.aura * 2));
        else if (!wh) {
          fxAura(p, fdt, p.flurry > 0 ? "150,205,255" : p.c.glow, Math.min(1, p.aura * 2));
          gl.blendFunc(gl.ONE, gl.ONE);
          lit = true;
          const u = Math.min(1, p.aura * 2.5);
          for (let i = 0; i < 3; i++) {
            const z = 1.02 + 0.026 * i + 0.012 * Math.sin(t * 31 + i * 2);
            drawBody(o, mul(V_, mul(Mf, mul(mul(tr(555, 1000 + i * 14), sc(z, z * 1.015)), tr(-555, -1000)))), (0.3 * u) / (1 + i * 0.6), [
              ...(p.flurry > 0 ? [0.58, 0.8, 1] : rgb),
              1
            ]);
          }
          lit = false;
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        }
      }
      if (p.c.manga && !wh) mgTrail(p, V_);
      if (mgPrinted(p) && !wh) {
        if (p.arms > 0) mgArms(p, V_, 6);
        mgStanding(o, mul(V_, Mf), Math.max(3, H / 170), !p.c.manga);
      } else {
        // (sunk: gone down in his own water, fuchi.js: nothing of him is seen under that height of the room; dip: how deep)
        if (p.sunk) {
          gl.enable(gl.SCISSOR_TEST);
          gl.scissor(0, Math.max(0, Math.round(H - view[4] * p.sunk - view[5])), W, H);
        }
        drawBody(o, mul(V_, Mf), 1, tint);
        if (p.sunk) gl.disable(gl.SCISSOR_TEST);
      }
      if (p.rope) drawRope(p.rope, o, V_, 1, tint, S1_);
    }
  }
  if (scene_ && scene_.D.front) scene_.D.front(view, t, wh); // (her sisters who pass before them: varvara.js)
  if (!wh) {
    for (const p of order) drawBeam(view, p, fdt);
    drawStrokes(view, false);
    drawFx(view, false);
    mgBefore(view, W, H, PXV.fb);
  }
  mgStep(fdt, dt);
  stepFx(fdt);
  stepPost(dt);
  if (through) postEnd(W, H, view);
  over(t, dt, W, H, view, q, wh);
};
// the rings that close on him: press as they meet. Before the rush, how long the moment lasts, and what to press
const rhythm = (t, on) => {
  const F = me.flurry > 0 ? me : null;
  o2.textAlign = "center";
  const key = (x, y, s, a) => {
    o2.globalAlpha = a;
    o2.font = "700 74px system-ui,sans-serif";
    const w = Math.max(110, o2.measureText(s).width + 54);
    o2.fillStyle = "#101532";
    o2.strokeStyle = "#dff0ff";
    o2.lineWidth = 7;
    o2.beginPath();
    const r = 24;
    o2.moveTo(x - w / 2 + r, y - 58);
    o2.arcTo(x + w / 2, y - 58, x + w / 2, y + 58, r);
    o2.arcTo(x + w / 2, y + 58, x - w / 2, y + 58, r);
    o2.arcTo(x - w / 2, y + 58, x - w / 2, y - 58, r);
    o2.arcTo(x - w / 2, y - 58, x + w / 2, y - 58, r);
    o2.fill();
    o2.stroke();
    o2.fillStyle = "#fff";
    o2.fillText(s, x, y + 27);
    o2.globalAlpha = 1;
  };
  if (F && !scene_) {
    const o = other(F),
      x = o.x,
      y = F0 + o.y - 820 * scaleOf(o),
      k = cl(F.flurry / 1.9);
    o2.lineWidth = 12;
    o2.strokeStyle = "rgba(200,232,255,.25)";
    o2.beginPath();
    o2.arc(x, y, 300, 0, TAU);
    o2.stroke();
    o2.strokeStyle = "#dff0ff";
    o2.beginPath();
    o2.arc(x, y, 300, -Math.PI / 2, -Math.PI / 2 + TAU * k);
    o2.stroke();
    key(x, y + 470, kb("L"), 0.75 + 0.25 * Math.sin(t * 14));
    return;
  }
  if (!scene_ || !scene_.beats) return;
  const v = scene_.v,
    x = v.x,
    y = F0 + v.y - 820 * scaleOf(v),
    mineS = scene_.p === me;
  let shown_ = 0;
  for (const b of scene_.beats) {
    const d = b.t - scene_.t;
    if (d > 24 || d < -9 || b.got) continue;
    const near = Math.abs(d) <= 4,
      r = 170 + Math.max(0, d) * 21,
      a = cl((24 - d) / 6) * (d < 0 ? cl(1 + d / 9) : 1);
    o2.lineWidth = 9;
    o2.strokeStyle = `rgba(${mgWorld() ? mgBeat() : "255,255,255"},${0.5 * a})`;
    o2.beginPath();
    o2.arc(x, y, 170, 0, TAU);
    o2.stroke();
    o2.lineWidth = near ? 22 : 13;
    o2.strokeStyle = `rgba(${mgWorld() ? mgBeat(near) : near ? "255,224,120" : "170,222,255"},${a})`;
    o2.beginPath();
    o2.arc(x, y, r, 0, TAU);
    o2.stroke();
    if (mineS && d > -2 && !shown_) {
      shown_ = 1;
      key(x, y + 430, kb("L"), a); // (under the ring: above it, it would hide his face)
    }
  }
};
// over them: trails, waves, sparks, petals
const over = (t, dt, W, H, view, q, wh) => {
  const e = ov.width / W;
  o2.setTransform(1, 0, 0, 1, 0, 0);
  o2.clearRect(0, 0, ov.width, ov.height);
  const on = () => o2.setTransform(view[0] * e, view[3] * e, view[1] * e, view[4] * e, view[2] * e, view[5] * e);
  on();
  if (scene_ && scene_.D.back) scene_.D.back(o2, scene_.p, scene_.v, scene_.t);
  for (const p of [me, him]) {
    const T = p.trail,
      I = inkT > 0.5;
    if (p.c.brush) continue;
    const c = [
      [0.06, I ? "200,16,40" : p.c.glow, 0.22],
      [0.36, I ? "200,16,40" : p.c.glow, 0.34],
      [0.66, I ? "220,60,70" : p.c.core, 0.4],
      [0.88, "255,255,255", 0.85]
    ];
    for (const [k0, cc, z] of p.c.manga ? [] : c)
      for (let i = 1; i < T.length; i++) {
        const a = T[i - 1],
          b = T[i];
        if (!a || !b || !b.j) continue;
        const ag = (clk - b.t) / 0.15,
          al = cl((b.sp - 2400) / 5000) * Math.pow(1 - ag, 1.4);
        if (al < 0.02) continue;
        const k = lerp(k0, 1, ag * 0.8),
          r = 1 - k;
        o2.fillStyle = `rgba(${cc},${(al * z).toFixed(3)})`;
        o2.beginPath();
        o2.moveTo(a.a[0] * r + a.p[0] * k, a.a[1] * r + a.p[1] * k);
        o2.lineTo(a.p[0], a.p[1]);
        o2.lineTo(b.p[0], b.p[1]);
        o2.lineTo(b.a[0] * r + b.p[0] * k, b.a[1] * r + b.p[1] * k);
        o2.fill();
      }
    if ((p.mv && p.mv.counter && p.s > p.mv.counter[0] && p.s < p.mv.counter[1]) || (p.st === "parry" && p.stT < (p.held ? 22 : 11))) {
      o2.strokeStyle = `rgba(${p.c.glow},.75)`;
      o2.lineWidth = 9;
      o2.beginPath();
      o2.arc(
        p.x + p.f * 70,
        F0 - 780 * scaleOf(p),
        560 * scaleOf(p) + 16 * Math.sin(t * 22),
        p.f > 0 ? -0.95 : Math.PI - 0.95,
        p.f > 0 ? 0.95 : Math.PI + 0.95
      );
      o2.stroke();
    }
  }
  drawMarks(o2);
  if (!scene_) for (const p of [me, him]) kit_(p, "draw", o2, t);
  for (const s of shots)
    if (s.t < 9) {
      const c = s.own.c.glow,
        k = Math.min(1, s.t * 9);
      if (s.own.c.shot && s.own.c.shot(o2, s, t, k)) continue;
      if (s.kind === "wave") {
        o2.save();
        o2.translate(s.x, F0 - (s.hi ? 1240 : 740));
        o2.scale(s.f * (0.92 + 0.06 * Math.sin(t * 40)) * (s.hi ? 0.62 : 1), s.hi ? 0.58 : 1);
        for (const [w, cc, x] of [
          [250, `rgba(${c},.26)`, -70],
          [180, `rgba(${c},.55)`, -26],
          [88, "rgba(255,255,255,.96)", 0]
        ]) {
          o2.fillStyle = cc;
          o2.beginPath();
          o2.moveTo(x - 150, -430 * k);
          o2.quadraticCurveTo(x + w + 90, 0, x - 150, 430 * k);
          o2.quadraticCurveTo(x + 90 - w * 0.35, 0, x - 150, -430 * k);
          o2.fill();
        }
        o2.restore();
        if (Math.random() < dt * 40)
          spk(s.x - s.f * 90, F0 - (s.hi ? 1240 : 740) + rnd(-300, 300) * (s.hi ? 0.5 : 1), 1, 300, "petal", 60, 200);
      } else {
        for (let i = 0; i < 6; i++) {
          const x = s.x - s.f * i * 72,
            h = (330 - i * 42) * (0.75 + 0.25 * Math.sin(t * 37 + i * 2)) * k;
          o2.fillStyle = i % 2 ? `rgba(${c},.7)` : "rgba(255,214,150,.9)";
          o2.beginPath();
          o2.moveTo(x - 46, F0 + 8);
          o2.lineTo(x + s.f * 36, F0 - h);
          o2.lineTo(x + 40, F0 + 8);
          o2.fill();
        }
      }
    }
  for (const s of traps) {
    if (s.own.c.trap && s.own.c.trap(o2, s, t)) continue;
    const c = s.own.c.glow,
      g = s.t < 0.72,
      k = g ? s.t / 0.72 : 1 - (s.t - 0.72) / 0.38;
    o2.strokeStyle = `rgba(${c},${g ? 0.4 + 0.5 * k : k})`;
    o2.lineWidth = g ? 7 : 16;
    o2.beginPath();
    o2.ellipse(s.x, F0, g ? 330 - 60 * k : 340, g ? 52 : 60, 0, 0, TAU);
    o2.stroke();
    for (let i = 0; i < (g ? 9 : 26); i++) {
      const a = t * (g ? 5 : 13) + ((i * TAU) / (g ? 9 : 26)) * 3,
        h = g ? 60 + 40 * Math.sin(a * 2 + i) : (i / 26) * 1700,
        r = g ? 300 - 60 * k : 110 + h * 0.17;
      o2.globalAlpha = g ? 0.9 : cl(k * 1.5);
      const x = s.x + Math.cos(a) * r,
        y = F0 - h + Math.sin(a) * r * 0.16,
        z = g ? 26 : 40;
      o2.drawImage(PET[i % 4], x - z, y - z * 0.75, z * 2, z * 1.5);
    }
    o2.globalAlpha = 1;
  }
  for (const s of fx) {
    const k = 1 - s.a / s.l;
    if (s.c === "line") {
      const L_ = 1150 * s.k * (1 - Math.pow(1 - cl(s.a / 0.07), 3)),
        w = 30 * Math.min(2.2, s.k) * k * k;
      o2.save();
      o2.translate(s.x, s.y);
      o2.rotate(s.an);
      for (const [m, cc] of [
        [2.4, `rgba(${s.rgb},${0.42 * k})`],
        [1, s.rgb === "211,18,43" ? `rgba(211,18,43,${Math.min(1, k * 2)})` : `rgba(255,255,255,${k})`]
      ]) {
        o2.fillStyle = cc;
        o2.beginPath();
        o2.moveTo(-L_ / 2, 0);
        o2.quadraticCurveTo(0, -w * m, L_ / 2, 0);
        o2.quadraticCurveTo(0, w * m, -L_ / 2, 0);
        o2.fill();
      }
      o2.restore();
      continue;
    }
    if (s.c === "star") {
      const u = 1 - k,
        z = s.r * (0.55 + 0.75 * Math.pow(u, 0.5)),
        n = s.P.length;
      o2.save();
      o2.translate(s.x, s.y);
      o2.rotate(s.an);
      for (const [m, cc] of [
        [1.22, `rgba(${s.rgb},${0.75 * Math.min(1, k * 2)})`],
        [0.8 * Math.min(1, k * 1.8), "#fff"]
      ]) {
        o2.fillStyle = cc;
        o2.beginPath();
        for (let i = 0; i < n; i += 2) o2.lineTo(s.P[i] * z * m, s.P[i + 1] * z * m);
        o2.fill();
      }
      o2.restore();
      continue;
    }
    if (s.c === "ring") {
      const r = s.r * (1 - Math.pow(k, 3));
      o2.strokeStyle = `rgba(${s.rgb},${k * 0.9})`;
      o2.lineWidth = 2 + 34 * k * k;
      o2.beginPath();
      o2.ellipse(s.x, s.y, r, r * s.flat, 0, 0, TAU);
      o2.stroke();
      continue;
    }
    if (s.c === "crack") {
      o2.strokeStyle = `rgba(${s.rgb},${k})`;
      o2.lineWidth = 16 * k;
      const L_ = s.k * (1 - Math.pow(1 - cl(s.a / 0.12), 3));
      o2.beginPath();
      o2.moveTo(s.x, s.y);
      o2.lineTo(s.x + Math.cos(s.an) * L_ * 0.5 + 30, s.y + Math.sin(s.an) * L_ * 0.12);
      o2.lineTo(s.x + Math.cos(s.an) * L_, s.y + Math.sin(s.an) * L_ * 0.2);
      o2.stroke();
      continue;
    }
    if (s.c === "lcd") {
      const z = s.z * (k > 0.8 ? 1.25 - (1 - k) * 1.2 : 1);
      lcdPic(o2, s.sp, s.x, s.y, z, s.ro || 0, k > 0.25 ? 1 : (s.a * 24) & 1);
      continue;
    }
    if (s.c === "moon") {
      const r = 760 * (1 - Math.pow(k, 4) * 0.4);
      o2.save();
      o2.translate(s.x - s.f * 160, s.y + 190);
      o2.scale(s.f, 1);
      for (const [i, cc] of [
        [1, `rgba(${s.rgb},${0.4 * k})`],
        [0.55, `rgba(255,255,255,${0.9 * k})`]
      ]) {
        o2.fillStyle = cc;
        o2.beginPath();
        o2.arc(0, 0, r, -1.65, 1.15);
        o2.arc(-170 * i, 30 * i, r - 60 * i * k, 1.05, -1.6, true);
        o2.fill();
      }
      o2.restore();
      continue;
    }
    const h = hs > 0 || cine ? dt * 0.12 : dt;
    s.vy += s.g * h;
    s.vx *= Math.exp(-h * 2.4);
    s.vy *= Math.exp(-h * 1.4);
    s.x += s.vx * h;
    s.y += s.vy * h;
    if (s.y > F0) {
      s.y = F0;
      s.vy *= -0.3;
    }
    if (s.c === "drop") {
      const v = Math.hypot(s.vx, s.vy) || 1,
        l = Math.min(170, v * 0.05),
        w = s.w * Math.min(1, k * 1.7),
        ux = s.vx / v,
        uy = s.vy / v;
      o2.fillStyle = `rgba(${s.rgb},${Math.min(1, k * 2.4)})`;
      o2.beginPath();
      o2.moveTo(s.x - ux * l, s.y - uy * l);
      o2.quadraticCurveTo(s.x - uy * w * 1.3, s.y + ux * w * 1.3, s.x + ux * w, s.y + uy * w);
      o2.quadraticCurveTo(s.x + uy * w * 1.3, s.y - ux * w * 1.3, s.x - ux * l, s.y - uy * l);
      o2.fill();
      continue;
    }
  }
  if (scene_ && scene_.D.over) {
    on();
    scene_.D.over(o2, scene_.p, scene_.v, scene_.t);
  }
  if (wh === 1) {
    o2.setTransform(1, 0, 0, 1, 0, 0);
    o2.globalCompositeOperation = "source-atop";
    o2.fillStyle = "#0a0616";
    o2.fillRect(0, 0, ov.width, ov.height);
    o2.globalCompositeOperation = "source-over";
  }
  rhythm(t, on);
  const w2 = ov.width,
    h2 = ov.height;
  drawAir(o2, t, dt, W, H, w2, h2);
  o2.setTransform(1, 0, 0, 1, 0, 0);
  if (wash_ > 0.012) {
    o2.fillStyle = `rgba(${washRGB},${wash_})`;
    o2.fillRect(0, 0, w2, h2);
  }
  if (cine && !cine.p.c.manga) {
    const k = Math.min(1, cine.t * 9) * Math.min(1, (0.8 - cine.t) * 8),
      c = cine.p.c.glow;
    o2.save();
    o2.globalCompositeOperation = "lighter";
    for (let i = 0; i < 26; i++) {
      const y = ((i * 0.137 + cine.t * (1.2 + (i % 5) * 0.3)) % 1) * h2;
      o2.fillStyle = `rgba(${c},${0.05 + ((0.1 * (i % 3)) / 2) * k})`;
      o2.fillRect(0, y, w2, h2 * (0.002 + 0.006 * (i % 4)));
    }
    o2.restore();
  }
};
