// ── What the player does: keyboard, gamepad, touch, turned into commands (read) ──
const touch = matchMedia("(pointer:coarse)").matches,
  held = {},
  hist = [];
let inT = 0,
  press = [],
  lastTap = { d: 0, t: -9 },
  stick = null,
  gpOld = {},
  paused = false,
  opened = false;
// his keys and his gamepad's buttons, by what they do: chosen in the menu (keysPanel), kept as `duel-keys`
const ACTS = {
  left: "Left",
  right: "Right",
  up: "Jump",
  down: "Crouch",
  D: "Dash and dodge",
  L: "Light",
  M: "Medium",
  H: "Heavy",
  K: "Kick",
  S: "Skill",
  P: "Parry",
  T: "Throw",
  U: "Super",
  pause: "Pause"
};
const KEYS0 = {
    left: "ArrowLeft",
    right: "ArrowRight",
    up: "ArrowUp",
    down: "ArrowDown",
    D: "Space",
    L: "KeyX",
    M: "KeyC",
    H: "KeyV",
    K: "KeyZ",
    S: "KeyS",
    P: "KeyD",
    T: "KeyF",
    U: "KeyE",
    pause: "KeyP"
  },
  PADS0 = { D: 6, L: 2, M: 3, H: 1, K: 0, S: 7, P: 5, T: 4, U: 8, pause: 9 };
let mineK = { ...KEYS0 },
  mineP = { ...PADS0 },
  KEYS = {},
  lay = null;
const setKeys = () => {
  KEYS = {};
  for (const a in mineK) KEYS[mineK[a]] = a;
};
try {
  const s = JSON.parse(localStorage.getItem("duel-keys") || "{}"),
    take = (to, from, ok) => {
      const v = Object.keys(to).map(a => (from && ok(from[a]) ? from[a] : to[a]));
      if (new Set(v).size === v.length) Object.keys(to).forEach((a, i) => (to[a] = v[i]));
    };
  // the name of a key and nothing else: it is written in the menus as HTML
  take(mineK, s.k, v => typeof v === "string" && /^\w{1,24}$/.test(v));
  take(mineP, s.p, v => v >= 0 && v < 17);
} catch (e) {}
setKeys();
const saveKeys = () => {
  setKeys();
  tipsF = 0;
  for (const k in held) held[k] = false;
  try {
    localStorage.setItem("duel-keys", JSON.stringify({ k: mineK, p: mineP }));
  } catch (e) {}
};
// what is written on a key: the keyboard says it itself, or (Firefox, Safari) the letters of a French one
if (navigator.keyboard && navigator.keyboard.getLayoutMap)
  navigator.keyboard
    .getLayoutMap()
    .then(m => {
      lay = m;
      tipsF = 0;
    })
    .catch(() => {});
const AZ = { KeyZ: "W", KeyW: "Z", KeyQ: "A", KeyA: "Q", Semicolon: "M", KeyM: "," },
  NAMES = {
    Space: "Space",
    ArrowLeft: "←",
    ArrowRight: "→",
    ArrowUp: "↑",
    ArrowDown: "↓",
    ShiftLeft: "Shift",
    ShiftRight: "Right Shift",
    CapsLock: "Caps Lock",
    NumpadEnter: "Num Enter",
    NumpadAdd: "Num +",
    NumpadSubtract: "Num -",
    NumpadMultiply: "Num *",
    NumpadDivide: "Num /",
    NumpadDecimal: "Num ."
  },
  PADN = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "Back", "Start", "Left stick", "Right stick", "↑", "↓", "←", "→", "Home"];
const keyName = c => {
  const m = !NAMES[c] && lay && lay.get(c);
  return m ? m.toUpperCase() : NAMES[c] || (!lay && AZ[c]) || c.replace(/^(Key|Digit)/, "").replace(/^Numpad/, "Num ");
};
const kb = a =>
  touch
    ? { L: "Light", M: "Medium", H: "Heavy", K: "Kick", S: "Skill", P: "Parry", T: "Throw", U: "Super", D: "Dash" }[a]
    : keyName(mineK[a]);
const onKey = (a, on) => {
  if (on && !held[a] && !paused) press.push(a);
  held[a] = on;
};
const dirs = () => {
  const x = (held.right ? 1 : 0) - (held.left ? 1 : 0);
  return { x, down: !!held.down, up: !!held.up };
};
const had = (seq, w) => {
  let i = seq.length - 1,
    t = inT;
  for (let j = hist.length - 1; j >= 0 && i >= 0; j--) {
    if (t - hist[j].t > w && hist[j].e && t - hist[j].e > w) return false;
    if (hist[j].n === seq[i]) i--;
  }
  return i < 0;
};
const read = () => {
  const p = me,
    { x, down, up } = dirs(),
    n = 5 + x * p.f + (up ? 3 : down ? -3 : 0),
    l = hist[hist.length - 1];
  if (!l || l.n !== n) {
    if (l) l.e = inT;
    hist.push({ n, t: inT });
    if (hist.length > 24) hist.shift();
    if (n === 6 || n === 4) {
      if (lastTap.d === n && inT - lastTap.t < 0.24) {
        press.push(n === 6 ? "fd" : "bd");
        lastTap.d = 0;
      } else lastTap = { d: n, t: inT };
    }
    if (up && !(l && l.n > 6)) press.push("J");
  }
  const c = { dir: x, down, up, parry: held.P, hold: held },
    late = []; // one blow an image: those that went down with it come at the next ones
  for (const a of press) {
    if (c.cmd && rankOf(c.cmd) && "LMHKSU".includes(a)) {
      late.push(a);
      continue;
    }
    let m = null;
    if (a === "J") m = { id: "jump", dir: x };
    else if (a === "fd") m = { id: "dash" };
    else if (a === "bd") m = { id: "bdash" };
    else if (a === "D") m = { id: x === p.f || p.st === "move" ? "dash" : "bdash" };
    else if (a === "P") m = { id: "parry" };
    else if (a === "T") m = { id: "throw" };
    else if (a === "U") m = { id: "super" };
    else if (a === "S")
      m = { id: down ? (x === p.f && p.c.mv.sp50 ? "sp5" : "sp2") : x === p.f ? "sp3" : x === -p.f ? "sp4" : "sp1", s: 1, k: 1 };
    else if ("LMHK".includes(a)) {
      const s = { L: 0, M: 1, H: 2 }[a];
      if (s !== undefined && p.y === 0) {
        const cur = n;
        if (had([2, 6, 2, 6], 0.75)) m = { id: "super" };
        else if (cur !== 6 && had([6, 2, 3], 0.42)) m = { id: "sp2", s };
        else if (had([2, 3, 6], 0.36)) m = { id: "sp1", s };
        else if (had([2, 1, 4], 0.36)) m = { id: "sp3", s };
        else if (down && had([2, 5, 2], 0.36)) m = { id: "sp4", s };
        if (m) hist.length = 0;
      }
      if (!m) m = { id: a };
    }
    if (m) c.cmd = m;
  }
  press = late;
  return c;
};
const gamepad = () => navigator.getGamepads && [...navigator.getGamepads()].find(q => q && q.connected);
const pollPad = () => {
  const g = gamepad();
  if (!g) {
    // pulled out, or its battery dead: what it held is let go
    for (const k in gpOld)
      if (gpOld[k]) {
        gpOld[k] = false;
        if (k !== "pause") onKey(k, false);
      }
    return;
  }
  if (waitK) return;
  const b = i => g.buttons[i] && g.buttons[i].pressed,
    x = g.axes[0] || 0,
    y = g.axes[1] || 0,
    s = { left: b(14) || x < -0.5, right: b(15) || x > 0.5, up: b(12) || y < -0.6, down: b(13) || y > 0.5 };
  for (const a in mineP) s[a] = b(mineP[a]);
  // in a menu A chooses and B goes back, whatever they do in the fight
  s.yes = b(0);
  s.no = b(1);
  for (const k in s)
    if (s[k] !== !!gpOld[k]) {
      gpOld[k] = s[k];
      if (menuPad(k, s[k])) continue;
      if (k === "pause") {
        if (s[k]) GAMES.profil.esc();
      } else onKey(k, s[k]);
    }
};
// the touch controls: a stick on the left, eight buttons on the right
const pad = H_(
    "div",
    "pad",
    '<div class="stick"><i></i></div><div class="keys"><button data-a="P">Parry</button><button data-a="S">Skill</button><button data-a="U">Super</button><button data-a="T">Throw</button><button data-a="L">Light</button><button data-a="M">Medium</button><button data-a="H">Heavy</button><button data-a="K">Kick</button></div>',
    root
  ),
  sk = pad.querySelector(".stick"),
  knob = sk.firstChild;
const steer = e => {
  const r = sk.getBoundingClientRect(),
    x = (e.clientX - r.left - r.width / 2) / (r.width / 2),
    y = (e.clientY - r.top - r.height / 2) / (r.height / 2),
    l = Math.max(1, Math.hypot(x, y));
  knob.style.transform = `translate(${(x / l) * 34}px,${(y / l) * 34}px)`;
  const m = Math.hypot(x, y) > 0.28,
    a = Math.atan2(y, x);
  onKey("left", m && Math.abs(a) > 1.97);
  onKey("right", m && Math.abs(a) < 1.17);
  onKey("down", m && a > 0.42 && a < 2.72);
  onKey("up", m && a < -0.85 && a > -2.29);
};
sk.addEventListener("pointerdown", e => {
  e.preventDefault();
  e.stopPropagation();
  if (stick !== null) return;
  stick = e.pointerId;
  try {
    sk.setPointerCapture(stick);
  } catch (x) {}
  audio();
  steer(e);
});
sk.addEventListener("pointermove", e => {
  if (e.pointerId === stick) steer(e);
});
for (const n of ["pointerup", "pointercancel"])
  sk.addEventListener(n, e => {
    if (e.pointerId !== stick) return;
    stick = null;
    knob.style.transform = "";
    for (const k of ["left", "right", "up", "down"]) onKey(k, false);
  });
pad.querySelectorAll("button").forEach(b => {
  const a = b.dataset.a;
  b.addEventListener("pointerdown", e => {
    e.preventDefault();
    audio();
    b.classList.add("on");
    onKey(a, true);
  });
  for (const n of ["pointerup", "pointercancel", "pointerleave"])
    b.addEventListener(n, () => {
      b.classList.remove("on");
      onKey(a, false);
    });
});
addEventListener("blur", () => {
  for (const k in held) held[k] = false;
  if (opened) pause(true);
});
