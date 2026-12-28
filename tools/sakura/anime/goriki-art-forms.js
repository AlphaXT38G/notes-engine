// The outlines of the giant, read from his first drawing: his own art keeps his silhouette and his joints, never the look of it.
//   FORMS[piece] = the forms of a piece in their order, told instead of drawn: { P: points of the outline, M: its material
//   (goriki-kit.js C), fade }, { rope: line, r }, { lock: spine }; weapon: those of his club.
const at = n => require.resolve(n), KIT = at('./goriki-kit.js'), K = require(KIT), NAMES = ['body', 'hands', 'head', 'gear', 'front34'].map(n => at(`./goriki-${n}.js`));
const notes = [], tell = o => `§${notes.push(o) - 1}§`;
const spy = { ...K,
  solid: (P, M, o = {}) => tell({ P: o.raw ? P : K.S(P, o.k || 6), M, fade: o.fade, w: o.w ?? 8 }),
  rope: (P, r, M = K.C.ROPE) => tell({ rope: P, r, M }),
  lock: (P, M = K.C.MANE, o = {}) => tell({ lock: P, M, dark: o.dark }),
  vein: () => '' };
// his own modules, once more, with pens that only take notes; then everything back in its place
const was = NAMES.map(f => require.cache[f]), pens = require.cache[KIT].exports; let V;
NAMES.forEach(f => delete require.cache[f]); require.cache[KIT].exports = spy;
try { V = require(NAMES[4]); } finally { require.cache[KIT].exports = pens; NAMES.forEach((f, i) => { if (was[i]) require.cache[f] = was[i]; else delete require.cache[f]; }); }
const read = s => [...s.matchAll(/§(\d+)§/g)].map(m => notes[+m[1]]), FORMS = Object.fromEntries(Object.entries(V.parts()).map(([n, s]) => [n, read(s)]));
module.exports = { FORMS, weapon: read(V.weapon().svg) };
