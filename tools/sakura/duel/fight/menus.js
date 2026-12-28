// ── The menus: choosing a fighter, his moves, one's keys, the pause; what the opponent does in training ──
const IDS = Object.keys(SHEETS),
  pickE = H_("div", "pick", "", root),
  panel = H_("div", "panel", "", root);
// leaving, at the corner while choosing: in the same layer as the sheets, under them (in a fight the clock stops it, and the pause leaves)
const backB = document.getElementById("back");
root.append(backB);
// ── what is open: what its buttons do (by their data-do), and a moment of deafness when it comes in the middle of the blows ──
let hurry = false,
  acts4 = {},
  deaf = 0;
addEventListener("pointerdown", () => (hurry = true));
for (const box of [pickE, panel])
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-do],[data-f],[data-at]");
    if (!b || performance.now() < deaf) return;
    if (b.dataset.f) choose(b.dataset.f);
    else if (b.dataset.at) {
      choosePlace(b.dataset.at);
      showPick();
    } else if (acts4[b.dataset.do]) {
      audio();
      const n = begun;
      acts4[b.dataset.do]();
      // the fight waits for the pictures of its place (begin4): the button says so, and is not pressed twice
      if (begun !== n) {
        b.textContent = "Loading…";
        b.disabled = true;
      }
    }
  });
panel.setAttribute("role", "dialog");
panel.setAttribute("aria-modal", "true");
// The focus goes on the sheet, not on its first button: a player still striking would click it. When the sheet is only made again, it
// stays on the button it was on
const sheet_ = (html, cls, acts) => {
  const at = panel.contains(document.activeElement) && document.activeElement.dataset.do;
  panel.hidden = false;
  panel.className = "panel " + cls;
  panel.innerHTML = html;
  acts4 = acts;
  const box = panel.firstChild,
    again = at && box.querySelector(`[data-do="${at}"]`);
  panel.setAttribute("aria-label", box.querySelector("h2").textContent);
  box.tabIndex = -1;
  (again || box).focus();
};
// ── the arrows and the gamepad in the menus ──
const layer = () => (panel.hidden ? pickE : panel),
  inMenu = () => phase === "pick" || !panel.hidden;
// to the nearest button that way
const go_ = (x, y) => {
  const L = [...layer().querySelectorAll("button:not(:disabled)")].concat(panel.hidden ? backB : []).filter(e => e.getClientRects().length),
    a = document.activeElement,
    on = L.indexOf(a) >= 0;
  // on the leaves of the screen: the next fighter, or the one above or under him
  if (panel.hidden && (!on || a.dataset.f)) {
    if (x) return nextOne(x);
    if (nextRow(y)) return;
    if (y > 0) return pickE.querySelector(".main").focus();
  }
  if (!on) {
    if (L[0]) L[0].focus();
    return;
  }
  const mid = e => {
      const r = e.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2];
    },
    [ax, ay] = mid(a);
  let best = null,
    bs = 1e9;
  for (const e of L) {
    const [ex, ey] = mid(e),
      along = x ? (ex - ax) * x : (ey - ay) * y,
      off = Math.abs(x ? ey - ay : ex - ax),
      s = along + off * (x ? 4 : 0.6);
    if (e !== a && along > 6 && !(x && off > 40) && s < bs) {
      bs = s;
      best = e;
    }
  }
  if (best) (best.dataset.f ? pickE.querySelector(".sel") : best).focus();
  else if (y) {
    // nothing to choose further: a long page goes on
    const body = panel.querySelector(".body");
    if (body) body.scrollTop += y * 70;
  }
};
const enter_ = () => {
  const a = document.activeElement,
    b = a && a.tagName === "BUTTON" ? a : layer().querySelector(".main");
  if (b) b.click();
};
// a key while a menu is open (main.js); a is what it does in a fight. A button that has the focus is pressed by the browser itself
let menuHeld = "";
const menuKey = (c, a) => {
  menuHeld = c;
  const w = (/^Arrow(.+)$/.exec(c) || [])[1],
    to = WAY[w ? w.toLowerCase() : a];
  if (to) go_(...to);
  else if (c === "Enter") {
    if (document.activeElement.tagName !== "BUTTON") enter_();
  } else if (a === "pause") GAMES.profil.esc();
};
// in a sheet: an arrow held down goes on (not one held since the fight), and Tab stays among its buttons, not those behind it
addEventListener("keydown", e => {
  if (panel.hidden || waitK) return;
  const w = (/^Arrow(.+)$/.exec(e.code) || [])[1];
  if (w && e.repeat && e.code === menuHeld) go_(...WAY[w.toLowerCase()]);
  if (e.code !== "Tab") return;
  const L = [...panel.querySelectorAll("button:not(:disabled)")].filter(b => b.getClientRects().length),
    i = L.indexOf(document.activeElement),
    to = e.shiftKey ? i <= 0 && L[L.length - 1] : i === L.length - 1 && L[0];
  if (!to) return;
  e.preventDefault();
  to.focus();
});
// a button of the gamepad that changed (input.js): true when a menu took it. "yes" and "no" are its A and B, whatever they do in a fight
const WAY = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
const menuPad = (k, on) => {
  const own = k === "yes" || k === "no";
  if (!own && (!on || k === "pause" || !inMenu())) return false;
  if (on && inMenu()) {
    if (WAY[k]) go_(...WAY[k]);
    else if (k === "yes") enter_();
    else if (k === "no") GAMES.profil.esc();
  }
  return true;
};
let mine = "ronin",
  foe = IDS[1] || IDS[0],
  turn = 0,
  ladder = [],
  ports = {};
const portrait = id => {
  // wide enough for a low leaf (two rows): a narrow one shows its middle only
  const c = mk(440, 560),
    g = c.getContext("2d"),
    I = IMGS[id],
    D = SHEETS[id][SIDE0],
    R = RIGS[id][SIDE0],
    k = I.width / D.size[0],
    alt = {};
  for (const w of Object.values(R.swaps || {}))
    Object.values(w).forEach((n, i) => {
      if (i) alt[n] = 1;
    });
  const L = (R.order.sheathed || R.order.main || Object.values(R.order)[0]).filter(n => D.places[n] && !alt[n] && R.pieces[n]),
    on = n => R.pieces[n].b || (R.chains[R.pieces[n].chain] || {}).on,
    // his head, without what floats from it: it fills the top of the leaf, whoever he is
    H = L.filter(n => R.pieces[n].b && /^(HEAD|HAT)$/.test(on(n))).map(n => D.places[n]),
    top = Math.min(...H.map(r => r[5])),
    Z = Math.min(0.62, 240 / (Math.max(...H.map(r => r[5] + r[7])) - top));
  g.scale(Z, Z);
  g.translate(220 / Z - R.joints.neck[0], 24 / Z - top);
  for (const n of L) {
    const r = D.places[n];
    // his weapon would be cut by the edge
    if (on(n) && on(n) !== "BLADE") g.drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, ...r.slice(4));
  }
  return c;
};
// while training: what each key does, lit as it comes out, ticked once done; a phone shows the next one only
const tips = H_("div", "tips", "", root);
let tipsF = 0,
  tipsK = "",
  tried = {};
const TIPS = () => {
  const f = me.f > 0 ? ["→", "←"] : ["←", "→"],
    V = me.c.mv,
    s = kb("S");
  return [
    ["sp1", [s], V.sp10.name],
    ["sp2", ["↓", s], V.sp20.name],
    ["sp3", [f[0], s], V.sp30.name],
    ["sp4", [f[1], s], V.sp40.name],
    ...(V.sp50 ? [["sp5", ["↓", f[0], s], V.sp50.name]] : []),
    ["jS", ["↑", "~then", s], V.jS.name],
    ["super", [kb("U")], me.c.superName]
  ];
};
const showTips = () => {
  tips.hidden = mode !== "train" || phase === "pick" || phase === "off" || paused;
  if (tips.hidden) return;
  const k = me.st === "move" && me.mv ? me.mv.key.replace(/^(sp\d)\d$/, "$1") : "",
    moved = tipsF !== me.f;
  if (moved) {
    tipsF = me.f;
    tips.innerHTML =
      (me.c.own ? `<div><span data-k="own">${MENUS.ownKeys(me.c, kb)}<b>${me.c.own.name}</b><em>${me.c.own.text}</em></span></div>` : "") +
      TIPS()
        .map(([k, c, n]) => `<span data-k="${k}">${MENUS.caps(...c)}<b>${n}</b></span>`)
        .join("");
  }
  // his own: once it has counted (did(), engine.js; own.did when only one of its names is it), or a skill when it is in all of them
  const own = me.c.own,
    owned = own && !tried.own && (own.did ? me.kitN[own.did] : Object.keys(me.kitN).length || (own.keys[0] === "S" && /^sp/.test(k)));
  if (owned) tried.own = 1;
  if (k !== tipsK || moved || owned) {
    const L = [...tips.querySelectorAll("span")],
      was = tipsK;
    tipsK = k;
    if (was) tried[was] = 1;
    const next = L.find(e => e.dataset.k === k) || L.find(e => !tried[e.dataset.k]);
    for (const e of L) e.className = (e.dataset.k === k ? "on " : "") + (tried[e.dataset.k] ? "did " : "") + (e === next ? "next" : "");
  }
};
// the next fighter whose drawing is there: the others may still be on their way
const after = (id, d) => {
  let i = IDS.indexOf(id);
  do i = (i + d + IDS.length) % IDS.length;
  while (!looks[IDS[i]]);
  return IDS[i];
};
const choose = id => {
  audio();
  SND.swish(0.6);
  if (turn) foe = id;
  else {
    mine = id;
    if (foe === id) foe = after(id, 1);
  }
  pose2(turn);
  showPick();
};
const nextOne = d => {
  choose(after(turn ? foe : mine, d));
  pickE.querySelector(".sel").focus();
};
// the one above or under him, when they stand on two rows: false when there is none
const nextRow = y => {
  const n = MENUS.perRow(IDS.length),
    id = IDS[IDS.indexOf(turn ? foe : mine) + y * n];
  if (n === IDS.length || !id || !looks[id]) return false;
  choose(id);
  pickE.querySelector(".sel").focus();
  return true;
};
// ── the choice. Made when it opens, then only what changes is changed: a click or the focus on a button is never lost ──
const showPick = () => {
  const now = turn ? foe : mine,
    keys = !touch || !!gamepad(),
    kind = turn + " " + keys;
  pickE.hidden = false;
  hud.hidden = pad.hidden = fin.hidden = panel.hidden = true;
  backB.hidden = !!turn;
  let tray = pickE.firstChild;
  if (!tray || tray.dataset.kind !== kind) {
    pickE.className = "pick " + (turn ? "two" : "one");
    pickE.innerHTML = MENUS.pick({ turn, who: IDS.map(id => [id, CH[id].name]), art: ART.length > 0, keys, places: PLACES });
    tray = pickE.firstChild;
    tray.dataset.kind = kind;
  }
  acts4 = PICK;
  tray.querySelectorAll(".leaf").forEach(b => {
    const id = b.dataset.f,
      c = IMGS[id] && (ports[id] || (ports[id] = portrait(id))),
      was = b.querySelector("canvas");
    b.classList.toggle("sel", id === now);
    b.setAttribute("aria-pressed", id === now);
    b.disabled = !looks[id];
    if (c && c !== was) {
      if (was) b.removeChild(was);
      b.insertBefore(c, b.firstChild);
    }
  });
  const about = tray.querySelector(".about");
  if (about.dataset.of !== now) {
    about.dataset.of = now;
    about.innerHTML = MENUS.about(CH[now]);
  }
  tray.querySelectorAll(".lvs button").forEach((b, i) => b.setAttribute("aria-pressed", i === level));
  tray.querySelectorAll(".places button").forEach(b => b.setAttribute("aria-pressed", b.dataset.at === placeSel));
  const look = tray.querySelector("[data-do=look]");
  if (look) look.textContent = art ? "Look: each his own" : "Look: one film";
};
const step = n => {
    begun++; // a fight that was loading does not begin over the choice
    turn = n;
    pose2(n);
    showPick();
    pickE.querySelector(".sel").focus();
  },
  // all the others, one after the other. The one we fight leaves the list when the fight opens (openFight), not before: while its
  // place loads, the sheet can be made again
  climb = () => {
    ladder = IDS.filter(i => i !== mine && looks[i]);
    foe = ladder[0];
  },
  fight = m => {
    mode = m;
    begin4();
  };
const PICK = {
  foe: () => step(1),
  back: () => step(0),
  // everybody is waited for, except one whose drawing never came
  async tour() {
    const n = ++begun;
    try {
      await rest;
    } catch (e) {}
    if (n !== begun) return;
    climb();
    fight("tour");
  },
  train: () => fight("train"),
  fight: () => fight("vs"),
  moves: () => moves(turn ? foe : mine, showPick),
  keys: () => keysPanel(showPick),
  look() {
    setArt(art ? 0 : 1);
    showPick();
  }
};
[0, 1, 2].forEach(
  i =>
    (PICK["lv" + i] = () => {
      level = i;
      showPick();
    })
);
const pose2 = t => {
  round = 1;
  me = makeFighter(mine, -1700, 1);
  him = makeFighter(foe, 1700, -1);
  const p = t ? him : me;
  setSt(p, "win", "intro", 1);
  phase = "pick";
  kanji(p.c.kanji, "rgb(" + p.c.glow + ")", 420);
};
// his moves: read anywhere, shown by him while choosing (there is room for him beside the sheet)
let page = 0;
const moves = (id, back) => {
  const demo = phase === "pick" && innerWidth > innerHeight,
    turnTo = i => () => {
      page = i;
      moves(id, back);
    };
  sheet_(MENUS.moves({ C: buildFighter(id), k: kb, touch, page, demo }), demo ? (turn ? "beside left" : "beside") : "", {
    page0: turnTo(0),
    page1: turnTo(1),
    page2: turnTo(2),
    shut() {
      panel.hidden = true;
      back();
    }
  });
  panel.querySelectorAll("[data-demo]").forEach(
    b =>
      (b.onclick = () => {
        const p = turn ? him : me;
        audio();
        if (p.st === "move") return;
        setSt(p, "idle", "stand", 4);
        p.buf = { id: b.dataset.demo, s: 1, k: 1, t: 0.4 };
      })
  );
};
// ── his own keys: a click on one, then the new one. A key already taken changes places with it ──
let waitK = null;
const keysPanel = back => {
  const g = gamepad();
  let poll = 0,
    note = touch ? "" : "Click a key, then press the new one.";
  const stop = () => {
      clearInterval(poll);
      waitK = null;
    },
    end = () => {
      stop();
      panel.hidden = true;
      back();
    },
    put = (M, a, v, name) => {
      const o = Object.keys(M).find(k => M[k] === v),
        was = M[a];
      if (o && o !== a) M[o] = was;
      M[a] = v;
      stop();
      saveKeys();
      note = o && o !== a ? `${name(v)} is now ${short(a)}, and ${short(o)} is on ${name(was)}.` : `${name(v)} is now ${short(a)}.`;
      show(a, M === mineP);
    };
  const short = a => (a === "D" ? "Dash" : ACTS[a]);
  const wait = (a, isPad, b) => {
    stop();
    show();
    b = panel.querySelector(`[data-k="${isPad ? "p" : "k"}${a}"]`);
    b.textContent = isPad ? "Press a button…" : "Press a key…";
    b.className = "on";
    b.focus();
    waitK = {
      cancel() {
        stop();
        show(a, isPad);
      },
      key(c) {
        if (isPad || /^(Meta|Control|Alt|F\d|Tab|OS|ContextMenu)/.test(c) || !c) {
          waitK.cancel();
          return;
        }
        put(mineK, a, c, keyName);
      }
    };
    if (isPad) {
      const q = gamepad(),
        old = q ? q.buttons.map(x => x.pressed) : [];
      poll = setInterval(() => {
        const n = gamepad();
        if (!n) return;
        for (let i = 0; i < Math.min(12, n.buttons.length); i++) {
          if (n.buttons[i].pressed && !old[i]) {
            gpOld[Object.keys(mineP).find(k => mineP[k] === i)] = true;
            put(mineP, a, i, v => PADN[v]);
            // the button is still down: it must not choose anything now
            gpOld[a] = gpOld.yes = gpOld.no = true;
            return;
          }
          old[i] = n.buttons[i].pressed;
        }
      }, 30);
    }
  };
  const show = (at, atPad) => {
    const A = Object.keys(ACTS),
      row = a => [a, ACTS[a] + (a === "pause" ? " <small>(Esc too)</small>" : ""), keyName(mineK[a]), PADN[mineP[a]]];
    sheet_(MENUS.keys({ cols: [A.slice(0, 5).concat("pause").map(row), A.slice(5, -1).map(row)], note, pad: !!g }), "", {
      shut: end,
      first() {
        stop(); // the key that was waited for is not any more
        mineK = { ...KEYS0 };
        mineP = { ...PADS0 };
        saveKeys();
        note = "The first keys are back.";
        show();
      }
    });
    const box = panel.firstChild;
    box.querySelectorAll("[data-k]").forEach(b => (b.onclick = () => wait(b.dataset.k.slice(1), b.dataset.k[0] === "p")));
    if (at) {
      const b = box.querySelector(`[data-k="${atPad ? "p" : "k"}${at}"]`);
      if (b) b.focus();
    }
  };
  show();
};
const pause = on => {
  if (phase === "pick" || phase === "over" || phase === "off") return;
  const resume = () => {
      paused = false;
      panel.hidden = true;
      if (document.activeElement) document.activeElement.blur();
    },
    again = () => {
      paused = false;
      pause();
    };
  if (paused) {
    if (!on) resume();
    return;
  }
  paused = true;
  sheet_(
    MENUS.list({
      mark: "待",
      title: "Pause",
      text: `${me.c.name} against ${him.c.name}`,
      acts: [
        ["resume", "Resume"],
        ...(mode === "train" ? [["drill", "The opponent " + DRILLS[drill]]] : []),
        ["moves", "Moves"],
        ...(!touch || gamepad() ? [["keys", "Keys"]] : []),
        ["again", "Start again"],
        ["other", "Change fighter"],
        ["leave", "Leave"]
      ]
    }),
    "",
    {
      resume,
      drill() {
        drill = (drill + 1) % 3;
        again();
      },
      moves: () => moves(me.id, again),
      keys: () => keysPanel(again),
      again() {
        paused = false;
        begin4(place);
      },
      other() {
        paused = false;
        toPick();
      },
      leave: () => tell("leave")
    }
  );
};
// ── the end of a fight: the sheet hangs beside the winner (the camera leaves the place: view.js) ──
const result = () => {
  phase = "over";
  if (me.wins > him.wins) tell("won");
  hud.hidden = pad.hidden = true;
  showResult();
  // it comes while he may still be striking
  deaf = performance.now() + 450;
};
const showResult = () => {
  const w = me.wins > him.wins,
    k = me.hp / me.max,
    more = mode === "tour" && w && ladder.length > 0,
    won = k > 0.99 ? "Untouched." : k > 0.6 ? "Never in doubt." : k > 0.15 ? "Well fought." : "By a thread.";
  sheet_(
    MENUS.result({
      won: w,
      title: w ? (mode === "tour" && !more ? "All of them have fallen" : "Victory") : "Defeat",
      text: more ? `Next: ${CH[ladder[0]].name}.` : w ? won : me.wins ? "So close." : "Get up. Again.",
      rounds,
      tally,
      acts: [more ? ["next", "Next fight"] : ["again", "Rematch"], ["other", "Choose another"], ["moves", "Moves"], ["leave", "Leave"]]
    }),
    "over " + ((w ? me : him).x > (w ? him : me).x ? "left" : "right"),
    {
      next() {
        foe = ladder[0];
        begin4();
      },
      again() {
        if (mode === "tour" && w) climb();
        begin4();
      },
      moves: () => moves(mine, showResult),
      other: toPick,
      leave: () => tell("leave")
    }
  );
};
const toPick = () => {
  turn = 0;
  reset4();
  pose2(0);
  tidy();
  showPick();
};
// what the one we train against does: nothing, a blow now and then (to parry, to dodge), or he guards everything
const DRILLS = ["stands still", "strikes", "guards"];
let drill = 0,
  drT = 0;
const drill_ = p => {
  if (!drill || (!free(p) && p.st !== "block")) return { dir: 0 };
  const D = Math.abs(me.x - p.x);
  if (drill === 2) return { dir: me.st === "move" || shots.length ? -p.f : 0, down: !!(me.mv && me.mv.low) };
  if (me.flurry > 0 || scene_) return { dir: 0 };
  if (D > p.c.mv.M.reach - 60) return { dir: p.f };
  if (clk < drT) return { dir: 0 };
  drT = clk + 1.3 + Math.random() * 1.1;
  return { dir: 0, cmd: { id: pick(["M", "H", "K"]) } };
};
// the clock stops the fight: a phone has no Escape
clock.setAttribute("aria-label", "Pause");
clock.onclick = () => pause();
