// The land of the sakura screen: the sky, the snowy volcano and the ridges, the wooded valley in three
// depths, the rock and its pagoda, the grassy slope on the left. Flat tones, plum lines, no texture; the
// air lightens with distance by day, and turns violet by night, when the moon (top left) and the lamps light it.
//   layers(night) gives every picture (see layers.js). Coordinates: those of the first sketch (frame "back"), or the box's.
const { rnd, n, borne, mix, sm, bruit, cadre, souple, lisse, chemin, corps, trait, contour, cel, F, deg, melange, fleur, petale } = require('./ink');
const { cherry, conifer, wood, boule, NEEDLES } = require('./trees'), { pagoda, lantern, glow } = require('./pagoda'), { tuft, fringe, DAY: GRASS, NIGHT: GRASS_N } = require('./knoll');

// ── Colours: every family has its own by day and by night ──
const DAY = {
  sky: [[0, '#4a93b2'], [.2, '#62aabd'], [.33, '#86c4c6'], [.45, '#b6decf'], [.55, '#e6e8b8'], [.64, '#fbe4a8'], [.8, '#f8dcbc'], [1, '#f6dcc6']],
  cloud: { o: '#b9b6dc', m: '#e3d3e0', l: '#fff0d8', h: '#fffcf0' }, cirrus: '#fff6e0', air: '#ecd3c0', haze: '#f9e3c6', haze2: '#f6e2cc',
  vol: { n: '#fff4dc', o: '#a5bde6', o2: '#8fabdc', e: '#7f9bd0', k: '#7f97cb', r1: '#8fa6cf', r2: '#a9bcd0', r3: '#e9dfb4', s1: '#6d86b8', s2: '#8aa5bd', s3: '#dcd8b2', t: '#fffdf0' },
  ridges: [
    { l: '#dfe3c4', m: '#c3d8c8', o: '#a7ccc9', f: '#f5efcd', air: '#f3e6b8' }, { l: '#dcdcae', m: '#b0cbb4', o: '#83b3b1', f: '#fbf2c6', air: '#f4e2b4' },
    { l: '#d3cf98', m: '#9bbd9c', o: '#679f9d', f: '#fff3bf', air: '#f6dfbb' }, { l: '#c0c37d', m: '#86ab80', o: '#4f8c85', f: '#fff0b4', air: '#f8dcc4' }],
  rock: { h: '#f3d6b4', l: '#cfae9f', m: '#a68c9c', o: '#6f6590', n: '#484272', t: '#3d2c52', d: '#8b80ae', i: '#fff0cf' },
  turf: { h: '#d3dc6e', l: '#cdd766', c: '#a9c14a', m: '#86a83d', o: '#5c8a35', n: '#4f8238' },
  woodsAir: '#bcd3c6', ink: '#3d2c52',
};
const NIGHT = {
  cloud: { o: '#40397f', m: '#6458a6', l: '#a598dc', h: '#ece2ff' }, cirrus: '#b9aeea', air: '#5b4a94', haze: '#6e559c', haze2: '#7a5fa6',
  vol: { n: '#d3d2fb', o: '#7c80cc', o2: '#6468b8', e: '#5a5eb0', k: '#474a98', r1: '#4b4c98', r2: '#54509a', r3: '#6a559c', s1: '#363782', s2: '#443f8a', s3: '#614f98', t: '#f4f0ff' },
  ridges: [
    { l: '#7f74bc', m: '#6f64ae', o: '#5f559f', f: '#b7afe8', air: '#6f569c' }, { l: '#766cb8', m: '#6056a4', o: '#4d4590', f: '#c0baf0', air: '#6a529a' },
    { l: '#6a64b0', m: '#514b98', o: '#3e3a82', f: '#c6ccff', air: '#624d98' }, { l: '#5b5aa4', m: '#434488', o: '#302f70', f: '#c6ccff', air: '#5b4892' }],
  rock: { h: '#b3b0f0', l: '#7f79c4', m: '#5f589f', o: '#38336f', n: '#241f54', t: '#1a1138', d: '#4b4588', i: '#d6d8ff' },
  turf: { h: GRASS_N.h, l: GRASS_N.l, c: GRASS_N.c, m: GRASS_N.m, o: GRASS_N.o, n: GRASS_N.s1 },
  woodsAir: '#5e509c', ink: '#1a1138',
};
let P = DAY, night = false, ids = 0;
const uid = k => 'la' + k + (++ids);
const box = (x, y, w, h) => `x="${x}" y="${y}" width="${w}" height="${h}"`;

// ── Clouds: a lilac base, then balls from back to front, each with a crisp lit edge and a cold underside ──
const cloud = (x, y, l, h, g, o = {}) => {
  const r = rnd(g), B = [], N = Math.max(o.n || 0, Math.round(l / h / .3 / (o.r || 1))), id = uid('cl'), C = { ...P.cloud, ...o.c }, prof = u => Math.pow(Math.max(0, 1 - Math.abs(2 * u - 1) ** (o.p || 1.7)), .75) * (.72 + .28 * Math.sin(u * 9 + g));
  for (let i = 0; i < N; i++) { const u = (i + .5) / N, H = prof(u) * h; for (let j = 0; j < 3; j++) { const v = [1, .58, .22][j] * (.9 + r() * .16) * (o.r ? .72 + r() * .3 : 1), R = h * mix(.30, .17, v) * (.8 + r() * .5) * (o.r || 1); B.push([x + (u - .5) * l + (r() - .5) * l / N, y - H * v + R * .55, R, v]); } }
  B.sort((a, b) => b[3] - a[3]); let s = '';
  const bas = [[x - l * .54, y], ...[...Array(20)].map((_, i) => [x + (i / 19 - .5) * l, y - prof(i / 19) * h * .55]), [x + l * .54, y], [x + l * .3, y + h * .07], [x, y + h * .03], [x - l * .3, y + h * .08]];
  s += F(chemin(bas), C.o);
  B.forEach(([a, b, R, v], i) => { const u = (a - x) / l, L = borne(.62 + v * .55 - (u + .5) * .55 + (r() - .5) * .22), G = g * 40 + i, lo = R * .3, hi = R * .75; s += F(chemin(boule(a, b, R * 1.12, R, G, lo, hi)), C.o); if (L > .22) s += F(chemin(boule(a - R * .1, b - R * .13, R * .98, R * .84, G + 1, lo, hi)), C.m); if (L > .42) s += F(chemin(boule(a - R * .2, b - R * .25, R * .84, R * .66, G + 2, lo, hi)), C.l); if (L > .72) s += F(chemin(boule(a - R * .32, b - R * .42, R * .58, R * .4, G + 3, lo * .8, hi * .8)), C.h); });
  // strokes that thin out its foot
  for (let i = 0; i < 7; i++) { const a = x + (r() - .5) * l * .95, w = l * (.08 + r() * .16); s += F(corps(lisse([[a - w, y - 1 + r() * 4], [a, y + 1 + r() * 3], [a + w, y + r() * 4]]).map((p, k, A) => [...p, h * .035 * Math.sin(k / (A.length - 1) * 3.14)])), i % 2 ? C.o : C.m); }
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${n(y - h * .38)}" x2="0" y2="${n(y + h * .02)}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${id}m" maskUnits="userSpaceOnUse" x="${x - l}" y="${y - h * 2}" width="${2 * l}" height="${h * 3}"><rect x="${x - l}" y="${y - h * 2}" width="${2 * l}" height="${h * 3}" fill="url(#${id})"/></mask><g mask="url(#${id}m)"${o.op ? ` opacity="${o.op}"` : ''}>${s}</g>`;
};
const cirrus = (L, w, op) => { const r = rnd(Math.round(L[0][0] + L[0][1] * 7 + 900)), Q = lisse(L, 10), m = Q.length; let s = ''; for (let k = 0; k < 5; k++) { const a = r() * .45, b = a + .35 + r() * (.65 - a), d = (k - 2) * w * 1.15 + (r() - .5) * w, z = w * (.3 + r() * .5), A = Q.slice(Math.floor(a * m), Math.max(Math.floor(a * m) + 5, Math.ceil(b * m))); s += corps(A.map((p, i) => { const t = i / (A.length - 1); return [p[0], p[1] + d * (1 - .5 * t), z * Math.pow(Math.sin(3.1416 * Math.pow(t, .7)), .8) + .05]; })); } return F(s, P.cirrus, op); };
// a patch of mist, and a picture that fades out between two heights (or two sides)
const mist = (x, y, rx, ry, op, c) => { const id = uid('mi'); c = c || P.haze; return `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset=".55" stop-color="${c}" stop-opacity="${n(op * 72) / 100}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`; };
const fade = (svg, y0, y1, side) => { const id = uid('fa'), a = box(-600, -400, 1900, 1400), [x1, Y1, x2, Y2] = side ? [y0, 0, y1, 0] : [0, y0, 0, y1]; return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${Y1}" x2="${x2}" y2="${Y2}"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${id}m" maskUnits="userSpaceOnUse" ${a}><rect ${a} fill="url(#${id})"/></mask><g mask="url(#${id}m)">${svg}</g>`; };

// ── The volcano: ribs and gullies run down from the crater; the snow is cut in points ──
const volcano = () => {
  const vg = lisse([[62, 112], [34, 140], [-6, 178], [-60, 224], [-160, 300]], 10), vd = lisse([[122, 109], [148, 140], [192, 184], [262, 236], [410, 300]], 10), at = (Q, t) => { const u = borne(t) * (Q.length - 1), i = Math.min(Q.length - 2, u | 0), f = u - i; return [mix(Q[i][0], Q[i + 1][0], f), mix(Q[i][1], Q[i + 1][1], f)]; };
  const vp = (s, t) => { const A = at(vg, t), B = at(vd, t); return [mix(A[0], B[0], s), mix(A[1], B[1], s) + Math.sin(borne(s) * 3.14) * 20 * t]; }, r = rnd(17), rim = [[62, 112], [70, 109], [77, 113], [84, 110], [92, 115], [101, 111], [108, 114], [115, 108], [122, 109]];
  const sil = [...vg].reverse().concat(rim.slice(1, -1), vd), K = 13, ar = [...Array(K)].map((_, k) => (k + .55 + (r() - .5) * .5) / K);
  // snow line: down in the gullies, up on the ribs
  const ligne = [[...vp(-.02, .5), 1]]; ar.forEach((s, k) => { const v = k ? (ar[k - 1] + s) / 2 : s * .5; ligne.push([...vp(v - .012, .54 + r() * .1), 1], [...vp(v + (r() - .5) * .01, .66 + r() * .2), 1], [...vp(v + .014, .5 + r() * .08), 1], [...vp(s - .012, .42 + r() * .06), 1], [...vp(s, .33 + r() * .09), 1], [...vp(s + .012, .44 + r() * .06), 1]); }); ligne.push([...vp(1.02, .52), 1]);
  const roche = ligne.concat([[470, 300], [470, 440], [-200, 440], [-200, 300]]);
  // the shaded side of each rib: straight on the left, slanting teeth on the right
  const pans = ar.map((s, k) => { const t0 = .03 + r() * .1, t1 = .86 + r() * .14, l = (1 / K) * mix(.3, .82, sm(0, .75, s)), m = 9, G = [], D = []; for (let i = 0; i <= m; i++) { const t = mix(t0, t1, i / m), z = s + (i % 2 ? .006 : -.004); G.push(vp(z, t)); if (i && i < m) { const e = l * Math.pow(Math.sin(Math.PI * Math.pow(i / m, .75)), .6); D.push(vp(z + e * (.62 + r() * .2), t - .035), vp(z + e * (1 + r() * .35), t + .03)); } } return chemin(G.concat(D.reverse())); }).join('');
  const eclats = ar.map((s, k) => { let d = ''; for (let i = 0; i < 3; i++) { const t = .2 + r() * .55, z = s - (.012 + r() * .03); d += chemin([vp(z, t), vp(z + .008, t + .05), vp(z + .001, t + .13), vp(z - .007, t + .05)]); } return d; }).join('');
  return deg('vo-vo', 0, 150, 0, 305, [[0, P.vol.r1], [.55, P.vol.r2], [1, P.vol.r3]]) + deg('vo-vo2', 0, 150, 0, 305, [[0, P.vol.s1], [.55, P.vol.s2], [1, P.vol.s3]]) + `<clipPath id="vo-vs"><path d="${chemin(sil.concat([[410, 430], [-160, 430]]))}"/></clipPath><clipPath id="vo-vr"><path d="${chemin(roche)}"/></clipPath>`
    + `<g clip-path="url(#vo-vs)"><rect x="-200" y="90" width="700" height="350" fill="${P.vol.n}"/>` + F(pans, P.vol.o) + F(chemin([vp(.5, .0), vp(.56, .2), vp(.53, .42), vp(.6, .6), vp(.58, 1), vp(1.1, 1), vp(1.1, 0)]), P.vol.o2, .5) + F(eclats, P.vol.e, .8) + `<g clip-path="url(#vo-vr)"><rect x="-200" y="90" width="700" height="350" fill="url(#vo-vo)"/>` + F(pans, 'url(#vo-vo2)') + '</g>'
    + F(chemin([[62, 112], [70, 109], [77, 113], [84, 110], [92, 115], [101, 111], [108, 114], [115, 108], [122, 109], [112, 121], [100, 118], [90, 123], [78, 119]]), P.vol.k) + '</g>' + F(trait(sil.slice(0, 41), 1.3, { dur: 1 }), P.vol.t);
};


// ── Ridges: a broken line of chosen peaks, a rib down from each, a lit side and a cold side ──
const ridge = (S, o) => {
  const r = rnd(o.g), L = [], som = []; for (let i = 0; i < S.length - 1; i++) { const a = S[i], b = S[i + 1], m = Math.max(3, Math.round((b[0] - a[0]) / o.pas)); if (a[2]) som.push(L.length); for (let j = 0; j < m; j++) { const t = j / m, e = j ? (r() - .5) * o.am * Math.sin(t * 3.14) * 2 : 0; L.push([mix(a[0], b[0], t) + (j ? (r() - .5) * o.pas * .5 : 0), mix(a[1], b[1], t) + e]); } } L.push(S[S.length - 1].slice(0, 2));
  const base = o.base, P = L.concat([[L[L.length - 1][0], base], [L[0][0], base]]); let om = '', fond = '', cl = '';
  const arete = (x, y, dx, dy, m) => { const A = [[x, y]]; for (let i = 1; i <= m; i++) { const t = i / m; A.push([x + dx * t + (i % 2 ? 1 : -1) * o.am * .55 * (1 - t * .4), y + dy * Math.pow(t, 1.1)]); } return A; };
  som.forEach((k, q) => { const p = L[k], H = o.h * (.8 + r() * .4), A = arete(p[0], p[1], (r() - .62) * H * .5, H, 7); let f = k + 1; while (f < L.length - 1 && f < k + 60 && !(som.includes(f)) && !(L[f][1] > L[f - 1][1] - .5 && L[f][1] >= p[1] + H * .42)) f++; const v = L[f], D = []; for (let i = 0; i < 5; i++) { const t = i / 5, X = mix(v[0], A[7][0], t * .86) + H * .1, Y = mix(v[1], A[7][1], t); D.push([X + H * .07, Y - H * .04], [X - H * .06, Y + H * .1]); } om += chemin(L.slice(k, f + 1).concat(D, A.reverse()));
    // smaller faces: pointed above, wider below, one side straight, one in teeth
    const pan = (e, d, g0, g1, sens) => { const A = [], Z = [], m = 5; for (let i = 0; i <= m; i++) { const t = i / m; A.push([e[0] + d * g0 * t + (i % 2 ? 1 : -1) * d * .025, e[1] + d * t]); Z.push([e[0] + d * g1 * t + (i % 2 ? .05 : -.03) * d * sens, e[1] + d * (t * .96 + (i % 2 ? .05 : 0))]); } return chemin([[e[0], e[1] + .6], ...A.slice(1), ...Z.slice(1).reverse()]); };
    const nd = Math.max(1, Math.round((f - k) / 5)); for (let j = 1; j <= nd; j++) { const e = L[Math.min(L.length - 2, k + Math.round(j * (f - k) / (nd + .6)))]; cl += pan(e, H * (.42 + r() * .3), .12 + r() * .12, .44 + r() * .16, 1); }
    let q0 = k; while (q0 > 1 && L[q0 - 1][1] > L[q0][1] - 2.5 && k - q0 < 12) q0--; const ng = Math.max(1, Math.round((k - q0) / 4)); for (let j = 1; j <= ng; j++) { const e = L[Math.max(0, k - Math.round(j * (k - q0) / (ng + .4)))]; fond += pan([e[0], e[1] + 1], H * (.38 + r() * .34), -.34 - r() * .16, -.02 - r() * .1, 1); } });
  const id = uid('ri'), y0 = Math.min(...L.map(p => p[1]));
  return deg(id, 0, y0 + o.v0, 0, base, [[0, o.air, 0], [.75, o.air, .86], [1, o.air, 1]]) + F(chemin(P), o.l) + `<clipPath id="${id}c"><path d="${chemin(P)}"/></clipPath><g clip-path="url(#${id}c)">` + F(om, o.o) + F(fond, o.m) + F(cl, o.m) + '</g>' + F(trait(L, 1.1, { dur: 1 }), o.f, .9) + (o.bois ? F(L.slice(0, -1).map((p, i) => { let t = ''; const q = L[i + 1]; for (let z = 0; z < 1; z += .3) { const h = 2.5 + r() * 5, x = mix(p[0], q[0], z), y = mix(p[1], q[1], z) + 1.4; t += chemin([[x - h * .3, y], [x, y - h], [x + h * .3, y]]); } return t; }).join(''), o.o) : '') + F(chemin(P), `url(#${id})`);
};

// ── Rock: blocks with sharp edges, one face lit, one in the shade, facets, cracks, grass on top ──
const jag = (a, b, am, r, pas) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(2, Math.round(l / pas)), Q = [a]; for (let i = 1; i < m; i++) { const t = (i + (r() - .5) * .5) / m, e = (r() - .5) * 2 * am; Q.push([mix(a[0], b[0], t) + e, mix(a[1], b[1], t) - 1.2], [mix(a[0], b[0], t) + e * .2 + (r() - .5) * am, mix(a[1], b[1], t) + 2.4]); } Q.push(b); return Q; };
const xAt = (Q, y) => { for (let i = 1; i < Q.length; i++) if (Q[i][1] >= y) { const t = (y - Q[i - 1][1]) / (Q[i][1] - Q[i - 1][1] || 1); return mix(Q[i - 1][0], Q[i][0], borne(t)); } return Q[Q.length - 1][0]; };
const ragged = (C, h, r, pas = 2.6) => { const o = []; for (let i = 0; i < C.length - 1; i++) { const a = C[i], b = C[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(l / pas)); for (let j = 0; j < m; j++) { const t = j / m, x = mix(a[0], b[0], t), y = mix(a[1], b[1], t), e = h * (.35 + r() * r() * 1.3); o.push([x, y], [x + pas * .5 + (r() - .3) * 1.5, y + e]); } } o.push(C[C.length - 1]); return o; };
const block = (x, y, w, h, f, g, o = {}) => {
  const r = rnd(g), v = o.voile || 0, T = c => melange(c, o.air || P.air, v), C = Object.fromEntries(Object.entries(P.rock).map(([k, c]) => [k, T(c)]));
  const A = [x, y + r() * 5], B = [x + f * w, y + 5 + w * .12], D = [x + w, y + 1 + r() * 6], E = [x + w * (.4 + r() * .2), y - 4 - w * .06], ga = jag(A, [x - w * .05, y + h], w * .045, r, 17), ar = jag(B, [x + f * w + (r() - .5) * w * .12, y + h + 4], w * .06, r, 15), dr = jag(D, [x + w * 1.04, y + h], w * .05, r, 17);
  const gauche = ga.concat([...ar].reverse()), droite = ar.concat([...dr].reverse()), tout = [E, ...dr.slice(), ...[...ga].reverse()]; let s = F(chemin(tout), C.o) + F(chemin(gauche), C.l) + F(chemin(droite), C.o);
  // facets hung on the edges
  const m = Math.max(2, Math.round(h / 34)); for (let i = 0; i < m; i++) { const y1 = y + 12 + (i + r() * .6) * h / m, y2 = y1 + h / m * (.55 + r() * .5), ym = mix(y1, y2, .3 + r() * .4), xa = xAt(ar, y1), xb = xAt(ar, y2), xg = xAt(ga, ym), xd = xAt(dr, ym), q = .3 + r() * .5;
    s += F(chemin([[xa, y1], [xAt(ar, ym), ym], [xb, y2], [mix(xb, xg, q * .6), y2 - 4], [mix(xa, xg, q), ym - 3]]), C.m); s += F(chemin([[xAt(ga, y1) + 1, y1], [mix(xg, xAt(ar, ym), .22 + r() * .2), ym - 5], [mix(xg, xAt(ar, ym), .1 + r() * .16), y2], [xAt(ga, y2) + 1, y2 - 3]]), C.h);
    s += F(chemin([[mix(xa, xAt(dr, y1), .1 + r() * .2), y1 + 2], [mix(xa, xd, .55 + r() * .2), ym], [mix(xb, xd, .3 + r() * .2), y2 + 4], [mix(xb, xd, .16), ym + 6]]), C.n, .9); s += F(chemin([[xAt(dr, y1) - 1, y1], [mix(xd, xa, .22 + r() * .15), ym], [xAt(dr, y2) - 1, y2]]), T(P.rock.d), .8); }
  // cracks
  let fi = ''; for (let i = 0; i < Math.max(2, w / 18); i++) { const u = .12 + r() * .8, x0 = x + u * w, y0 = y + (u < f ? 6 : 10) + r() * h * .3, l = h * (.22 + r() * .4), z = (r() - .5) * 5; fi += trait([[x0, y0], [x0 + z, y0 + l * .3], [x0 + z * .3 + 2, y0 + l * .55], [x0 + z * 1.5, y0 + l]], 1.7, { k: 1, a: .3 }); if (r() < .6) fi += trait([[x0 + z * .3 + 2, y0 + l * .55], [x0 + 7 + r() * 5, y0 + l * .62], [x0 + 9 + r() * 7, y0 + l * .8]], 1.2, { k: 1 }); }
  s += F(fi, C.t) + F(trait(ar.map(p => [p[0] - .7, p[1]]).slice(0, Math.ceil(ar.length * .75)), 1.6, { k: 1 }), T(P.rock.i)) + F(trait(ar, 1, { k: 1 }), C.t, .6) + F(contour(tout, 1.2, { min: .3 }), C.t, .9);
  if (o.herbe !== 0) { const haut = [A, [mix(A[0], B[0], .5), mix(A[1], B[1], .5) + 1], B, [mix(B[0], D[0], .5), mix(B[1], D[1], .5) + 1.5], D], fr = ragged(haut, 7 + w * .05, r), i0 = fr.findIndex(p => p[0] >= B[0]); s += F(chemin([E, ...[D], ...fr.slice(i0 - 1).reverse()]), T(P.turf.n)) + F(chemin([E, ...fr.slice(0, i0 + 1).reverse()]), T(P.turf.c)) + F(chemin([[A[0], A[1] - .5], E, [mix(E[0], D[0], .7), mix(E[1], D[1], .7)], [mix(B[0], E[0], .45), mix(B[1], E[1], .45)]]), T(P.turf.l)); }
  return s;
};
// a cliff from x0 to x1: bord(x) its edge, h its height, o.prof the depth of the grass seen on top
const cliff = (x0, x1, bord, h, g, o = {}) => { const r = rnd(g), v = o.voile || 0, T = c => melange(c, o.air || P.air, v), cols = []; let x = x0, s = ''; while (x < x1) { const w = Math.min(x1 - x + 8, (o.w || 44) * (.62 + r() * .85)), f = .34 + r() * .3; cols.push([x, w, f]); x += w; }
  cols.map((c, i) => [c, i]).sort((a, b) => (a[1] % 2) - (b[1] % 2)).forEach(([[cx, w, f], i]) => { s += block(cx - 1, bord(cx + w / 2) + (i % 2 ? 3 : -2), w + 3, h * (.85 + r() * .3), f, g * 30 + i, { ...o, herbe: 0 }); });
  // the edge: forward on the ribs, back in the hollows
  const B = [], D = []; cols.forEach(([cx, w, f], i) => { const q = i % 2 ? 4 : 0; B.push([cx, bord(cx) + 1 + q], [cx + f * w * .5, bord(cx + f * w * .5) + 5 + q], [cx + f * w, bord(cx + f * w) + 8 + w * .09 + q], [cx + mix(f, 1, .5) * w, bord(cx + mix(f, 1, .5) * w) + 6 + q]); D.push(cx + f * w); }); B.push([x1, bord(x1) + 1]); const L = lisse(B, 5), pr = o.prof || 14, bp = bruit(g + 3), fond = []; for (let i = 0; i <= 26; i++) { const t = i / 26, X = mix(x0, x1, t); fond.push([X, bord(X) - pr * Math.pow(Math.sin(3.1416 * (.04 + .92 * t)), .5) * (.7 + .6 * bp(t * 6))]); }
  const lp = (P, c, op) => F(chemin(P), T(c), op), haut = lisse(fond, 4), fr = ragged(L, 10, r, 2.4), fr2 = ragged(L.map(p => [p[0], p[1] - 3.5]), 7, r, 2.8);
  s += lp(haut.concat([...fr].reverse()), P.turf.n) + lp(haut.concat([...fr2].reverse()), P.turf.m) + lp(haut.concat(ragged(L.map((p, i) => [p[0], mix(p[1], bord(p[0]) - pr * .5, .5) + 2 * Math.sin(i * .5)]), 5, r, 3).reverse()), P.turf.c);
  let cl = ''; for (let i = 0; i < cols.length; i++) { const [cx, w] = cols[i], y = bord(cx + w * .3) - pr * .32, l = w * .42; cl += chemin(lisse([[cx - l * .1, y + 1], [cx + l * .5, y - 2.4], [cx + l * 1.3, y]], 5).concat(ragged([[cx + l * 1.3, y], [cx + l * .5, y + 3], [cx - l * .1, y + 1]], 2.4, r, 2.6))); } s += F(cl, T(P.turf.h));
  // blades over the drop
  let tf = ''; for (let i = 0; i < (x1 - x0) / 7; i++) { const X = mix(x0, x1, r()), y = bord(X) + 2 - r() * pr * .5, e = 3 + r() * 4; tf += `M${n(X - 1)} ${n(y)}L${n(X + e * .35)} ${n(y - e)}L${n(X + 1.2)} ${n(y)}ZM${n(X + .8)} ${n(y)}L${n(X + e * .8)} ${n(y - e * .7)}L${n(X + 2.6)} ${n(y)}Z`; } return s + F(tf, T(P.turf.o)); };

// ── Sky and clouds ──
const sky = () => {
  const g = uid('sk'), s = uid('su');
  return `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="700">${P.sky.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><radialGradient id="${s}"><stop offset="0" stop-color="#fff0c0" stop-opacity=".85"/><stop offset=".5" stop-color="#ffeab8" stop-opacity=".38"/><stop offset="1" stop-color="#ffeab8" stop-opacity="0"/></radialGradient>`
    + `<rect ${box(-540, -330, 1790, 1200)} fill="url(#${g})"/><ellipse cx="-520" cy="270" rx="860" ry="360" fill="url(#${s})"/>`
    + cirrus([[-500, -96], [-360, -120], [-200, -108], [-40, -136]], 8, .5) + cirrus([[-420, -52], [-300, -66], [-160, -56]], 5, .42) + cirrus([[60, -30], [220, -52], [400, -40], [560, -66]], 7, .42) + cirrus([[640, -90], [820, -112], [1010, -98], [1200, -124]], 8, .45) + cirrus([[860, 20], [990, 4], [1130, 14]], 5, .42)
    + cirrus([[-300, -230], [-90, -256], [120, -240], [330, -262]], 9, .35) + cirrus([[420, -196], [600, -214], [760, -204]], 6, .32)
    + cloud(1010, 250, 420, 110, 7, { n: 15 }) + cloud(600, 246, 460, 134, 3, { n: 17 }) + cloud(190, 236, 330, 118, 5, { n: 14 }) + cloud(-270, 206, 320, 96, 15, { n: 14 })
    + cloud(-400, 30, 210, 44, 11, { r: 1.4, op: .92 }) + cloud(700, 40, 150, 26, 9, { r: 1.4, op: .85 }) + cloud(-110, 0, 130, 22, 21, { r: 1.4, op: .8 });
};
const clouds = () => {
  const far = { o: '#4b4390', m: '#6253a4', l: '#8a7bc8', h: '#c5b6ee' };
  return cirrus([[-520, -120], [-380, -148], [-210, -132], [-40, -158]], 7, .3) + cirrus([[80, -60], [240, -84], [420, -70], [580, -92]], 6, .22) + cirrus([[640, -120], [820, -146], [1010, -130], [1200, -156]], 7, .2)
    + cloud(1010, 262, 430, 100, 7, { n: 15, c: far }) + cloud(600, 256, 470, 128, 3, { n: 17, c: far }) + cloud(170, 246, 340, 116, 5, { n: 14 }) + cloud(-300, 222, 380, 108, 15, { n: 15 })
    + cloud(-440, 66, 230, 40, 11, { r: 1.4, op: .95 }) + cloud(-190, 40, 190, 30, 21, { r: 1.4, op: .9 }) + cloud(720, 60, 170, 28, 9, { r: 1.4, op: .8, c: far });
};

// ── The distance: ridges on the whole width, the volcano in front of the farthest, banks of cloud between them ──
const mountains = () => {
  const R = P.ridges, low = night ? { o: '#5c4d9a', m: '#7a68b4', l: '#a493d6', h: '#d6c8f4' } : { o: '#d9cbd6', m: '#efdcd0', l: '#fff0d8', h: '#fffaf0' };
  const s = ridge([[-540, 236], [-470, 214, 1], [-410, 236], [-350, 222, 1], [-290, 246], [120, 252], [200, 236, 1], [262, 250], [330, 236], [372, 218, 1], [420, 236], [470, 216, 1], [512, 234], [566, 206, 1], [620, 232], [676, 200, 1], [730, 228], [790, 206, 1], [850, 234], [910, 212, 1], [966, 236], [1010, 220, 1], [1100, 242], [1160, 216, 1], [1240, 240]], { g: 41, pas: 7, am: 4, h: 52, base: 330, v0: 6, ...R[0] })
    + `<g transform="translate(-158 34)">${volcano()}</g>`
    + ridge([[-540, 300], [-480, 270, 1], [-420, 292], [-356, 266, 1], [-290, 300], [-240, 340], [-180, 388], [80, 390], [180, 352], [232, 306, 1], [300, 310], [390, 266, 1], [440, 284], [498, 252, 1], [560, 290], [628, 256, 1], [668, 274], [716, 240, 1], [784, 288], [838, 258, 1], [890, 284], [950, 252, 1], [1010, 286], [1060, 264, 1], [1130, 296], [1186, 266, 1], [1240, 286]], { g: 42, pas: 8, am: 6, h: 90, base: 392, v0: 8, ...R[1] })
    + cloud(760, 360, 600, 66, 61, { c: low, p: 3, r: 1.7 }) + cloud(-300, 366, 520, 60, 62, { c: low, p: 3, r: 1.7 })
    + ridge([[-540, 372], [-470, 336, 1], [-400, 366], [-330, 344, 1], [-250, 376], [-160, 354, 1], [-80, 372], [10, 350, 1], [90, 372], [180, 346, 1], [262, 370], [340, 344], [452, 316, 1], [508, 344], [580, 304, 1], [640, 346], [706, 318, 1], [760, 346], [826, 300, 1], [886, 340], [940, 318, 1], [1000, 354], [1060, 326, 1], [1130, 354], [1190, 322, 1], [1240, 340]], { g: 43, pas: 9, am: 7, h: 112, base: 470, v0: 16, ...R[2] })
    + cloud(600, 432, 640, 58, 63, { c: low, p: 3, r: 1.7 }) + cloud(1090, 430, 380, 54, 64, { c: low, p: 3, r: 1.7 }) + cloud(-10, 436, 480, 62, 65, { c: low, p: 3, r: 1.7 })
    + ridge([[-540, 440], [-460, 410, 1], [-380, 438], [-300, 416, 1], [-210, 444], [-120, 420, 1], [-20, 446], [80, 424, 1], [170, 442], [260, 420, 1], [340, 440], [400, 436], [470, 412, 1], [530, 432], [580, 406, 1], [640, 420], [712, 384, 1], [780, 416], [858, 386, 1], [920, 412], [980, 392, 1], [1040, 418], [1120, 388, 1], [1180, 412], [1240, 400]], { g: 44, bois: 1, pas: 9, am: 7, h: 110, base: 560, v0: 10, ...R[3] });
  return fade(s, 436, 552);
};

// ── The woods ──
// a line through points, barely broken
const line = (L, am = 3, g = 1) => { const b = bruit(g), Q = lisse(L, 10); return x => { let k = 1; while (k < Q.length - 1 && Q[k][0] < x) k++; const a = Q[k - 1], c = Q[k]; return mix(a[1], c[1], borne((x - a[0]) / (c[0] - a[0] || 1))) + (b(x / 26) - .5) * 2 * am; }; };
const at = o => ({ ...o, night });
const cherries = L => L.map(([x, y, w, h, g, px, py, o]) => cherry(x, y, w, h, g, [px, py], at(o))).join('');
const conifers = L => L.map(([x, y, h, g, far, port]) => conifer(x, y, h, g, far || 0, at({ port: port || 'sugi' }))).join('');
// a wooded slope under f(x): its ground in the shade, then rows of trees going down, groves of cherries among them
// far: 0 near to 1 far; groves: [x, row, half width of a tree, seed, how many, lamp]
const slopeWood = (x0, x1, f, o) => {
  const { far, h, rows = 4, step = h * .42, g, groves = [], larg = 1.45 } = o, N = NEEDLES[night ? 1 : 0], top = []; let s = '';
  for (let i = 0; i <= 60; i++) { const x = mix(x0, x1, i / 60); top.push([x, f(x) - h * .1]); }
  s += F(chemin(top.concat([[x1, 900], [x0, 900]])), melange(melange(N.o, N.n, .35), P.woodsAir, far * .86));
  for (let j = 0; j < rows; j++) {
    const row = x => f(x) + h * .1 + j * step, k = h * (1 + j * .06);
    s += wood(x0 - 10, x1 + 10, row, k, g * 10 + j, borne(far + .05 - j * .02), at({ pas: o.pas || .3, brume: P.woodsAir, larg, vary: .16 }));
    // a grove also stands in front of the row below it
    groves.filter(q => Math.min(q[1] + 1, rows - 1) === j).forEach(([x, at0, w, q, m = 1, lamp]) => {
      const r = rnd(q * 3 + 1), row = x => f(x) + h * .1 + (at0 + .2) * step, T = [...Array(m)].map((_, i) => { const u = i - (m - 1) / 2, W = w * (.72 + r() * .5); return [x + u * w * 1.25 + (r() - .5) * w * .4, W, W * (.56 + r() * .14), q * 10 + i, (r() - .3) * step * .9]; }).sort((a, b) => a[4] - b[4]), L = lamp && night ? [x + w * .5, row(x + w * .5) - w * .75] : 0;
      T.forEach(([X, W, H, e, d]) => { const y = row(X) + d; s += cherry(X, y - H * 1.05, W, H, e, [X + (r() - .5) * W * .2, y + 3], at({ air: far * .75, tapis: 0, lamp: L ? [...L, w * 2.2, .95] : 0 })); });
      if (L) s += lantern(L[0], L[1], mix(3.4, 2, far));
    });
  }
  return s;
};
const valleyBack = () => {
  const A = line([[-560, 78], [-470, 108], [-400, 140], [-330, 176], [-250, 230], [-170, 280], [-90, 340], [-20, 396], [120, 500]], 5, 3), B = line([[-560, 226], [-470, 262], [-380, 312], [-290, 358], [-210, 416], [-120, 478], [-40, 540], [90, 620]], 6, 4), C = line([[-560, 384], [-460, 420], [-370, 468], [-280, 524], [-190, 578], [-90, 640], [60, 720]], 6, 5);
  const D = line([[440, 548], [520, 526], [610, 492], [700, 464], [800, 428], [900, 390], [1010, 356], [1120, 326], [1250, 296]], 5, 6), E = line([[540, 640], [680, 592], [800, 554], [920, 510], [1040, 470], [1250, 418]], 6, 7), V = line([[-160, 640], [80, 616], [300, 604], [520, 610], [720, 630], [960, 620]], 7, 8);
  const s = fade(slopeWood(430, 1250, D, { far: .66, h: 38, rows: 7, g: 21, groves: [[690, 1, 20, 3, 2], [806, 2, 24, 5, 3], [905, 0, 20, 7, 2], [1010, 2, 24, 9, 3], [1100, 1, 22, 11, 2], [1190, 3, 26, 13, 3], [620, 3, 20, 15, 2], [880, 5, 24, 17, 3], [1050, 5, 24, 19, 2]] }), 600, 450, 1) + mist(760, 590, 480, 62, .7)
    + fade(slopeWood(530, 1250, E, { far: .44, h: 50, rows: 7, g: 22, groves: [[700, 1, 28, 4, 2], [800, 2, 32, 6, 3, 1], [910, 0, 28, 8, 2], [990, 3, 34, 10, 3], [1090, 1, 30, 12, 2, 1], [1180, 2, 34, 14, 3], [860, 5, 34, 16, 2], [1090, 5, 36, 18, 3]] }), 720, 560, 1)
    + fade(slopeWood(-540, 130, A, { far: .6, h: 42, rows: 8, g: 11, groves: [[-492, 1, 26, 21, 3], [-420, 3, 28, 23, 3], [-360, 0, 22, 25, 2], [-316, 3, 26, 27, 3, 1], [-240, 1, 24, 29, 2], [-196, 4, 26, 31, 2], [-120, 1, 24, 33, 3], [-500, 5, 30, 35, 2], [-50, 2, 22, 37, 2], [-330, 6, 28, 39, 3]] }), -30, 120, 1) + mist(-240, 420, 330, 48, .55) + mist(-30, 510, 280, 56, .75)
    + fade(slopeWood(-540, 100, B, { far: .38, h: 56, rows: 7, g: 12, groves: [[-500, 1, 38, 22, 2], [-436, 3, 40, 24, 3, 1], [-352, 0, 32, 26, 2], [-300, 3, 38, 28, 3], [-222, 1, 34, 30, 2, 1], [-160, 3, 36, 32, 3], [-90, 0, 30, 34, 2], [-500, 5, 42, 36, 2]] }), -40, 90, 1) + mist(-320, 560, 360, 50, .6) + mist(-40, 650, 320, 66, .8)
    + fade(fade(fade(slopeWood(-160, 960, V, { far: .64, h: 40, rows: 4, g: 13, groves: [[40, 0, 26, 41, 2], [190, 1, 28, 43, 3], [420, 0, 26, 45, 2], [560, 1, 28, 47, 3], [700, 0, 26, 49, 2]] }), 640, 716), 800, 940, 1), -20, -140, 1) + mist(400, 700, 700, 60, .7)
    + fade(slopeWood(-540, 80, C, { far: .22, h: 72, rows: 6, g: 14, groves: [[-490, 1, 50, 42, 2], [-400, 0, 44, 44, 2, 1], [-330, 2, 50, 46, 3], [-240, 0, 42, 48, 2], [-170, 2, 48, 50, 2, 1], [-90, 1, 42, 52, 2]] }), -40, 70, 1);
  return fade(s, 660, 806);
};

// ── The rock and its pagoda, from back to front ──
// the grass on top, left of the terrace
const plateau = () => {
  const r = rnd(7), T = P.turf, b = bruit(5), top = x => 401 + Math.max(0, (-20 - x)) * .42, strip = (x0, x1, y, e) => { const H = [], B = []; for (let i = 0; i <= 12; i++) { const t = i / 12, x = mix(x0, x1, t), k = Math.sin(3.1416 * t) ** .7, Y = y + top(x) - 401 + (b(t * 4, y) - .5) * 3; H.push([x, Y - e * k]); B.push([x + 2, Y + e * k]); } return chemin(H.concat(ragged(B, 4, r, 2.4).reverse())); };
  let o = '', l = '', d = ''; for (let i = 0; i < 46; i++) { const x = -84 + r() * 216, y = top(x) + 3 + r() * 20, h = 4 + r() * 4; r() < .5 ? o += tuft(x, y, h, 3, r, .7) : l += tuft(x, y, h * .9, 3, r, .65); }
  for (let x = -98; x < 128; x += 3 + r() * 6) d += tuft(x, top(x) + 4, 3 + r() * 5, 3, r, .7);
  return F(d, T.c) + F(strip(-70, 60, 411, 4) + strip(40, 128, 417, 3.5), T.m) + F(strip(-50, 40, 405, 2.4) + strip(30, 126, 408, 2.6) + strip(-20, 90, 419, 2), T.l) + F(o, T.o) + F(l, T.h);
};
const peak = () => {
  const L = (x, y, R, k) => night ? [x, y, R, k] : 0, ground = P.turf.c;
  const lan = Q => night ? Q.map(([x, y, r]) => lantern(x, y, r)).join('') : '';
  return mist(60, 470, 300, 60, .6)
    + cherries([[438, 362, 38, 26, 3, 436, 408, { air: .1, lamp: L(400, 380, 90, .8) }], [-44, 356, 78, 48, 21, -36, 430, { air: .08 }], [26, 332, 66, 44, 31, 30, 418, { air: .06 }], [112, 300, 92, 60, 2, 122, 412, { lamp: L(196, 350, 150, .9) }]]) + conifers([[186, 412, 60, 6, .12], [152, 415, 98, 3, .08], [171, 416, 76, 1, .04]])
    // the right edge comes down in three ledges, the left one in two
    + cliff(632, 662, line([[632, 566], [648, 562], [662, 572]], 2, 24), 210, 34, { prof: 7, w: 17, voile: .12 }) + conifers([[641, 570, 40, 27, .1]]) + cliff(596, 640, line([[596, 508], [616, 503], [640, 516]], 2, 23), 270, 33, { prof: 9, w: 21, voile: .06 }) + conifers([[627, 512, 62, 23, .04, 'pin']])
    + cliff(-196, -150, line([[-196, 566], [-174, 556], [-150, 562]], 2, 26), 220, 35, { prof: 8, w: 19, voile: .12 }) + conifers([[-184, 562, 46, 45, .1], [-170, 562, 60, 46, .08]]) + cliff(-160, -96, line([[-160, 500], [-128, 490], [-96, 498]], 2, 27), 280, 36, { prof: 11, w: 24, voile: .06 }) + conifers([[-142, 498, 62, 47, .04, 'pin']])
    + cliff(-112, 604, line([[-112, 446], [-70, 426], [-30, 418], [60, 412], [130, 428], [240, 446], [330, 458], [420, 446], [500, 430], [556, 438], [584, 450], [604, 466]], 3, 4), 340, 3, { prof: 26, w: 46 })
    + F(chemin(lisse([[-108, 444], [-70, 422], [-20, 408], [60, 400], [180, 398], [420, 400], [520, 404], [560, 418], [500, 424], [400, 442], [328, 452], [230, 438], [120, 420], [-30, 420]], 6)), ground) + plateau()
    + (night ? glow(290, 448, 290, 30, .5, '#ff9c78') + glow(300, 476, 250, 66, .34, '#ff8a7c') : '')
    + conifers([[508, 434, 70, 15, .06], [-78, 432, 66, 48, .06], [-60, 430, 92, 49, .02], [-94, 438, 48, 50, .06]]) + pagoda(night)
    + conifers([[320, 466, 40, 14], [306, 465, 62, 8], [473, 444, 52, 7], [490, 442, 84, 9]]) + cherries([[226, 392, 38, 22, 5, 226, 444, { lamp: L(250, 366, 90, 1) }], [560, 384, 70, 42, 6, 540, 444, { lamp: L(486, 376, 140, .9) }], [614, 432, 46, 27, 17, 590, 470, { air: .05 }]])
    + cliff(-150, 200, line([[-150, 552], [-90, 524], [-30, 512], [60, 520], [130, 530], [200, 556]], 5, 6), 260, 11, { prof: 22, w: 40, voile: .1 }) + cliff(462, 640, line([[462, 540], [500, 520], [570, 524], [612, 540], [640, 566]], 4, 7), 250, 12, { prof: 20, w: 38, voile: .14 })
    + cherries([[394, 456, 70, 38, 8, 396, 512, { lamp: L(340, 424, 130, 1) }], [534, 480, 58, 32, 9, 530, 534, { lamp: L(500, 446, 80, .7) }], [38, 462, 74, 42, 22, 40, 522, { lamp: L(80, 440, 90, .6) }], [-96, 470, 66, 40, 51, -88, 530], [180, 478, 80, 44, 10, 186, 546, { lamp: L(190, 436, 90, .8) }]])
    + conifers([[466, 544, 46, 13], [447, 543, 72, 10], [580, 538, 54, 16, .06], [124, 541, 50, 19], [90, 540, 44, 21], [106, 542, 74, 12], [-30, 526, 52, 52, .02], [-14, 524, 80, 53]])
    + lan([[60, 486, 3.2], [-120, 492, 3], [508, 492, 3.2]])
    + cliff(-190, -40, line([[-190, 640], [-150, 618], [-100, 612], [-40, 632]], 4, 9), 180, 14, { prof: 18, w: 36, voile: .18 }) + cliff(150, 520, line([[150, 590], [210, 562], [300, 556], [390, 560], [460, 566], [520, 596]], 5, 8), 200, 13, { prof: 20, w: 40, voile: .2 })
    + conifers([[478, 576, 56, 29, .08, 'pin'], [232, 566, 58, 32, .06], [217, 568, 42, 31, .08], [-120, 618, 60, 54, .08], [-104, 618, 44, 55, .1]])
    + cherries([[330, 520, 42, 22, 11, 326, 560, { air: .04, lamp: L(346, 492, 80, .7) }], [640, 548, 50, 26, 12, 634, 588, { air: .12 }], [-160, 578, 56, 32, 56, -152, 624, { air: .1 }], [-50, 588, 54, 30, 57, -56, 632, { air: .1, lamp: L(-20, 600, 80, .9) }], [92, 590, 74, 40, 58, 96, 640, { air: .06 }], [420, 578, 62, 34, 59, 424, 626, { air: .12, lamp: L(452, 592, 90, .9) }], [250, 598, 66, 34, 60, 246, 644, { air: .12 }]])
    + lan([[-24, 584, 3], [446, 580, 3.2]])
    + mist(-80, 676, 250, 50, .8) + mist(240, 684, 320, 54, .9) + mist(540, 670, 240, 52, .85) + sea();
};
// the cloud the foot of the rock stands in: flat balls, like the sky's, in the colours of the mist
const sea = () => {
  const far = night ? { o: '#5a4a98', m: '#6d5ba8', l: '#8f80c6', h: '#bcaeea' } : { o: '#e2ccd6', m: '#efdcd6', l: '#fbead6', h: '#fff6e6' }, near = night ? { o: '#66549f', m: '#7a68b2', l: '#a394d6', h: '#d6caf6' } : { o: '#ead6d8', m: '#f5e4d8', l: '#fff1de', h: '#fffaf0' };
  return cloud(-90, 672, 260, 58, 81, { c: far, p: 2.4 }) + cloud(160, 684, 300, 62, 82, { c: far, p: 2.4 }) + cloud(420, 676, 280, 56, 83, { c: far, p: 2.4 }) + cloud(620, 652, 190, 50, 84, { c: far, p: 2.4 })
    + cloud(20, 706, 330, 54, 85, { c: near, p: 2.6 }) + cloud(320, 712, 340, 58, 86, { c: near, p: 2.6 }) + cloud(580, 694, 260, 50, 87, { c: near, p: 2.6 }) + cloud(-190, 694, 180, 38, 88, { c: near, p: 2.6 });
};
const valleyPeak = () => fade(peak(), 660, 736);

// ── The near wood, at the bottom of the valley ──
const valleyFront = () => {
  const A = line([[-560, 560], [-440, 578], [-320, 620], [-200, 676], [-80, 722], [60, 748], [300, 764], [560, 758], [820, 736], [1040, 712], [1250, 690]], 9, 41), B = line([[-560, 662], [-420, 690], [-280, 738], [-140, 786], [40, 816], [320, 830], [640, 822], [900, 804], [1250, 780]], 9, 42), Q = line([[-560, 770], [-300, 826], [0, 884], [400, 900], [800, 890], [1250, 860]], 6, 43);
  const wash = (y, op) => mist(-240, y - 40, 420, 60, op) + mist(300, y + 26, 560, 54, op) + mist(960, y, 420, 54, op);
  return mist(-260, 640, 420, 56, .5) + slopeWood(-540, 1250, A, { far: .2, h: 86, rows: 2, step: 26, g: 31, pas: .32, larg: 1.3, groves: [[-486, 0, 46, 61, 2], [-330, 1, 50, 63, 2, 1], [-196, 0, 40, 65, 1], [-60, 1, 50, 67, 3], [130, 0, 46, 69, 2, 1], [330, 1, 52, 71, 2], [470, 0, 42, 73, 1], [610, 1, 50, 75, 3, 1], [800, 0, 46, 77, 2], [960, 1, 50, 79, 2], [1130, 0, 48, 81, 3, 1]] })
    + wash(752, .6)
    + slopeWood(-540, 1250, B, { far: .08, h: 104, rows: 2, step: 30, g: 32, pas: .4, larg: 1.25, groves: [[-430, 1, 66, 62, 2, 1], [-250, 0, 58, 64, 1], [-120, 1, 68, 66, 2], [60, 0, 60, 68, 1, 1], [220, 1, 70, 70, 3], [440, 0, 60, 72, 1], [570, 1, 66, 74, 2, 1], [760, 1, 66, 76, 2], [930, 0, 60, 78, 1], [1090, 1, 70, 80, 2, 1]] })
    + wash(830, .5)
    + slopeWood(-540, 1250, Q, { far: 0, h: 120, rows: 1, g: 33, pas: .62, larg: 1.2, groves: [[-340, 0, 84, 91, 2], [-60, 0, 80, 92, 1, 1], [140, 0, 92, 93, 2], [420, 0, 84, 94, 1], [620, 0, 90, 95, 2, 1], [900, 0, 86, 96, 2], [1150, 0, 88, 97, 1]] });
};

// ── The slope on the left, in front: grass, rocks, fallen petals (coordinates of the box) ──
const slope = () => {
  const G = night ? GRASS_N : GRASS, r = rnd(53), b = bruit(61), C = lisse([[-30, 652], [40, 664], [110, 684], [180, 716], [250, 752], [330, 794], [420, 838], [510, 884], [590, 926], [660, 968], [740, 1040]], 9), y0 = line([[-30, 652], [40, 664], [110, 684], [180, 716], [250, 752], [330, 794], [420, 838], [510, 884], [590, 926], [660, 968], [740, 1040]], 0, 1);
  const inc = x => (y0(x + 12) - y0(x - 12)) / 24, end = [[740, 1060], [-30, 1060]];
  const band = (x0, x1, d0, d1, e, h, g) => { const H = [], B = []; for (let i = 0; i <= 16; i++) { const t = i / 16, x = mix(x0, x1, t), y = y0(x) + mix(d0, d1, t) + (b(t * 4, g) - .5) * e * .8, k = Math.pow(Math.sin(Math.PI * t * .9999), .6); H.push([x, y - e * .4 * k]); B.push([x + 6, y + e * .6 * k + (b(t * 6, g + 7) - .5) * e * .5]); } return chemin(fringe(H, h, r, g).concat(fringe(B.map(p => [p[0], p[1] + h * .35]), h * .7, r, g + 1).reverse())); };
  const bands = (L, c) => F(L.map(([a, z, d0, d1, e, h], i) => band(a, z, d0, d1, e, h, 40 + i + c.charCodeAt(2))).join(''), c);
  // a boulder cut in facets: an uneven top edge, a ridge going down to its foot, the left lit, the right in the shade
  const R = P.rock, boulder = (x, y, w, h, g) => {
    const q = rnd(g), j = v => (q() - .5) * v, Y = v => y - v * h, lean = j(.36), rx = .02 + j(.3), id = uid('bo'), X = (u, v = 0) => x + (u + lean * v) * w;
    const V = (u, v) => [X(u, v), Y(v)], T = [V(-.5, -.02), V(-.47 + j(.06), .3 + j(.2)), V(-.32 + j(.1), .7 + j(.2)), V(rx - .17 + j(.06), .9 + j(.08)), V(rx, 1), V(rx + .2 + j(.06), .84 + j(.18)), V(.4 + j(.06), .5 + j(.24)), V(.5, .12 + j(.14)), V(.47, -.06), V(.1, -.12), V(-.26, -.1)];
    const k1 = V(rx + .05 + j(.06), .66 + j(.12)), k2 = V(rx - .06 + j(.08), .4 + j(.12)), k3 = V(rx + .03 + j(.06), .14), k4 = V(rx - .02, -.14), a = V(-.24 + j(.08), .5 + j(.14)), b = V(-.32 + j(.06), .2), c = V(rx + .24 + j(.06), .4 + j(.12)), d = V(rx + .2, .05);
    const fac = (Q, col) => F(chemin(Q), col), lines = [[T[4], k1, k2, k3, k4], [k2, a, T[2]], [a, b, T[0]], [k1, c, T[6]], [c, d, k4]];
    return F(corps([[X(-.46), y + 2, 1], [X(.1), y + 6, h * .1], [X(.74), y + 7, 1]]), G.s1, .9) + `<clipPath id="${id}"><path d="${chemin(T)}"/></clipPath><g clip-path="url(#${id})">` + fac(T, R.l) + fac([T[1], T[2], T[3], T[4], k1, k2, a], R.h) + fac([T[1], a, b, T[0]], R.m) + fac([a, k2, k3, b], melange(R.l, R.h, .4)) + fac([T[4], T[5], T[6], c, k1], R.d) + fac([k1, c, d, k4, k3, k2], R.o) + fac([T[6], T[7], T[8], T[9], d, c], R.n)
      + F(lines.map((L, i) => trait(L, i ? 1.3 : 1.9, { k: 1 })).join('') + trait([V(-.18, .74), V(-.22, .62), V(-.17, .54)], 1.3, { k: 1 }) + trait([V(.34, .3), V(.3, .14), V(.35, 0)], 1.3, { k: 1 }), P.ink, .85) + F(trait([[T[4][0] - 1.4, T[4][1]], [k1[0] - 1.4, k1[1]], [k2[0] - 1.4, k2[1]]], 1.5, { k: 1 }) + trait(T.slice(1, 5).map(p => [p[0] + 1.2, p[1] + 2.4]), 2.6, { k: 1 }), R.i)
      // moss on its back
      + (w > 60 ? F(chemin([[T[3][0] - 3, T[3][1] - 9], [T[5][0] + 8, T[5][1] - 14], [T[6][0] + 6, T[6][1]], V(rx + .27, .66), V(rx + .2, .76), V(rx + .13, .73), V(rx + .06, .87), V(rx, .84), V(rx - .06, .92)]), G.o) + F(chemin([[T[3][0] - 3, T[3][1] - 9], [T[5][0], T[5][1] - 14], V(rx + .16, .86), V(rx + .1, .84), V(rx + .05, .94), V(rx - .02, .91), V(rx - .08, .97)]), G.l) : '') + '</g>' + F(contour(T, 2.4), P.ink);
  };
  let s = '', o = '', m = '', l = '';
  // tufts along the edge
  for (let x = -20; x < 700; x += 4 + r() * 7) { const g = b(x / 38, 2), h = 6 + g * g * 30; if (r() < .3) continue; const y = y0(x) + 3; r() < .45 ? o += tuft(x, y, h, 4, r, 1.1) : m += tuft(x, y, h * .9, 4, r, 1.05); l += tuft(x - 1.5, y + 1, h * .7, 3, r, .85); }
  s += F(o, G.o) + F(m, G.m) + F(l, G.h) + F(chemin(fringe(C, 9, r, 3, 3).concat(end)), G.c);
  s += bands([[-20, 200, 60, 50, 36, 10], [120, 420, 40, 60, 28, 10], [40, 300, 130, 150, 40, 13], [260, 560, 70, 60, 26, 10], [-20, 240, 220, 230, 46, 15], [220, 470, 170, 150, 34, 13]], G.m);
  s += bands([[-20, 170, 12, 14, 13, 8], [180, 420, 14, 20, 13, 7], [430, 620, 16, 12, 11, 7], [20, 220, 96, 104, 16, 10], [230, 430, 104, 100, 14, 10], [-20, 160, 176, 184, 18, 13], [140, 360, 210, 200, 18, 13]], G.l);
  s += bands([[-10, 120, 5, 6, 6, 6], [230, 380, 6, 8, 6, 6], [60, 180, 90, 94, 7, 8], [270, 390, 98, 96, 6, 8], [10, 110, 170, 174, 8, 10]], G.h);
  s += bands([[60, 260, 74, 84, 16, 10], [300, 480, 44, 50, 12, 9], [-20, 130, 146, 150, 18, 12], [180, 360, 250, 240, 20, 14]], G.o);
  // tufts over the slope
  const pts = [], T = { o: '', m: '', l: '' }; for (let i = 0; i < 4000 && pts.length < 130; i++) { const x = -20 + r() * 700, y = 670 + r() * 350, d = y - y0(x); if (d < 12 || pts.some(p => (p[0] - x) ** 2 + ((p[1] - y) * 1.9) ** 2 < 26 ** 2)) continue; pts.push([x, y]); }
  pts.sort((a, c) => a[1] - c[1]).forEach(([x, y]) => { const h = 8 + (y - 660) * .035 + r() * 5, k = 4 + (r() * 4 | 0); T[r() < .55 ? 'o' : 'm'] += tuft(x, y, h, k, r, 1.25); T.l += tuft(x - 1.5, y + 1, h * .72, Math.max(2, k - 2), r, .95); });
  s += F(T.m, G.m) + F(T.o, G.o) + F(T.l, G.h, .95);
  // rocks, with grass at their feet
  const ST = [[398, 862, 92, 52, 3], [452, 878, 52, 28, 5], [6, 834, 92, 58, 7], [58, 848, 44, 24, 8], [338, 968, 138, 78, 9], [416, 984, 66, 36, 10], [100, 992, 150, 84, 11], [560, 956, 66, 34, 13], [596, 966, 34, 17, 14], [234, 812, 40, 22, 15], [22, 1010, 90, 54, 17]].sort((a, c) => a[1] - c[1]); let foot = '', foot2 = '';
  ST.forEach(([x, y, w, h, g]) => { s += boulder(x, y, w, h, g); let f = '', f2 = ''; for (let X = x - w * .56; X < x + w * .6; X += 5 + r() * 5) { const H = 6 + r() * h * .28; r() < .6 ? f += tuft(X, y + 6 + r() * 4, H, 3, r, 1.15) : f2 += tuft(X, y + 7 + r() * 4, H * .9, 3, r, 1.05); } s += F(f, G.o) + F(f2, G.l); });
  // fallen flowers and petals, larger towards us
  const Z = [], inRock = (x, y) => ST.some(([a, c, w, h]) => Math.abs(x - a) < w * .55 && y > c - h * 1.05 && y < c + 10); for (let i = 0; i < 6000 && Z.length < 125; i++) { const x = -10 + r() * 690, y = 664 + r() * 356, d = y - y0(x); if (d < 8 || inRock(x, y) || b(x / 90 + y / 70, y / 30) < .34 + r() * .3) continue; const f = r() < .32, q = f ? 8 + (y - 660) * .03 + r() * 4 : 5.4 + (y - 660) * .016 + r() * 2.4; if (Z.some(p => Math.hypot(p[0] - x, (p[1] - y) * 1.7) < (p[2] + q) * .95)) continue; Z.push([x, y, q, f]); }
  // a few on the rocks
  [[388, 832, 7], [30, 794, 8], [318, 916, 9], [78, 930, 9], [128, 940, 7]].forEach(([x, y, q]) => Z.push([x, y, q, 0]));
  s += Z.sort((a, c) => a[1] - c[1]).map(([x, y, q, f], i) => { const t = Math.atan(inc(x)) * .6; return F(corps([[x - q * .6, y + q * .4, .2], [x + q * .4, y + q * .5, q * .13], [x + q * 1.25, y + q * .34, .2]]), G.o, .9) + (f ? fleur(x, y, q, { ax: -.86 - r() * .25, ay: t + (r() - .5) * .5, rot: r() * 6.28, coupe: .14 + r() * .2, ton: r() * .3 - .15, g: i + 700, w: .7, C: G.bloom }) : petale(x, y, q * 1.25, { ax: -.8 - r() * .3, ay: (r() - .5) * .6, rot: r() * 6.28, w: .7, C: G.bloom })); }).join('');
  return s;
};

const layers = at => {
  const L = (b, scale, draw, frame = 'back') => ({ box: b, frame, scale, svg: () => { P = at ? NIGHT : DAY; night = !!at; return draw(); } });
  return {
    ...(at ? { clouds: L([0, 0, 1536, 700], 1.5, clouds) } : { sky: L([0, 0, 1536, 1024], 1.5, sky) }),
    mountains: L([0, 330, 1536, 440], 1.5, mountains),
    'valley-back': L([0, 343, 1536, 681], 1.5, valleyBack),
    'valley-peak': L([160, 239, 1100, 760], 1.75, valleyPeak),
    'valley-front': L([0, 639, 1536, 385], 1.5, valleyFront),
    slope: L([0, 600, 920, 424], 1.75, slope, 'box'),
  };
};
module.exports = { layers };
