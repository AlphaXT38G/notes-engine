// « Film d'animation » : outils du cellulo. Aplats nets découpés dans la silhouette, ombres de plis pointues, trait coloré à largeur variable, liseré de soleil.
// Géométries de base reprises de plume-traits.js (courbes, rubans, contour), sans aucune hachure.
const rnd = s => { let a = s * 9301 + 49297; return () => (a = (a * 9301 + 49297) % 233280) / 233280; };
// courbe douce par une liste de points (Catmull-Rom), k points par segment ; garde l'épaisseur en 3e valeur
const doux = (P, k = 10) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < k; j++) { const t = j / k, f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); o.push([f(0), f(1), Math.max(0, f(2) || 0)]); } } o.push(P[P.length - 1]); return o; };
const n = v => Math.round(v * 10) / 10, borne = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, sm = (a, b, v) => { const t = borne((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const h2 = (x, y, g) => { let k = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(g, 1442695041) | 0; k = Math.imul(k ^ k >>> 13, 1274126177); return ((k ^ k >>> 16) >>> 0) / 4294967295; };
const bruit = (g = 1) => (x, y = 0) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(h2(i, j, g), h2(i + 1, j, g), a), mix(h2(i, j + 1, g), h2(i + 1, j + 1, g), a), b); };
const cadre = P => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; P.forEach(p => { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); d = Math.max(d, p[1]); }); return [a, b, c, d]; };
const dedans = P => { const [a, b, c, d] = cadre(P); return (x, y) => { if (x < a || x > c || y < b || y > d) return false; let k = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const p = P[i], q = P[j]; if ((p[1] > y) !== (q[1] > y) && x < (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]) + p[0]) k = !k; } return k; }; };
// courbe fermée douce ; un 3e champ à 1 marque un angle vif
const souple = (P, k = 6) => { const o = [], L = P.length, coin = i => P[(i + L) % L][2]; for (let i = 0; i < L; i++) { const b = P[i], c = P[(i + 1) % L], a = coin(i) ? b : P[(i - 1 + L) % L], d = coin(i + 1) ? c : P[(i + 2) % L]; for (let j = 0; j < k; j++) { const t = j / k, f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); o.push([f(0), f(1)]); } } return o; };
// courbe ouverte douce, sans largeur
const lisse = (P, k = 8) => doux(P.map(p => [p[0], p[1], 1]), k).map(p => [p[0], p[1]]);
const chemin = (P, f = 1) => 'M' + P.map(p => n(p[0]) + ' ' + n(p[1])).join('L') + (f ? 'Z' : '');
// ruban brut : points [x, y, demi-largeur]
const corps = Q => { if (Q.length < 2) return ''; const A = [], B = []; for (let i = 0; i < Q.length; i++) { const p = Q[i], a = Q[i ? i - 1 : 0], b = Q[i < Q.length - 1 ? i + 1 : i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / d * p[2], y = (b[0] - a[0]) / d * p[2]; A.push([p[0] + x, p[1] + y]); B.push([p[0] - x, p[1] - y]); } return chemin(A.concat(B.reverse())); };
let G = 1;
// trait de pinceau : attaque, plein, sortie effilée
const trait = (P, w, o = {}) => { const Q = o.dur ? P : doux(P.map(p => [p[0], p[1], p[2] ?? 1]), o.k || 6), b = bruit(++G % 997), L = Q.length - 1; return corps(Q.map((p, i) => { const t = i / L, e = Math.min(1, (o.a ?? .1) + t * 4) * Math.min(1, (o.b ?? .05) + (1 - t) * 2.6); return [p[0], p[1], Math.max(.04 * w, w / 2 * e * (p[2] ?? 1) * (.88 + .24 * b(i * .4)))]; })); };
const aire = P => { let s = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; s += p[0] * q[1] - q[0] * p[1]; } return s; };
// contour : plein du côté de l'ombre (droite, bas), fin côté soleil
const contour = (P, w, o = {}) => { const L = P.length, lx = o.lx ?? .8, ly = o.ly ?? .6, b = bruit(++G % 997), sg = aire(P) > 0 ? 1 : -1; const R = []; for (let i = 0; i <= L; i++) { const p = P[i % L], a = P[(i - 1 + L) % L], c = P[(i + 1) % L], d = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, k = sg * (c[1] - a[1]) / d * lx - sg * (c[0] - a[0]) / d * ly; R.push([p[0], p[1], w / 2 * mix(o.min ?? .45, 1, sm(-.7, .8, k)) * (.85 + .3 * b(i * .2))]); } return corps(R); };
// liseré : ruban posé à l'intérieur du bord, seulement là où le bord regarde le soleil
const lisere = (P, w, o = {}) => { const L = P.length, lx = o.lx ?? -.9, ly = o.ly ?? -.42, s0 = o.seuil ?? .3, sg = aire(P) > 0 ? 1 : -1, bl = bruit(L % 89 + 3); let out = '', R = []; const fin = () => { if (R.length > 3) R[0][2] = R[R.length - 1][2] = .1; if (R.length > 3) out += corps(R); R = []; }; for (let i = 0; i <= L; i++) { const p = P[i % L], a = P[(i - 1 + L) % L], c = P[(i + 1) % L], d = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = sg * (c[1] - a[1]) / d, ny = -sg * (c[0] - a[0]) / d, k = nx * lx + ny * ly, e = w / 2 * borne((k - s0) / (1 - s0) * 1.5) * (.55 + .75 * bl(i * .09)); if (e < .12 * w / 2) { fin(); continue; } R.push([p[0] - nx * (e + (o.dec ?? 1.4)), p[1] - ny * (e + (o.dec ?? 1.4)), e]); } fin(); return out; };
// ombre d'un pli : langue pointue collée à la ligne du pli. c = 1 : à droite de la ligne qui descend. o.ouvert : elle s'élargit jusqu'au bout.
const langue = (P, l, o = {}) => { const Q = lisse(P, 8), L = Q.length - 1, c = o.c ?? 1, pic = o.pic ?? .42, B = Q.map((p, i) => { const t = i / L, a = Q[Math.max(0, i - 1)], b = Q[Math.min(L, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = l * (o.ouvert ? Math.pow(t, o.e ?? .8) : t < pic ? Math.pow(t / pic, 1.15) : Math.pow((1 - t) / (1 - pic), .85)) * (1 + .1 * Math.sin(t * 9 + l)); return [p[0] + (b[1] - a[1]) / d * c * e, p[1] - (b[0] - a[0]) / d * c * e]; }); return chemin(Q.concat(B.reverse())); };
const F = (d, c, op = 1, x = '') => d ? `<path d="${d}" fill="${c}"${op < 1 ? ` opacity="${op}"` : ''} ${x}/>` : '';
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const melange = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(mix(v, B[i], t)).toString(16).padStart(2, '0')).join(''); };
let nb = 0;
// une pièce de cellulo : silhouette, puis lumières, motifs, ombres, ombres profondes, traits intérieurs, liseré ; le contour passe par-dessus.
const cel = (P, o) => {
  const d = chemin(P), id = 'anime-c' + (++nb), j = a => Array.isArray(a) ? a.join('') : a || '';
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path class="b" d="${d}" fill="${o.c}"/>` + F(j(o.jour), o.cj || '#fff') + (o.motif || '') + F(j(o.ombre), o.co || '#222', o.oo ?? .86) + F(j(o.noir), o.cn || o.co, o.on ?? .8) + (o.dessus || '')
    + F(j(o.traits), o.t || '#2b1a38') + (o.lis ? F(lisere(P, o.lis, o.lo), o.cl || '#ffd98c') : '') + '</g>' + (o.w === 0 ? '' : F(contour(P, o.w || 6, { min: o.min }), o.t || '#2b1a38'));
};
const deg = (id, x1, y1, x2, y2, S) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${S.map(([o, c, p]) => `<stop offset="${o}" stop-color="${c}"${p != null ? ` stop-opacity="${p}"` : ''}/>`).join('')}</linearGradient>`;

// ---------- fleur de cerisier en volume : cinq pétales échancrés, tournés dans l'espace, peints en cellulo
const DEMI = [[.02, .03], [.14, .075], [.32, .2], [.52, .335], [.72, .4], [.88, .345], [.985, .2], [1.0, .1], [.885, 0]];
const petale3 = (R, ph, ax, ay, o = {}) => { const c = o.coupe ?? .3, ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay), cp = Math.cos(ph), sp = Math.sin(ph), la = o.la ?? 1; return (r, v) => { v *= la; const x = r * cp - v * sp, y = r * sp + v * cp, z = c * r * r - v * v * (o.creux ?? .55) + (o.onde ? o.onde * Math.sin(r * 7 + v * 6) * .06 : 0), y1 = y * ca - z * sa, z1 = y * sa + z * ca; return [(x * cb + z1 * sb) * R, y1 * R, (-x * sb + z1 * cb) * R]; }; };
const ROSE = { b: '#ffe4e6', l: '#ffc9da', m: '#ffb0cf', o: '#f07fb0', n: '#c65a97', p: '#b04a86', t: '#8e2f64', c: '#d8327e', or: '#ffd873' };
const bordP = (f, T, k = 3) => souple([...DEMI.map((p, i) => [...T(f(p[0], p[1])), i === 8 ? 1 : 0]), ...DEMI.slice(0, -1).reverse().map(p => T(f(p[0], -p[1])))], k);
const fleur = (x, y, R, o = {}) => {
  const C = o.C || ROSE, r = rnd(o.g || 1), ax = o.ax || 0, ay = o.ay || 0, rot = o.rot || 0, w = o.w ?? 1, t0 = o.ton || 0, T = p => [x + p[0], y + p[1]], dos = o.dos, S = [];
  for (let k = 0; k < 5; k++) { const f = petale3(R * (.94 + r() * .12), rot + k * 1.2566 + (r() - .5) * .12, ax, ay, { la: 1.02 + r() * .14, onde: r() - .5, coupe: (o.coupe ?? .3) * (dos ? -1 : 1), creux: dos ? -.4 : .55 }); S.push([f(.6, 0)[2], f, f(.7, 0)]); }
  S.sort((a, b) => a[0] - b[0]); let h = '';
  S.forEach(([, f, c], i) => {
    const B = bordP(f, T), lum = t0 + (c[0] * .55 + c[1] * .5) / R * .55, rang = lum > .42 ? 2 : lum > .1 ? 1 : 0, cc = [C.l, C.m, C.o][rang], co = [C.m, C.o, C.n][rang], cb = [C.b, C.l, C.m][rang];
    // côté du pétale tourné vers la droite et le bas : c'est lui qui prend l'ombre
    const A = f(.6, .3), Z = f(.6, -.3), z = (A[0] - Z[0]) * .8 + (A[1] - Z[1]) * .6 > 0 ? 1 : -1, om = souple([[...T(f(.0, 0)), 1], ...DEMI.slice(1, 7).map(p => T(f(p[0], p[1] * z * 1.04))), [...T(f(.93, z * .13)), 1], T(f(.72, z * .19)), T(f(.5, z * .06)), T(f(.42, -z * .06))], 3);
    const cl = souple([[...T(f(.95, -z * .2)), 1], T(f(.8, -z * .335)), T(f(.58, -z * .32)), [...T(f(.4, -z * .2)), 1], T(f(.6, -z * .2)), T(f(.8, -z * .2))], 3);
    const id = 'anime-c' + (++nb);
    h += `<clipPath id="${id}"><path d="${chemin(B)}"/></clipPath><g clip-path="url(#${id})">` + F(chemin(B), cc) + F(chemin(cl), cb) + F(chemin(om), co) + (dos ? '' : F(chemin(souple([[...T(f(0, .1)), 1], T(f(.2, .11)), [...T(f(.5, .03)), 1], T(f(.27, 0)), [...T(f(.47, -.05)), 1], T(f(.2, -.12)), [...T(f(0, -.1)), 1]], 3)), C.c, .82))
      + (R > 11 ? F(corps([[...T(f(.34, .02)), w * .3], [...T(f(.6, .015)), w * .26], [...T(f(.8, .0)), w * .06]]) + corps([[...T(f(.36, z * .1)), w * .26], [...T(f(.56, z * .17)), w * .2], [...T(f(.72, z * .2)), w * .05]]), C.o, .75) : '') + '</g>' + F(contour(B, w * 1.15, { min: .5 }), C.t);
  });
  if (dos) { const c0 = petale3(R, rot + .6, ax, ay, { coupe: -.2 }), s = []; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, q = k % 2 ? .13 : .34; s.push([...T(c0(Math.cos(a) * q, Math.sin(a) * q)), k % 2 ? 0 : 1]); } const E = souple(s, 3); h += F(chemin(E), '#a5355f') + F(contour(E, w), '#6b1f45'); }
  else { const c0 = petale3(R, rot, ax, ay, { coupe: 1 }), q = R < 11 ? 7 : R < 20 ? 10 : 16, ctr = T(c0(.02, 0)); let fil = '', an = ''; for (let i = 0; i < q; i++) { const a = i / q * 6.283 + r() * .3, l = .24 + r() * .2, g = petale3(R, a, ax, ay, { coupe: 1.5 }), p = T(g(l, 0)), m = T(g(l * .55, .02)); fil += corps([[...ctr, w * .22], [...m, w * .24], [...p, w * .2]]); an += `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${n(w * (R > 20 ? .62 : .82))}"/>`; }
    h += F(fil, '#fff0ea', .95) + `<g fill="${C.or}" stroke="#a8622f" stroke-width="${n(w * .28)}">${an}</g>` + `<circle cx="${n(ctr[0])}" cy="${n(ctr[1])}" r="${n(R * .075)}" fill="#f3e27a"/>`; }
  return h;
};
const petale = (x, y, R, o = {}) => { const C = o.C || ROSE, f = petale3(R, o.rot || 0, o.ax || 0, o.ay || 0, { coupe: o.coupe ?? .5, la: 1.12 }), T = p => [x + p[0], y + p[1]], B = bordP(f, T), A = f(.6, .3), Z = f(.6, -.3), z = (A[0] - Z[0]) * .8 + (A[1] - Z[1]) * .6 > 0 ? 1 : -1, w = o.w ?? 1, om = souple([[...T(f(0, 0)), 1], ...DEMI.slice(1, 7).map(p => T(f(p[0], p[1] * z * 1.05))), [...T(f(.93, z * .13)), 1], T(f(.7, z * .16)), T(f(.45, z * .02))], 3), id = 'anime-c' + (++nb);
  return `<clipPath id="${id}"><path d="${chemin(B)}"/></clipPath><g clip-path="url(#${id})">` + F(chemin(B), o.nuit ? C.o : C.l) + F(chemin(om), o.nuit ? C.p : C.o) + F(corps([[...T(f(.02, 0)), w * 1.6], [...T(f(.25, 0)), w * .9], [...T(f(.5, 0)), w * .1]]), C.c, .7) + '</g>' + F(contour(B, w * 1.1, { min: .5 }), C.t); };
module.exports = { rnd, doux, n, borne, mix, sm, bruit, cadre, dedans, souple, lisse, chemin, corps, trait, contour, lisere, langue, cel, F, deg, melange, fleur, petale, petale3, ROSE, aire };
