// The menus, played and looked at in a Chrome. ALL=1 lists what passed, ART=1 and DUEL_DIR as for every tool (page.mjs)
//   node menus.mjs [keys|end|pad|load]...     what they do: by the keyboard, at the pause and the end of a fight, by a gamepad,
//     and when the pictures are slow to come; none: all four
//   node menus.mjs fit [mouse|touch [1093x510...]]     the choice, his moves, the pause, the result in every window (FIT below),
//     only measured: nothing small, cut, or out of it
//   node menus.mjs sizes [desk|phone|up|667x375|...]...     what is seen at each size, with the fighters there are and with twelve,
//     with six places at least: can each text be read (4.5:1, 13 px), is each button wide enough for a finger (44 px),
//     is anything cut or out of the screen
//     none: the first three; the smallest phones: sizes 667x375 375x640. SHOT=o/x keeps the pictures: o/x-desk-menu.jpg...
// One line for each part, as rules.mjs. A run ends before 100 s: on a busy computer, it says which sizes are left.
import { open, sleep } from "../studies/cdp.mjs";
import { duel } from "./page.mjs";

const NAMED = { desk: [1280, 720], phone: [812, 375], up: [375, 812] },
  // screens and laptops (their browser takes some of the height), then tablets and phones, both ways
  FIT = {
    mouse: "1920x1080 2560x1300 1366x625 1280x560 1093x510 1024x490 900x600 800x600",
    touch: "768x1024 820x1180 1024x1366 1024x768 375x812 360x640 320x568 812x375 915x412 740x360 667x375 640x360 568x320"
  },
  { SHOT, ALL } = process.env,
  asked = process.argv.slice(2),
  seen = asked[0] === "sizes" || asked[0] === "fit";
process.env.MAXMS = process.env.MAXMS || "98000";
const b = await open({ w: 1280, h: 720 }),
  since = performance.now(), // the wait for a free browser does not count
  spent = () => performance.now() - since;

// ── what every part shares ──
let part = "",
  ok = [],
  KO = [],
  bad = 0;
const is = (what, got, wanted) => (got === wanted ? ok.push(what) : KO.push(`${what} (${got}, not ${wanted})`));
const tell = () => {
  console.log(part.padEnd(7), "OK", ok.length, "| KO", KO.length, KO.join(" ; "), "| errors", b.logs.join(" ").slice(0, 600));
  if (ALL) console.log(ok.join("\n"));
  bad += KO.length + b.logs.length;
  ok = [];
  KO = [];
  b.logs.length = 0;
};
// from here the game goes on when it is told to: nothing depends on how busy the computer is
const hold = () => b.ev("window.T0=1e4;window.requestAnimationFrame=()=>0;window.BOT2=()=>({dir:0})"),
  run = sec => b.ev(`for(let i=0;i<${sec * 60};i++)FIGHT.tick(T0+=1/60)`),
  draw = () => b.ev("FIGHT.draw(T0+=1/60);FIGHT.draw(T0+=1/60)"),
  until = (js, sec = 9) => b.ev(`for(let i=0;i<${sec * 60};i++){if(${js})return true;FIGHT.tick(T0+=1/60)}return false`),
  start = (mode = "vs") => b.ev(`FIGHT.start('ronin','kage',1,'${mode}')`),
  phase = () => b.ev("return DUEL().phase");
const CODES = {
    ArrowLeft: 37,
    ArrowUp: 38,
    ArrowRight: 39,
    ArrowDown: 40,
    Enter: 13,
    Escape: 27,
    Space: 32,
    KeyC: 67,
    KeyP: 80,
    KeyS: 83,
    Tab: 9
  },
  TEXTS = { Enter: "\r", Space: " " },
  // real keys, given to the browser: Enter and Space click what has the focus, as they do for a player
  press = async (code, held = 0) => {
    const key = {
      code,
      key: code === "Space" ? " " : code.replace(/^Key(.)/, (_, c) => c.toLowerCase()),
      windowsVirtualKeyCode: CODES[code]
    };
    await b.send("Input.dispatchKeyEvent", { type: "keyDown", ...key, ...(TEXTS[code] ? { text: TEXTS[code] } : {}) });
    for (let i = 0; i < held; i++) await b.send("Input.dispatchKeyEvent", { type: "keyDown", ...key, autoRepeat: true });
    await b.send("Input.dispatchKeyEvent", { type: "keyUp", ...key });
    await sleep(40);
  },
  presses = async (...codes) => {
    for (const c of codes) await press(c);
  };
const go = id => b.ev(`document.querySelector('[data-do=${id}]').click()`),
  text = sel => b.ev(`const e=document.querySelector('${sel}');return e?e.textContent:'nothing'`),
  // the title of what is open
  title = () =>
    b.ev("return (document.querySelector('.panel:not([hidden]) h2')||document.querySelector('.pick:not([hidden]) h2')).textContent"),
  shut = () => b.ev("return document.querySelector('.panel').hidden"),
  // what has the focus
  at = () =>
    b.ev("const a=document.activeElement,d=a.dataset;return a===document.body?'nothing':d.do||d.f||d.demo||a.className.trim()||a.id");

// ── what they do ──
const PICK = "Choose your fighter",
  FOE = "Against whom?",
  HIM = "THE RŌNIN";
const PARTS = {
  async keys() {
    is("the menu is not made again while the fighters arrive", await b.ev("return TRAY===document.querySelector('.tray')"), true);
    await press("ArrowRight");
    is("right: the next fighter", await at(), "tetsu");
    await press("ArrowLeft");
    is("left: back", await at(), "ronin");
    is("nor when one is chosen", await b.ev("return TRAY===document.querySelector('.tray')"), true);
    await press("ArrowDown");
    is("down: the main button", await at(), "foe");
    await press("ArrowRight");
    is("right: the next button", await at(), "tour");
    await presses("ArrowRight", "ArrowUp");
    is("up: the fighters", await at(), "ronin");
    await press("ArrowUp");
    is("up again: what is above them", await at(), "moves");
    await presses("ArrowDown", "ArrowDown", "Enter");
    is("Enter: the opponent", await title(), FOE);
    is("the focus is on him", await at(), "kage");
    await b.ev("document.querySelector('[data-at=ice]').click()");
    is("a place", await b.ev("return document.querySelector('.places [aria-pressed=true]').dataset.at"), "ice");
    await go("lv2");
    is("a level", await text(".lvs [aria-pressed=true]"), "Hard");
    await press("Escape");
    is("Escape: back to one's fighter", await title(), PICK);

    // more than eight stand on two rows (the same ones again: the pages, not the pictures, are looked at)
    await b.ev("window.THERE=FIGHT.ids.length;while(FIGHT.ids.length<12)FIGHT.ids.push(FIGHT.ids[FIGHT.ids.length-THERE])");
    await go("foe");
    await go("back");
    await press("ArrowDown");
    is(
      "down: the one under him",
      await b.ev("return FIGHT.ids.indexOf(document.querySelector('.sel').dataset.f)*2>=FIGHT.ids.length"),
      true
    );
    await press("ArrowUp");
    is("up: the one above", await b.ev("return document.querySelector('.sel').dataset.f"), "ronin");
    await b.ev("FIGHT.ids.length=THERE");
    await go("foe");
    await go("back");

    await go("moves");
    is("his moves", await title(), HIM);
    const said = "const p=document.querySelector('.panel');return ['role','aria-modal','aria-label'].map(n=>p.getAttribute(n)).join()";
    is("a dialog, with its name", await b.ev(said), "dialog,true," + HIM);
    is("the focus is on the sheet, not on a button", await at(), "sheet moves");
    await press("ArrowRight");
    is("an arrow does not close it", await title(), HIM);
    await press("ArrowDown");
    is("down: a skill", await at(), "sp1");
    await press("Enter");
    is("and he shows it", await until("DUEL().a.startsWith('move:sp1')", 1), true);
    await go("page2");
    await press("ArrowRight");
    is(
      "the focus stays in the sheet from page to page",
      await b.ev("return document.querySelector('.panel').contains(document.activeElement)"),
      true
    );
    await b.ev("document.querySelector('.panel .shut').focus()");
    const inside = "return document.querySelector('.panel').contains(document.activeElement)";
    for (const key of ["Tab", "Tab", "Tab"]) await press(key);
    is("Tab stays in the sheet", await b.ev(inside), true);
    await go("page1");
    await b.ev("document.querySelector('.panel .body').scrollTop=0;document.querySelector('.sheet').style.height='300px'");
    await press("ArrowDown", 12);
    is(
      "an arrow held down goes on",
      await b.ev("const e=document.querySelector('.panel .body');return e.scrollTop+e.clientHeight>e.scrollHeight-2&&e.scrollTop>70"),
      true
    );
    await press("Escape");
    is("Escape closes it", await title(), PICK);
    is("and does not leave the game", await b.ev("return LEFT"), 0);

    await go("keys");
    await b.ev("document.querySelector('[data-k=kL]').click()");
    await press("KeyP");
    is("a key changed, its old one given in exchange", (await text("[data-k=kL]")) + (await text("[data-k=kpause]")), "PX");
    await go("first");
    is("the first keys", await text("[data-k=kL]"), "X");
    await b.ev("document.querySelector('[data-k=kL]').click()");
    await go("first");
    await press("ArrowRight");
    is("the first keys again while one was waited for: it is not any more", await text("[data-k=kL]"), "X");
    await press("Escape");
    is("the keys are closed", await title(), PICK);
    // what the browser remembers is written in the page: the name of a key is taken, nothing else is
    await b.ev(`localStorage.setItem("duel-keys", JSON.stringify({ k: { L: "KeyG", U: "<img src=x onerror='TRAP=1'>" } }))`);
    await b.send("Page.navigate", { url: await b.ev("return location.href") });
    for (let i = 0; i < 150; i++) {
      await sleep(100);
      if (await b.ev("return !!(window.DUEL&&DUEL()&&DUEL().phase&&FIGHT.loaded)").catch(() => 0)) break;
    }
    await go("keys");
    is("a key remembered", (await text("[data-k=kL]")) + (await text("[data-k=kU]")), "GE");
    is("no page made out of a trapped one", await b.ev("return document.querySelectorAll('img[src=x]').length+(window.TRAP||0)"), 0);
    await b.ev("localStorage.removeItem('duel-keys')");
  },
  async end() {
    await start();
    await run(2.2);
    await press("Escape");
    is("Escape: the pause", await title(), "Pause");
    is("its focus on the sheet", await at(), "sheet small");
    await press("Space");
    is("a dash still under the thumb chooses nothing", await title(), "Pause");
    await presses("ArrowDown", "ArrowDown", "Enter");
    is("his moves", await title(), HIM);
    await press("Escape");
    is("back to the pause", await title(), "Pause");
    await press("Enter");
    is("Enter: the fight again", await shut(), true);
    is("nothing keeps the focus", await at(), "nothing");
    await presses("KeyP", "KeyP");
    is("P stops it and starts it again", await shut(), true);

    await start();
    await run(1.8);
    await b.ev("FIGHT.me.wins=2;FIGHT.him.hp=0;FIGHT.phase='ko'");
    is("the result", await until("DUEL().phase==='over'"), true);
    await go("again");
    is("a click that was meant for the fight chooses nothing", await phase(), "over");
    await press("Space");
    is("nor does Space", await phase(), "over");
    await sleep(450); // as long as it is deaf (menus.js)
    await go("moves");
    await press("Escape");
    is("back from his moves", await title(), "Victory");
    await press("Enter");
    // another place may have to come first: the button says so
    const waits = "return DUEL().phase==='intro'||document.querySelector('.panel [data-do=again]').textContent==='Loading…'";
    is("Enter: again, or the button says what it waits for", await b.ev(waits), true);
    for (let i = 0; i < 100 && (await phase()) !== "intro"; i++) await sleep(100);
    is("and the fight begins", await phase(), "intro");
  },
  async pad() {
    const button = async i => {
        for (const down of [1, 0]) {
          await b.ev(`PAD[${i}]=${down}`);
          await draw();
        }
      },
      [A, B, PAUSE, DOWN, RIGHT] = [0, 1, 9, 13, 15];
    await start();
    await run(2.2);
    await b.ev("window.PADON=1");
    await draw();
    await button(PAUSE);
    is("Start: the pause", await title(), "Pause");
    await button(PAUSE);
    is("Start: the fight again", await shut(), true);
    for (const i of [PAUSE, DOWN, DOWN]) await button(i);
    is("the cross goes down", await at(), "moves");
    await button(B);
    is("B: the fight again", await shut(), true);
    for (const i of [PAUSE, DOWN, DOWN, DOWN, DOWN, DOWN]) await button(i);
    is("down to another fighter", await at(), "other");
    await button(A);
    is("A: choosing", await title(), PICK);
    await button(RIGHT);
    is("right: the next fighter", await at(), "tetsu");
    await button(DOWN);
    await button(A);
    is("A: the opponent", await title(), FOE);
    await button(B);
    is("B: back", await title(), PICK);
    await button(B);
    is("B again does not leave the game", await b.ev("return LEFT"), 0);
    await go("keys");
    await b.ev("document.querySelector('[data-k=pL]').click()");
    // read by a clock of its own (keysPanel): held until it has been, however busy the computer is
    await b.ev("PAD[0]=1");
    for (let i = 0; i < 100 && /^Press/.test(await text("[data-k=pL]")); i++) await sleep(50);
    await b.ev("PAD[0]=0");
    await draw();
    is("a button changed, its old one given in exchange", (await text("[data-k=pL]")) + (await text("[data-k=pK]")), "AX");
    is("and it chose nothing by that", await b.ev("return document.querySelectorAll('.panel .on').length"), 0);
    await button(B);
    is("B closes the keys", await title(), PICK);
    await b.ev("PADON=0;localStorage.removeItem('duel-keys')");
  },
  // the pictures whose name says HOLD wait for LET: the player is quicker than the network
  async load() {
    const held = "HOLD=/nothing/;LET.splice(0).forEach(f=>f());",
      him = () => b.ev("return FIGHT.him.id"),
      loading = id => b.ev(`const e=document.querySelector('[data-do=${id}]');return e.disabled+' '+e.textContent`),
      come = async js => {
        for (let i = 0; i < 150 && !(await b.ev(`return !!(${js})`)); i++) await sleep(100);
        return b.ev(`return !!(${js})`);
      },
      source = `window.HOLD=/kage-/;window.LET=[];const D=HTMLImageElement.prototype.decode;
        HTMLImageElement.prototype.decode=function(){return D.call(this).then(()=>HOLD.test(this.src)&&new Promise(r=>LET.push(r)))}`,
      { identifier } = await b.send("Page.addScriptToEvaluateOnNewDocument", { source }),
      opened = duel(b);
    is("two of them have come: one can choose", await come("window.LET&&LET.length&&document.querySelector('.leaf:not(:disabled)')"), true);
    await b.ev("document.querySelector('[data-f=tetsu]').click()");
    is("the second one chosen: against one who is there", await him(), "ronin");
    await sleep(300);
    is("and the picture goes on", b.logs.length, 0);
    await go("tour");
    is("all of them asked for: the button says it waits", await loading("tour"), "true Loading…");
    await go("train");
    is("training asked for instead: it comes", await come("DUEL().phase!=='pick'&&document.querySelector('.training')"), true);
    await b.ev(held);
    await opened;
    await b.send("Page.removeScriptToEvaluateOnNewDocument", { identifier });
    await sleep(300);
    is("everybody has come: the training is not taken away", await b.ev("return !!document.querySelector('.training')"), true);

    await press("Escape");
    await go("other");
    await b.ev("HOLD=/arenas/;document.querySelector('.leaf[data-f=ronin]').click()");
    await go("train");
    await go("foe");
    await b.ev(held);
    await sleep(400);
    is("a training that was loading does not begin over the opponents", await phase(), "pick");
    await go("back");

    await go("tour");
    await come("DUEL().phase!=='pick'");
    const first = await him();
    await hold();
    await b.ev("FIGHT.me.wins=2;FIGHT.him.hp=0;FIGHT.phase='ko'");
    await until("DUEL().phase==='over'");
    await sleep(450);
    // the next place is another one, whatever comes out of the lot
    await b.ev("HOLD=/arenas/");
    await go("next");
    is("the next fight: its button says it waits", await loading("next"), "true Loading…");
    await go("moves");
    await press("Escape");
    await go("next");
    await b.ev(held);
    await come("DUEL().phase!=='over'");
    const next = `return FIGHT.ids.filter(i=>i!=='ronin')[1]`;
    is("asked for twice, it does not skip anybody", (await him()) + (first === (await him())), (await b.ev(next)) + false);
  }
};

// ── what is seen: these two run in the page ──
// each text and each button there: what is wrong with its place and its size, and where its colour is to be compared
const survey = touch => {
  const wrong = [],
    texts = [],
    fine = [],
    sheet = document.querySelector(".panel:not([hidden])");
  // under an open sheet, nothing is read
  for (const e of (sheet || document.querySelector("#fight")).querySelectorAll("*")) {
    const own = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()),
      button = e.tagName === "BUTTON",
      css = getComputedStyle(e),
      up = [];
    if ((!own.length && !button) || !e.getClientRects().length || css.visibility === "hidden") continue;
    for (let a = e; a; a = a.parentElement) up.push(a);
    if (up.reduce((o, a) => o * getComputedStyle(a).opacity, 1) < 0.9) continue;
    const before = wrong.length,
      name = (e.textContent.trim() || e.className).slice(0, 30),
      box = e.getBoundingClientRect(),
      body = e.closest(".body"), // what scrolls: more of it may be further down
      view = body ? body.getBoundingClientRect() : { top: 0, bottom: innerHeight };
    if (button && touch && (box.width < 43.5 || box.height < 43.5)) wrong.push(`small ${name} ${box.width | 0}x${box.height | 0}`);
    if (box.left < -1 || box.right > innerWidth + 1 || (!body && (box.top < -1 || box.bottom > innerHeight + 1))) wrong.push("out " + name);
    if (!own.length) {
      if (wrong.length === before) fine.push(name);
      continue;
    }
    // the name on a leaf may be smaller: that of the chosen one is written again, larger, beside his seal
    const size = parseFloat(css.fontSize);
    if (size < 13 && !e.closest(".leaf")) wrong.push(`tiny ${name} ${size}px`);
    const r = document.createRange();
    r.setStartBefore(own[0]);
    r.setEndAfter(own[own.length - 1]);
    const t = r.getBoundingClientRect();
    if (e.tagName === "H2" && t.height > 1.6 * size && new Set([...r.getClientRects()].map(l => Math.round(l.top))).size > 1)
      wrong.push("on two lines " + name);
    for (const a of up) {
      const edge = a.getBoundingClientRect();
      if ((a.tagName === "BUTTON" || getComputedStyle(a).overflowX !== "visible") && (t.left < edge.left - 1 || t.right > edge.right + 1)) {
        wrong.push("cut " + name);
        break;
      }
      if (a.tagName === "BUTTON" && (t.top < edge.top - 1 || t.bottom > edge.bottom + 1)) {
        wrong.push("cut (height) " + name);
        break;
      }
    }
    if (wrong.length === before) fine.push(name);
    if (t.top >= view.top && t.bottom <= view.bottom + 1) texts.push([name, css.color, t.left, t.top, t.width, t.height]);
  }
  return { wrong, texts, fine };
};
// the worst case: white in place of the game's picture and of the portraits, and no letters, only what is behind them
const BARE = `html,body,#fight .leaf{background:#fff!important}#sc,#ov,.leaf canvas{visibility:hidden!important}
  #fight *{color:transparent!important;text-shadow:none!important}`;
const contrast = async (png, texts) => {
  const i = new Image();
  i.src = "data:image/png;base64," + png;
  await i.decode();
  const c = Object.assign(document.createElement("canvas"), { width: i.width, height: i.height }),
    g = c.getContext("2d"),
    k = i.width / innerWidth,
    line = v => (v <= 10 ? v / 3294 : Math.pow((v / 255 + 0.055) / 1.055, 2.4)),
    light = (r, g, b) => 0.2126 * line(r) + 0.7152 * line(g) + 0.0722 * line(b) + 0.05;
  g.drawImage(i, 0, 0);
  const wrong = [];
  for (const [name, color, x, y, w, h] of texts) {
    const [r, v, b, a = 1] = color.match(/[\d.]+/g).map(Number),
      d = g.getImageData(x * k, y * k, Math.max(1, w * k), Math.max(1, h * k)).data,
      L = [];
    for (let j = 0; j < d.length; j += 4) {
      const back = light(d[j], d[j + 1], d[j + 2]),
        ink = light(...[r, v, b].map((n, q) => n * a + d[j + q] * (1 - a)));
      L.push(Math.max(back, ink) / Math.min(back, ink));
    }
    // a tenth is left out: the edge of a stroke of ink, the line of a frame
    const low = L.sort((p, q) => p - q)[(L.length / 10) | 0];
    if (low < 4.5) wrong.push(`pale ${name} ${low.toFixed(1)}:1`);
  }
  return wrong;
};
// what was seen so far is worth more than a bare WATCHDOG
const late = name => {
  if (spent() < process.env.MAXMS - 12e3) return;
  tell();
  console.log(`the computer is too busy: ${part} stopped before "${name}"`);
  process.exit(1);
};
const look = async (name, touch) => {
  late(name);
  // drawing the night takes longer than all the rest: only for a picture, and for the bars and the tips, which are written then
  if (SHOT || /words|training/.test(name)) await draw();
  if (SHOT) await b.shot(`${SHOT}-${part}-${name.replace(/ /g, "-")}.jpg`);
  const { wrong, texts, fine } = await b.ev(`return (${survey})(${touch})`);
  await b.ev(`const s=document.createElement('style');s.id='bare';s.textContent=${JSON.stringify(BARE)};document.head.append(s)`);
  const { data } = await b.send("Page.captureScreenshot", { format: "png", optimizeForSpeed: true });
  await b.ev("document.getElementById('bare').remove()");
  wrong.push(...(await b.ev(`return (${contrast})('${data}',${JSON.stringify(texts)})`)));
  await b.ev("LATER.splice(0).forEach(f=>f())");
  KO.push(...[...new Set(wrong)].map(w => `${name}: ${w}`));
  ok.push(...fine.map(w => `${name}: ${w}`));
};
// Nothing moves while it is looked at: no animation (a sheet still unrolling would be measured on its way), and what a word does later,
// such as fading, waits for the end of the look
const STILL = `const s=document.createElement('style');document.head.append(s);window.LATER=[];window.setTimeout=f=>LATER.push(f);
  s.textContent='#fight *,#fight *::before{animation:none!important;transition:none!important}'`;
let fingers; // whether the page now open is a phone's: it asks once, when it opens
// in the page: the strip of places with six of them at least, whatever there is today (the missing ones are made up, written as the
// menu writes them: strip(), sheets.js), each chosen in turn: a phone writes the name of the chosen one only, and it moves the others
const places = (survey, touch) => {
  const strip = document.querySelector(".places"),
    title = document.createRange(),
    wrong = [];
  for (const name of ["Banquet under the Lanterns", "Broken Bridge", "Paper Theatre"]) {
    if (strip.children.length > 6) break;
    const c = strip.firstElementChild.cloneNode(true);
    c.setAttribute("aria-label", name);
    c.querySelector("b").textContent = name;
    strip.insertBefore(c, strip.lastElementChild);
  }
  const all = [...strip.children],
    choose = e => all.forEach(o => o.setAttribute("aria-pressed", o === e)),
    known = survey(touch).wrong; // said by the look at the menu
  title.selectNodeContents(document.querySelector(".tray h2"));
  for (const e of all) {
    choose(e);
    const name = e.getAttribute("aria-label"),
      seen = survey(touch),
      box = strip.getBoundingClientRect(),
      t = title.getBoundingClientRect(),
      say = what => wrong.push(`${name} chosen: ${what}`);
    seen.wrong.filter(w => !known.includes(w)).forEach(say);
    if (!e.querySelector("b").getClientRects().length) say("its name is not written");
    if (all.some(o => o.getBoundingClientRect().right > box.right + 1.5)) say("wider than the strip");
    if (t.right > box.left && t.left < box.right && t.bottom > box.top && t.top < box.bottom) say("over the title");
  }
  // the look that follows is at the longest name
  choose(all.reduce((a, e) => (e.textContent.length > a.textContent.length ? e : a)));
  return { wrong, n: all.length };
};
const strip = async (name, touch) => {
  const { wrong, n } = await b.ev(`return (${places})(${survey},${touch})`);
  wrong.forEach(w => KO.push(`${name}: ${w}`));
  if (!wrong.length) ok.push(`${name}: ${n} places, each chosen in turn`);
};
// every window, only measured: the choice (with the fighters there are, then twelve), and his moves. Without a mouse, a finger needs 44 px
const fit = async (list, touch) => {
  const set = s => {
    const [width, height] = s.split("x").map(Number);
    return b.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: touch });
  };
  await b.send("Emulation.setTouchEmulationEnabled", { enabled: touch });
  await set(list[0]);
  await duel(b);
  await hold();
  await b.ev(STILL);
  const measure = async name => {
    late(name);
    if (SHOT) {
      await draw();
      await b.shot(`${SHOT}-${name.trim().replace(/ /g, "-")}.jpg`);
    }
    const { wrong, fine } = await b.ev(`return (${survey})(${touch})`);
    wrong.forEach(w => KO.push(`${name}: ${w}`));
    if (fine.length && !wrong.length) ok.push(name);
  };
  for (const s of list) {
    await set(s);
    for (const n of [0, 12]) {
      await b.ev(`const L=FIGHT.ids,n=window.THERE=L.length;while(L.length<${n})L.push(L[L.length-n])`);
      await go("foe");
      await strip(`${s} against ${n || "them"}`, touch);
      await measure(`${s} against ${n || "them"}`);
      await go("back");
      await measure(`${s} menu ${n || ""}`);
      await b.ev("FIGHT.ids.length=THERE");
    }
    await go("moves");
    await measure(s + " moves");
    // turned while it is open: Close stays on the sheet
    if (touch) await set(s.split("x").reverse().join("x"));
    const inside =
      "const [s,c]=['.sheet','.shut'].map(q=>document.querySelector(q).getBoundingClientRect());return c.left>=s.left&&c.right<=s.right";
    is(s + " moves, turned: Close is on the sheet", await b.ev(inside), true);
    await go("shut");
  }
  // the pause with the most to choose (training), and the result: opened once, then every window
  const windows = async name => {
    for (const s of list) {
      await set(s);
      await measure(`${s} ${name}`);
    }
  };
  await start("train");
  await run(2);
  await press("Escape");
  await windows("pause");
  await start();
  await run(2);
  await b.ev("FIGHT.me.wins=2;FIGHT.him.hp=0;FIGHT.phase='ko'");
  await until("DUEL().phase==='over'");
  await windows("result");
};
const size = async s => {
  const [w, h] = NAMED[s] || s.split("x").map(Number),
    touch = Math.min(w, h) < 500;
  await b.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: touch && SHOT ? 2 : 1, mobile: touch });
  await b.send("Emulation.setTouchEmulationEnabled", { enabled: touch });
  if (touch === fingers) {
    // the same page at another size: back to the choice
    await press("Escape");
    await go("other");
  } else {
    await duel(b);
    await hold();
    await b.ev(STILL);
    fingers = touch;
  }
  const see = name => look(name, touch);
  await see("menu");
  await go("foe");
  await see("against");
  await strip("against", touch);
  await go("back");
  await go("moves");
  await see("skills");
  await go("page1");
  await see("basics");
  await go("page2");
  await see("combos");
  await go("shut");
  if (!touch) {
    await go("keys");
    await see("keys");
    await go("shut");
  }
  await b.ev("const L=FIGHT.ids,n=window.THERE=L.length;while(L.length<12)L.push(L[L.length-n])");
  await go("foe");
  await strip("against twelve", touch);
  await see("against twelve");
  await go("back");
  await see("menu twelve");
  await b.ev("FIGHT.ids.length=THERE");

  await start();
  await see("round");
  // a name on two lines would push his bars under the others
  const level = "const [a,b]=[...document.querySelectorAll('.hp')].map(e=>e.getBoundingClientRect().top);return Math.abs(a-b)<1";
  is(`${s}: the two life bars are level`, await b.ev(level), true);
  await run(2);
  await b.ev(`FIGHT.me.ki=230;UI.word(FIGHT.me,'Perfect dodge','good');UI.combo(Object.assign(FIGHT.me,{combo:12,comboDmg:284}));
    UI.move(FIGHT.me,'Kazekiri');UI.word(FIGHT.him,'Guard broken','bad')`);
  await see("words");
  await press("Escape");
  await see("pause");
  await press("Escape");
  await b.ev("FIGHT.him.hp=1;FIGHT.me.wins=1;FIGHT.him.x=FIGHT.me.x+560");
  await press("KeyC");
  is("the last blow is asked for", await until("DUEL().phase==='finish'", 4), true);
  await see("last blow");
  for (let i = 0; i < 60 && (await phase()) !== "over"; i++) {
    await press("KeyS");
    await run(0.3);
  }
  is("the result comes", await phase(), "over");
  await see("result");
  await start("train");
  await run(2);
  await see("training begins");
  await see("training");
};

if (asked[0] === "fit") {
  for (part of asked[1] ? [asked[1]] : Object.keys(FIT)) {
    if (spent() > 45e3) {
      console.log("no time left for: node menus.mjs fit " + part);
      bad++;
      break;
    }
    await fit(asked[2] ? asked.slice(2) : FIT[part].split(" "), part === "touch");
    tell();
  }
} else if (seen) {
  const L = asked.length > 1 ? asked.slice(1) : Object.keys(NAMED);
  while (L.length) {
    part = L.shift();
    await size(part);
    tell();
    // a size may take 35 s on a busy computer: better to say what is left than to be cut in the middle of it
    if (L.length && spent() > 55e3) {
      console.log("no time left for: node menus.mjs sizes " + L.join(" "));
      bad++;
      break;
    }
  }
} else {
  // what the page tells the site (LEFT: it asked to leave), a gamepad made up, and the menu as it was when it opened
  const source = `window.LEFT=0;addEventListener('message',e=>{if(e.data&&e.data.duel==='leave')LEFT++});
    window.PAD={};navigator.getGamepads=()=>window.PADON?[{connected:true,axes:[0,0],
      buttons:Array.from({length:17},(_,i)=>({pressed:!!PAD[i]}))}]:[];
    const n=setInterval(()=>{window.TRAY=document.querySelector('.tray');if(TRAY)clearInterval(n)},20)`;
  await b.send("Page.addScriptToEvaluateOnNewDocument", { source });
  let there = false;
  for (part of asked.length ? asked : Object.keys(PARTS)) {
    // end and pad share a page; keys opens its own again, load leaves its own in the middle of a fight
    if (part !== "load" && !there) {
      await duel(b);
      await hold();
      // seven fighters, one row of leaves, however many there are today: the keys go down to the buttons
      await b.ev("FIGHT.ids.length=7");
    }
    there = part !== "load" && part !== "keys";
    await PARTS[part]();
    tell();
  }
}
await b.close();
process.exit(bad ? 1 : 0);
