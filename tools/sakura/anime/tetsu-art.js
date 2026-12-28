// Tetsu in his own art: a black and white seinen manga plate, one red (see tetsu-art-press.js for how it is printed). The same pieces, in the
// same rectangles as tetsu-front34.js, each drawn again: parts('night') -> { piece: svg }. The shapes are kept in o/tetsu/cache-art.
const fs = require('fs'), path = require('path'), { createHash } = require('crypto');
const base = require('./tetsu-front34.js'), M = require('./tetsu-model.js'), A = require('./tetsu-art-press.js'), C = require('./tetsu-art-cloth.js'), H = require('./tetsu-art-head.js'), { wear } = require('./tetsu-art-tattoo.js'), N = require('./tetsu-art-ink.js'), I = require('./ink.js'), { SPEC, RIG } = base, J = RIG.joints;
const DIR = path.join(__dirname, 'o/tetsu/cache-art'), read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
// what the shapes depend on: the model, how a form is seen and turned into ink (not how it is printed), what its materials are
const PRESS = read('tetsu-art-press.js'), SRC = read('tetsu-model.js') + PRESS.slice(PRESS.indexOf('// ---------- a solid'), PRESS.indexOf('// ---------- the print'));
const kept = (name, spec, mats, make) => { const key = createHash('md5').update(SRC + A.SCREEN + JSON.stringify([...new Set(mats)].map(m => A.MAT[m])) + JSON.stringify(spec, (k, v) => typeof v === 'function' ? String(v) : v)).digest('hex').slice(0, 12), file = path.join(DIR, name + '.json');
  if (fs.existsSync(file)) { const o = JSON.parse(fs.readFileSync(file, 'utf8')); if (o.key === key) return o.r; }
  const t = Date.now(), r = make(); fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(file, JSON.stringify({ key, r })); if (process.env.TALK) console.log(name, Date.now() - t, 'ms'); return r; };
const body = (name, more = {}) => { const s = { ...SPEC[name], step: 1.3, line: 9, ink: 6, crease: 4.5, ...more }, [f, ...a] = s.solid, G = M[f](...a); return kept(name, s, G.map(g => g.m), () => A.plate(A.march({ ...s, groups: G, shade: s.shade ? [M[s.shade]()] : [] }), s)); };
// which way the strokes go round each form
const LIMB = (x, y, z) => y * .94 + x * .16 + z * .30, TRUNK = (x, y, z) => y * .80 - Math.abs(x) * .45 + z * .28;
const HAND = { hatch: LIMB, pitch: 9, screen: 8, line: 8, ink: 5, up: .16 }, FOOT = { ...HAND, hatch: (x, y, z) => z * .9 + x * .3 + y * .3 }, FACE = { hatch: (x, y, z) => y * .9 - x * .4 + z * .2, pitch: 7, screen: 6, step: 1, line: 6.5, ink: 4.4, crease: 3, up: .12, mats: { skin: { dot: [.34, -.1, .18, .36], pen: [.14, -.36] } } };
const HOW = {
  chest: { hatch: TRUNK }, belly: { hatch: TRUNK }, back: { hatch: TRUNK }, neck: { hatch: (x, y, z) => y + z * .3 },
  armS: { hatch: LIMB }, armN: { hatch: LIMB, up: .08 }, foreS: { hatch: LIMB, pitch: 11 }, foreN: { hatch: LIMB, pitch: 11, up: .08 },
  shinL: { hatch: LIMB, pitch: 11 }, shinR: { hatch: LIMB, pitch: 11 },
  ...Object.fromEntries(['fist', 'open', 'grip'].flatMap(h => ['S', 'N'].map(k => [h + k, HAND]))), ...Object.fromEntries(['footL', 'footLToe', 'footR', 'footRToe'].map(n => [n, FOOT])), head: FACE, headShout: FACE,
};
const cloth = (name, s, o) => { const P = s.P, X = P.map(p => p[0]), Y = P.map(p => p[1]), a = Math.min(...X) - 14, b = Math.min(...Y) - 14, t = { line: 9, ink: 6, crease: 4.5, ...s, rect: [a, b, Math.max(...X) + 14 - a, Math.max(...Y) + 14 - b] }; return A.print(kept(name, t, [t.m], () => A.plate(A.relief(t), t)), { id: name, ...o }); };
const parts = (hour, only) => { const p = {}, want = n => !only || only.includes(n);
  Object.assign(p, C.pieces(cloth, J, M.TIE, want));
  // the tattoo is part of the paper: the light is printed over it as over the skin
  const worn = (n, R) => { const k = SPEC[n].tattoo; if (!k) return {}; const t = wear(k, SPEC[n]), skin = R.reg.skin ? R.reg.skin.map(P => I.chemin(P)).join('') : '', cut = (id, d, h, eo) => d ? `<clipPath id="${id}"><path d="${d}"${eo ? ' clip-rule="evenodd"' : ''}/></clipPath><g clip-path="url(#${id})">${h}</g>` : h, on = (h, i) => cut('ts' + i + n, skin, cut('tc' + i + n, t.clip, h), 1); return { under: on(t.ground, 'g'), mid: on(t.art, 'a') }; };
  for (const n in HOW) if (want(n)) { const R = body(n, HOW[n]); p[n] = A.print(R, { id: n, ...worn(n, R), ...(n === 'head' ? H.face('calm') : n === 'headShout' ? H.face('shout') : {}) }); }
  for (const [n, k] of [['headHurt', 'hurt'], ['headClosed', 'closed']]) if (want(n)) p[n] = A.print(body('head', FACE), { id: n, ...H.face(k) });
  Object.assign(p, H.hair());
  return p; };
module.exports = { parts, RIG };
