// The game without a browser: the page, the pictures and the graphics card are stand-ins that answer anything, so only the rules run
// (about a millisecond an image, where a Chrome needs ten, and nothing to wait for). What is drawn is NOT checked here.
//   const w = await bare(); w.FIGHT..., w.DUEL(), await w.run("code in the page")
// The page is node itself: its globals become the window's (in a sandbox of its own, every `Math` would cost ten times more). So: one game for one node.
// The page offers window.INNER too: what the rules keep to themselves (phase, timer, traps...), for a check that needs it.
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
// an object that has every property and every method, and gives itself back
const anything = () => {
  const own = {},
    image = (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    known = {
      createImageData: () => image,
      getImageData: () => (x, y, w, h) => image(w, h),
      measureText: () => () => ({ width: 10 }),
      getShaderParameter: () => () => true,
      getProgramParameter: () => () => true,
      getExtension: () => () => null
    },
    it = new Proxy(function () {}, {
      get: (_, k) =>
        k === Symbol.toPrimitive
          ? () => 1
          : k === Symbol.iterator
            ? function* () {}
            : k === "then"
              ? undefined
              : k in own
                ? own[k]
                : k in known
                  ? known[k]()
                  : it,
      set: (_, k, v) => ((own[k] = v), true),
      has: () => true,
      apply: () => it,
      construct: () => it
    });
  return it;
};
// every element made, for the checks that ask the page for one (".l .word": the box of that class, then what is found in it)
const made = [],
  inPage = s => {
    const [box, ...rest] = s.split(" "),
      e = made.find(e => (" " + e.className + " ").includes(" " + box.slice(1) + " "));
    return e && rest.length ? e.querySelector(rest.join(" ")) : e || new Element();
  };
class Element {
  constructor(tag = "div") {
    this.tagName = tag.toUpperCase();
    this.style = {};
    this.dataset = {};
    this.children = [];
    this.hidden = false;
    this.width = 300;
    this.height = 150;
    this.offsetWidth = 100;
    this.found = {};
    this.heard = {};
    const names = new Set();
    this.classList = {
      add: c => names.add(c),
      remove: c => names.delete(c),
      toggle: (c, on = !names.has(c)) => (on ? names.add(c) : names.delete(c)),
      contains: c => names.has(c)
    };
  }
  getContext() {
    return this.context || (this.context = anything());
  }
  append(...L) {
    for (const e of L) if (e instanceof Element) this.children.push(e);
  }
  addEventListener(n, f) {
    (this.heard[n] = this.heard[n] || []).push(f);
  }
  click() {
    if (this.onclick) this.onclick({ target: this, preventDefault() {} });
    for (const f of this.heard.click || []) f({ target: this, preventDefault() {} });
  }
  setAttribute() {}
  removeAttribute() {}
  focus() {}
  blur() {}
  remove() {}
  contains() {
    return false;
  }
  insertBefore(e) {
    this.append(e);
    return e;
  }
  removeChild(e) {
    this.children = this.children.filter(c => c !== e);
    return e;
  }
  closest() {
    return null;
  }
  setPointerCapture() {}
  getBoundingClientRect() {
    return { left: 0, top: 0, width: 100, height: 100 };
  }
  set innerHTML(v) {
    this.html = v;
    this.text = undefined;
    this.children = [];
    this.found = {};
  }
  get innerHTML() {
    return this.html || "";
  }
  set textContent(v) {
    this.text = v;
  }
  get textContent() {
    return this.text !== undefined ? this.text : this.html || "";
  }
  get firstChild() {
    return this.children[0] || (this.children[0] = new Element());
  }
  get firstElementChild() {
    return this.firstChild;
  }
  // whatever is looked for is found, and stays the same (but what closes a list: there is none open, or a pause would never end)
  querySelector(s) {
    if (/data-shut/.test(s)) return null;
    return this.found[s] || (this.found[s] = new Element());
  }
  querySelectorAll(s) {
    const n = s === "i" ? 3 : /wins/.test(s) ? 2 : 0; // (the energy, the rounds: hud.js)
    return this.found["*" + s] || (this.found["*" + s] = Array.from({ length: n }, () => new Element()));
  }
}
class Picture extends Element {
  constructor() {
    super("img");
    this.width = this.height = this.naturalWidth = this.naturalHeight = 2048;
  }
  decode() {
    return Promise.resolve();
  }
}
const INNER = `INNER:{get phase(){return phase},get paused(){return paused},pause,held,get timer(){return timer},set timer(v){timer=v},
 get hs(){return hs},set hs(v){hs=v},get cine(){return cine},get clk(){return clk},get STAND(){return STAND},get round(){return round},
 get drill(){return drill},set drill(v){drill=v},CH,SCENES,land,gapOf,danger,stand_,
 get place(){return place},set place(v){place=v},placeT,placing,begin4,toPick,PICK,choosePlace,setArt,looks},`;

export const bare = async ({ js = process.env.DUEL_DIR ? resolve(process.env.DUEL_DIR, "duel.js") : undefined, pads = [] } = {}) => {
  const heard = {},
    kept = {},
    byId = {},
    w = globalThis,
    on = (n, f) => (heard[n] = heard[n] || []).push(f),
    doc = {
      body: new Element("body"),
      documentElement: new Element("html"),
      hidden: false,
      createElement: t => {
        const e = new Element(t);
        made.push(e);
        return e;
      },
      getElementById: i => byId[i] || (byId[i] = new Element("canvas")),
      querySelector: inPage,
      querySelectorAll: () => [],
      addEventListener: on
    };
  const page = {
    document: doc,
    Image: Picture,
    Path2D: class {},
    innerWidth: 1200,
    innerHeight: 700,
    devicePixelRatio: 1,
    location: { hash: "", search: "", pathname: "/" },
    localStorage: { getItem: k => (k in kept ? kept[k] : null), setItem: (k, v) => (kept[k] = String(v)) },
    navigator: { getGamepads: () => pads, userAgent: "bare" },
    matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
    addEventListener: on,
    removeEventListener() {},
    dispatchEvent: e => {
      for (const f of heard[e.type] || []) f(e);
      return true;
    },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    getComputedStyle: () => ({}),
    Event: class {
      constructor(t) {
        this.type = t;
      }
    },
    KeyboardEvent: class {
      constructor(t, o) {
        Object.assign(this, o, { type: t, target: doc.body });
      }
      preventDefault() {}
    }
  };
  // (some of them are read only in node)
  for (const k in page) Object.defineProperty(w, k, { value: page[k], writable: true, configurable: true });
  doc.body.dispatchEvent = e => w.dispatchEvent(e);
  w.window = w.self = w.parent = w;
  let src = readFileSync(js || resolve(here, "../../../notes_engine/site/duel/duel.js"), "utf8");
  const hook = "tick: t => update(1 / 60, t),";
  if (!src.includes(hook)) throw new Error("the game's api has changed: " + hook);
  src = src.replace(hook, hook + INNER);
  vm.runInThisContext(src, { filename: "duel.js" });
  for (let i = 0; i < 600 && !(w.DUEL && w.DUEL() && w.FIGHT.loaded); i++) await new Promise(r => setTimeout(r, 10));
  if (!(w.FIGHT && w.FIGHT.loaded)) throw new Error("the game did not load");
  w.INNER = w.FIGHT.INNER;
  w.run = code => vm.runInThisContext(`(async()=>{${code}\n})()`);
  return w;
};
