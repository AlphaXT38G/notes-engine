// What the sculpted pieces of a view look like: look(name, spec) -> svg. spec: { solid: [function of tetsu-model.js, ...its arguments],
// and what sculpt() wants }. Looking takes a second or two a piece, so the shapes are kept in o/tetsu/cache until the solid changes.
const fs = require('fs'), path = require('path'), { createHash } = require('crypto');
const K = require('./tetsu-sculpt.js'), M = require('./tetsu-model.js'), { NIGHT } = require('./tetsu-kit.js'), I = require('./ink.js'), { wear } = require('./tetsu-tattoo.js');
const DIR = path.join(__dirname, 'o/tetsu/cache'), src = fs.readFileSync(path.join(__dirname, 'tetsu-sculpt.js'), 'utf8'), model = fs.readFileSync(path.join(__dirname, 'tetsu-model.js'), 'utf8');
const STEP = +(process.env.STEP || 1.2);
const TONES = { skin: { hi: .968 }, band: { t: [.56, .06, -.34] }, iron: { hi: .93 }, red: { t: [.60, .10, -.28] }, rope: {} };
const PAL = { skin: NIGHT.SK, band: NIGHT.BA, iron: NIGHT.FE, red: NIGHT.PA, rope: NIGHT.RO, beads: NIGHT.BE, gold: NIGHT.AU, ink: '#1a1138' };
// what a solid is made of: its own code and that of the functions it calls
const code = n => { const seen = new Set(), go = f => { if (seen.has(f)) return ''; seen.add(f); const m = model.split(/\n(?=const )/).find(b => new RegExp('^const (\\w+ = .*, )?' + f + ' = ').test(b)) || ''; return m + [...new Set(m.match(/\b[a-zA-Z_]\w*\b/g) || [])].filter(w => new RegExp('\\nconst ' + w + ' = ').test(model)).map(go).join(''); }; return go(n); };
const shapes = (name, spec) => { const s = { step: STEP, line: 6.6, ink: 4.6, crease: 4, fold: .42, tones: TONES, ...spec }, [f, ...a] = s.solid, key = createHash('md5').update(src + code(f) + (s.shade ? code(s.shade) : '') + JSON.stringify(s) + String(s.mute || '')).digest('hex').slice(0, 12), file = path.join(DIR, name + '.json');
  if (fs.existsSync(file)) { const o = JSON.parse(fs.readFileSync(file, 'utf8')); if (o.key === key) return o.r; }
  const t = Date.now(), r = K.sculpt({ ...s, groups: M[f](...a), shade: s.shade ? [M[s.shade]()] : [] }); fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(file, JSON.stringify({ key, r })); if (process.env.TALK) console.log(name, Date.now() - t, 'ms'); return r; };
// ink under the skin: the tattoo, then the same light and shadows as the skin's, thin enough to let it show
let nb = 0;
const inked = (R, t) => { const id = 'tat' + (++nb), d = L => L.map(P => I.chemin(P)).join(''), r = R.mats.find(m => m.m === 'skin'), F = (L, c, op) => L && L.length ? `<path d="${d(L)}" fill="${c}" opacity="${op}" fill-rule="evenodd"/>` : '', skin = r.reg ? d(r.reg) : '';
  let h = `<g opacity=".94">${t.art}</g>` + F(r.lit, '#9fd0ff', .07) + F(r.co, '#160932', .4) + F(r.cn, '#10052a', .42) + F(r.hi, '#d8ecff', .1); if (t.clip) h = `<clipPath id="${id}a"><path d="${t.clip}"/></clipPath><g clip-path="url(#${id}a)">${h}</g>`; return skin ? `<clipPath id="${id}b"><path d="${skin}" clip-rule="evenodd"/></clipPath><g clip-path="url(#${id}b)">${h}</g>` : h; };
const look = (name, spec, o = {}) => { const R = shapes(name, spec); return K.inkwell(R, PAL, { id: name, ...o, under: (spec.tattoo ? inked(R, wear(spec.tattoo, spec)) : '') + (o.under || '') }); };
module.exports = { look, shapes, PAL };
