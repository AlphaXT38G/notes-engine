// ── The fight's course: rounds, time, results; the fighters' pictures; what the page calls (GAMES.profil) ──
let ai = brain(),
  ai2 = brain();
const reset4 = () => {
  begun++; // a fight still waiting for its pictures is not wanted any more
  shots = [];
  traps = [];
  STAND = [];
  fx = [];
  STK = [];
  lead_ = null;
  mgReset();
  scene_ = cine = null;
  PP = [];
  post.waves = [];
  post.ab = post.rb = post.glow = 0;
  imp = 0;
  hs = slowF = shk = ink = inkT = dim = dimT = wash_ = redMoon = 0;
  coldA = bgA = 0;
  cam.lk = 0;
  cam.ro = 0;
  press.length = 0;
  hist.length = 0;
};
let begun = 0; // the last fight asked for: one that loads its pictures for longer gives way to it
const begin4 = async to => {
  const n = ++begun,
    at = to || nextPlace();
  if (at !== place) {
    const ok = await bringPlace(at);
    if (n !== begun) return;
    if (ok) place = at;
  }
  start4();
};
const start4 = () => {
  reset4();
  tipsF = 0;
  round = 1;
  for (const id of [mine, foe]) use(id, true);
  me = makeFighter(mine, -900, 1);
  him = makeFighter(foe, 900, -1);
  pickE.hidden = true;
  pickE.innerHTML = ""; // (made again next time: one of its buttons may still say that it loads)
  hud.hidden = false;
  pad.hidden = !touch;
  panel.hidden = true;
  sharpAgain();
  // a staged move may go to its fighter's own country
  leavePlaces([place, me.c.place, him.c.place]);
  for (const p of [me, him]) if (p.c.place) bringPlace(p.c.place);
  openFight();
  LS.v = {};
  RS.v = {};
  LS.show = RS.show = 1;
  UI.marks();
  newRound(true);
};
const newRound = first => {
  if (!first) {
    const w = [me.wins, him.wins],
      k = [me.ki, him.ki];
    reset4();
    for (const id of [mine, foe]) use(id, true);
    me = makeFighter(mine, -900, 1);
    him = makeFighter(foe, 900, -1);
    [me.wins, him.wins] = w;
    [me.ki, him.ki] = k;
  }
  ai = brain();
  timer = 90;
  phase = "intro";
  pt = 0;
  LS.show = RS.show = 1;
  fin.hidden = true;
  for (const p of [me, him]) {
    setSt(p, "intro", first ? "intro" : "stand", 1);
    if (!first) setSt(p, "idle", "stand", 1);
  }
  SND.steel(0.4);
  pop(big, roundName(), 1100);
};
const update = (dt, t) => {
  inT += dt;
  for (let i = fx.length; i--;) {
    fx[i].a += dt * (hs > 0 ? 0.35 : slowF > 0 ? slowK : 1);
    if (fx[i].a > fx[i].l) fx.splice(i, 1);
  }
  shk *= Math.exp(-dt * 9);
  cam.punch *= Math.exp(-dt * 6);
  wash_ *= Math.exp(-dt * 7);
  dim += ((cine ? 0.9 : dimT) - dim) * Math.min(1, dt * (cine || dimT > dim ? 14 : 5));
  inkT += (ink - inkT) * Math.min(1, dt * (ink ? 16 : 4));
  const c = phase === "pick" ? { dir: 0 } : read();
  // the final blow has fallen: any key, any touch goes to its end
  const any = c.cmd || hurry;
  hurry = false;
  if (scene_ && any && scene_.name === "finish" && scene_.t > 212) scene_.t = scene_.len;
  // during a staged move his keys keep the beat
  // a throw can be escaped once it is seen: until he is lifted
  if (scene_ && c.cmd && c.cmd.id === "throw" && scene_.v === me && scene_.name === "throw" && scene_.t <= 12) {
    freed();
    c.cmd = null;
  }
  if (scene_ && c.cmd && scene_.p === me) {
    press_();
    c.cmd = null;
  }
  if (cine) {
    cine.t += dt;
    if (cine.t > 0.8) cine = null;
    if (c.cmd) me.buf = { ...c.cmd, t: 0.2 };
    return 0;
  }
  if (hs > 0) {
    hs -= dt * 60;
    // the picture that stays is the one where the blow touches: he goes on to it, the other one is already held
    if (lead_) {
      const q = lead_;
      if (q.st === "move" && q.mv && q.s < q.mv.at) {
        clk += dt;
        stepF(q, Math.min(dt, (q.mv.at - q.s + 0.01) / 60), t);
      } else lead_ = null;
    }
    if (c.cmd) {
      if (!(phase === "fight" && me.st === "move" && /^sp/.test(me.mv.key) && c.cmd.k && doCmd(me, c.cmd)))
        keep(me, c.cmd, c.cmd.id[0] === "s" ? 0.36 : 0.2);
    }
    return 0;
  }
  let d = dt;
  if (slowF > 0) {
    slowF -= dt;
    d *= slowK;
  }
  const n = Math.max(1, Math.ceil(d / 0.0112)),
    h = d / n;
  for (let i = 0; i < n; i++) {
    clk += h;
    pt += h;
    const idle = { dir: 0 };
    let a = i ? { ...c, cmd: null } : c,
      b = idle;
    if (phase === "fight") {
      b = mode === "train" ? drill_(him) : window.BOT2 ? window.BOT2(him) : thinks(him, ai, h);
      if (window.BOT1) a = window.BOT1(me);
      else if (window.BOT) a = thinks(me, ai2, h);
      if (mode !== "train") {
        if (!scene_ && !(me.flurry > 0 || him.flurry > 0)) timer -= h;
        tally.t += h;
        if (timer <= 0) {
          timer = 0;
          const k = me.hp / me.max - him.hp / him.max;
          // level: ten seconds more
          if (!k) {
            timer = 10;
            pop(big, "Ten more seconds", 900);
          } else {
            const l = k > 0 ? him : me;
            endRound(other(l), l, {}, false);
            if (!l.y) setSt(l, "lose", "lose", 10);
          }
        }
      } else
        for (const p of [me, him]) {
          if (free(p) && p.st !== "guard" && other(p).st !== "move") {
            p.hp = p.max;
            // (a body that changed comes back with the life)
            if (p.k.form) {
              p.k.form = 0;
              become(p, 0);
              setSt(p, "idle", "stand", 6);
            }
          }
          p.ki = Math.min(KI_MAX, p.ki + h * 40);
        }
    } else if (phase === "finish") {
      const w = me.st === "dizzy" ? him : me,
        q = a.cmd || me.buf;
      if (w === me && q && (q.id[0] === "s" || q.id === "H")) w.fin = true;
      forget(me);
      const go = w === me ? w.fin : pt > 1.3;
      if (w === me) {
        b = idle;
        if (window.BOT && pt > 0.6) a = { dir: 0, cmd: { id: "sp1" } };
      } else {
        b = { dir: 0 };
        a = idle;
      }
      if ((go || (window.BOT && w === me && pt > 0.6)) && (free(w) || w.st === "move" || w.st === "land") && !scene_) {
        fin.hidden = true;
        startScene(w, "finish");
      } else if (!scene_ && pt > 3.6) {
        endRound(w, other(w), {});
      }
      if (a.cmd) a = idle;
    } else a = b = idle;
    if (!scene_) {
      control(me, a, h * rate(me));
      if (!scene_) control(him, b, h * rate(him));
    }
    if (scene_) stepScene(h * 60);
    // two blows on the same image: neither side always comes first
    for (const p of Math.random() < 0.5 ? [me, him] : [him, me]) {
      if (p.ts > 0) p.ts -= h;
      stepF(p, h * rate(p), t);
    }
    stepShots(h);
    stepKits(h);
    stepMarks(h);
    const gap = him.x - me.x,
      thr = p => (p.mv && (p.mv.through || p.mv.gone)) || down_(p) || p.st === "scene" || p.st === "bdash" || (p.k.tie && p.k.tie.zip);
    if (Math.abs(gap) < gapOf() && me.y > -560 && him.y > -560 && !thr(me) && !thr(him)) {
      const s = ((gapOf() - Math.abs(gap)) / 2) * (gap < 0 ? -1 : 1) * Math.min(1, h * 34);
      me.x = cl(me.x - s, -ARENA, ARENA);
      him.x = cl(him.x + s, -ARENA, ARENA);
    }
    if (hs > 0 || cine) break;
  }
  if (phase === "intro" && pt > (round === 1 && mode !== "train" ? 1.35 : 0.9)) {
    phase = "fight";
    pt = 0;
    for (const p of [me, him]) if (p.st === "intro") setSt(p, "idle", "stand", 6);
    pop(big, "Fight!", 650);
    SND.drum();
  }
  if (phase === "ko" && !scene_) {
    const W = me.hp <= 0 ? him : him.hp <= 0 ? me : wonBy,
      L = other(W);
    // beaten by the time while he was in the air: he gives up once he is on his feet
    if (L.hp > 0 && L.y === 0 && free(L)) setSt(L, "lose", "lose", 10);
    if (pt > 1.4 && free(W) && W.y === 0) {
      setSt(W, "win", W.c.saya ? "noto" : "win", 10);
    }
    // the fight is won: its end is not made to wait, and a key brings it at once
    const last = mode !== "train" && (me.wins > 1 || him.wins > 1);
    if (pt > (last ? 2.1 : 2.8) || (any && pt > (last ? 1.4 : 1.9))) {
      rounds.push(W === me);
      if (mode === "train") {
        newRound(true);
        me.wins = him.wins = 0;
        UI.marks();
      } else if (last) result();
      else {
        round++;
        newRound(false);
      }
    }
  }
  return d;
};
// ── loading: the fighters' pictures, one after the other ──
// SHEETS: where a fighter's pieces are in <fighter>-front34.webp. ART: who has a second sheet, -art, the same pieces at the
// same places but in a drawing that is his alone (ink, print, lacquer...): the game moves both the same way.
const SIDE0 = "front34",
  coming = {},
  sets = {},
  lost = {}; // whose own art did not come
let ready = null,
  rest = null,
  art = /[?&]art=1/.test(location.search) ? 1 : 0;
try {
  if (!art) art = +localStorage.getItem("duel-art") || 0;
} catch (e) {}
const suf = id => (art && !lost[id] && ART.indexOf(id) >= 0 ? "-art" : "");
// one who is fighting keeps his drawing, and the light that goes with it, until the next round (now)
const use = (id, now) => {
  const s = sets[id + suf(id)],
    busy = !now && phase !== "pick" && phase !== "off" && (id === mine || id === foe);
  if (!s || busy || looks[id] === s.look) return;
  wear(id, !!suf(id));
  looks[id] = s.look;
  IMGS[id] = s.img;
  ports[id] = null;
};
// a phone shows the drawings small: half the size is a quarter of the memory
const smaller = i => {
  if (Math.min(innerWidth, innerHeight) >= 500 || (devicePixelRatio || 1) * Math.max(innerWidth, innerHeight) >= 2700) return i;
  const c = mk(i.width / 2, i.height / 2);
  c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
  return c;
};
const bring = id => {
  const a = suf(id),
    k = id + a;
  return (
    coming[k] ||
    (coming[k] = (async () => {
      const i = new Image();
      i.src = SKIN(id, SIDE0 + a);
      await i.decode();
      const px = (a && ARTS[id].px) || 0;
      const pic = px ? i : smaller(i);
      sets[k] = { img: i, look: { [SIDE0]: makeLook(RIGS[id][SIDE0], SHEETS[id][SIDE0], WEAPS[id], pic, px) } };
      use(id);
    })().catch(e => {
      delete coming[k];
      if (!a) throw e;
      lost[id] = 1; // his own art does not come: he alone stays as in the film
      return bring(id);
    }))
  );
};
// the other drawing: the one on screen stays until its own is there, then leaves the graphics card
// the drawings nobody wears are given back. Not during a fight: its two fighters keep theirs until the next round
const tidy = () => {
  if (phase !== "pick") return;
  const L = [];
  for (const id of ART) {
    const o = id + (suf(id) ? "" : "-art");
    if (!sets[o] || !sets[id + suf(id)]) continue;
    use(id); // (he was fighting when it came)
    L.push(sets[o].look[SIDE0]);
    delete sets[o];
    delete coming[o];
  }
  // the one on the screen begins again only when it is his that changes
  const seen = turn ? him : me,
    other_ = turn ? me : him;
  if (seen.body.sides !== looks[seen.id]) pose2(turn);
  else if (other_.body.sides !== looks[other_.id]) other_.body = makeBody(looks[other_.id]);
  L.forEach(freeLook);
};
const setArt = async v => {
  art = v;
  for (const id in lost) delete lost[id];
  try {
    localStorage.setItem("duel-art", v);
  } catch (e) {}
  await rest;
  for (const id of ART) {
    try {
      await bring(id);
    } catch (e) {} // not even the film's: he cannot be chosen
    if (art !== v) return;
    use(id);
    tidy();
  }
  if (phase === "pick" && panel.hidden) showPick();
};
const prep = () =>
  ready ||
  (ready = (async () => {
    const get = async id => {
      await bring(id);
      buildFighter(id);
      await new Promise(r => setTimeout(r, 8));
    };
    // two of them and the game opens; the others arrive while you choose, one at a time
    await get(IDS[0]);
    await get(IDS[1]);
    rest = (async () => {
      await new Promise(r => setTimeout(r, 400));
      for (const id of IDS.slice(2)) {
        try {
          await get(id);
        } catch (e) {
          continue; // no picture: he cannot be chosen, the ones after him come all the same
        }
        if (opened && phase === "pick" && !pickE.hidden && panel.hidden) showPick();
        await new Promise(r => setTimeout(r, 60));
      }
    })();
    const c0 = [cv.width, cv.height];
    gl.uniform4fv(
      U.B,
      boughs.flatMap(q => q.B)
    );
    gl.uniform1fv(
      U.Ba,
      boughs.map(() => 0)
    );
    const rad = (n, a, b) => {
      const c = mk(n, n),
        g = c.getContext("2d"),
        q = g.createRadialGradient(n / 2, n / 2, n * 0.16, n / 2, n / 2, n / 2);
      q.addColorStop(0, a);
      q.addColorStop(1, b);
      g.fillStyle = q;
      g.fillRect(0, 0, n, n);
      return tex(c);
    };
    X.shade = rad(128, "rgba(8,3,14,.9)", "rgba(8,3,14,0)");
    X.dark = solid("#0d0714");
    X.cold = solid("#0f2a5e");
    X.white = solid("#f6f1ff");
    {
      const c = mk(4, 256),
        g = c.getContext("2d"),
        q = g.createLinearGradient(0, 0, 0, 256);
      q.addColorStop(0, "rgba(44,36,104,.10)");
      q.addColorStop(0.35, "rgba(50,40,112,.34)");
      q.addColorStop(0.8, "rgba(62,50,130,.62)");
      q.addColorStop(1, "rgba(74,62,148,.74)");
      g.fillStyle = q;
      g.fillRect(0, 0, 4, 256);
      X.haze = tex(c);
    }
    X.paper = paper();
    X.sun = sun();
  })());
// What a browser does once and that stops the picture for a second or more, done while it loads: the programs it prepares to draw a sheet
// of paper (the first pause of all), and the sound (the first click). The sheet is there, too faint to be seen: hidden, it would not be drawn
const warmUp = () => {
  const e = H_("div", "panel");
  e.style.cssText = "opacity:.01;pointer-events:none";
  e.setAttribute("aria-hidden", "true");
  e.innerHTML = MENUS.list({
    mark: "待",
    title: "Pause",
    text: "",
    acts: [
      ["resume", "Resume"],
      ["moves", "Moves"]
    ]
  });
  root.append(e);
  setTimeout(audio, 0);
  return e;
};
GAMES.profil = {
  enter() {
    night = 1;
    document.body.className = "side fighting";
    root.hidden = false;
    opened = true;
    Qk = 1;
    hud.hidden = pad.hidden = fin.hidden = panel.hidden = tips.hidden = true;
    pickE.hidden = false;
    pickE.innerHTML = MENUS.loading;
    const cold = warmUp();
    return prep().then(() => {
      cold.remove();
      if (!opened) return;
      fit();
      toPick();
    });
  },
  playing: () => phase !== "pick" && phase !== "over" && !paused,
  esc() {
    if (waitK) {
      waitK.cancel();
      return true;
    }
    // a list opened over the menu or the pause: its own Close button
    const shut = !panel.hidden && panel.querySelector("[data-shut]");
    if (shut) {
      shut.click();
      return true;
    }
    if (phase === "pick") {
      if (turn) {
        begun++;
        turn = 0;
        showPick();
        return true;
      }
      return false;
    }
    if (phase === "off" || phase === "over") return false;
    pause();
    return true;
  },
  // a key the page must not use for itself (a quick search, a scroll)
  takes: c => !!waitK || (!!KEYS[c] && phase !== "pick" && !paused && phase !== "over"),
  key(c, d) {
    if (waitK) {
      if (d) waitK.key(c);
      else if (KEYS[c]) held[KEYS[c]] = false;
      return;
    }
    const a = KEYS[c];
    if (inMenu()) {
      if (d) menuKey(c, a);
      else if (a) held[a] = false; // held since the fight, let go here
      return;
    }
    if (a === "pause") {
      if (d) pause();
      return;
    }
    if (!a) return;
    onKey(a, d);
  },
  state: () =>
    me && {
      phase,
      round,
      me: me.hp,
      him: him.hp,
      ki: me.ki,
      ki2: him.ki,
      mx: me.x,
      hx: him.x,
      my: me.y,
      hy: him.y,
      a: me.st + ":" + (me.mv ? me.mv.key : me.po),
      b: him.st + ":" + (him.mv ? him.mv.key : him.po),
      combo: me.combo,
      wins: [me.wins, him.wins],
      scene: scene_ && scene_.name,
      Qk
    },
  api: {
    ids: IDS,
    get loaded() {
      return IDS.every(i => looks[i]);
    },
    moves: id => buildFighter(id).mv,
    start(a, b, l = 1, m = "vs") {
      mine = a;
      foe = b;
      level = l;
      mode = m;
      start4();
    },
    place: goPlace,
    bringPlace,
    get me() {
      return me;
    },
    get him() {
      return him;
    },
    set phase(v) {
      phase = v;
    },
    startScene,
    super: p => cineStart(p),
    get cam() {
      return cam;
    },
    shotPose(p, k, s) {
      p.po = "";
      p.st = "x";
      p.mv = null;
      p.anim = p.c.po[k] || p.c.mv[k].anim;
      p.s = s;
      p.bt = 99;
      p.lastX = 0;
      p.f_ = 1;
    },
    startMove,
    setSt,
    act,
    get CH() {
      return CH;
    },
    get fx() {
      return fx;
    },
    get scene() {
      return scene_;
    },
    press: () => press_(),
    evade,
    get traps() {
      return traps;
    },
    get stand() {
      return STAND;
    },
    get shots() {
      return shots;
    },
    draw: t => GAMES.profil.scene(t, 1 / 60),
    tick: t => update(1 / 60, t),
    tickAt: (d, t) => update(d, t)
  },
  scene(t, dt) {
    if (phase === "off" || !me || !looks[me.id] || !looks[him.id]) {
      gl.clearColor(0.05, 0.03, 0.08, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return;
    }
    pollPad();
    if (paused && still_ && !window.HOLD) return;
    keepUp(tickRaw);
    still_ = paused;
    wind = 0.7 + 0.2 * Math.sin(t * 0.4);
    const go = !paused && !document.hidden && !window.HOLD,
      d = go ? update(dt, t) : 0;
    if (!me.b || !him.b) {
      stepF(me, 1e-4, t);
      stepF(him, 1e-4, t);
    }
    if (window.HOLD) {
      for (const p of [me, him]) {
        posed(p, t, p.q);
        p.b = face(p.body, p.q.v, p.q.flip).fk(p.q, t, p.c);
      }
    }
    picture(t, go ? dt : 0, d);
    if (phase !== "pick") bars(dt);
    showTips();
  }
};
