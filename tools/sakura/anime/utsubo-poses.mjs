// Utsubo in many poses, by the game's own code (../duel/fight/pose.js, body.js, chain.js), read as it is now.
//   node utsubo-poses.mjs [--poses=a,b] [--k=.3] [--cols=7] [--out=poses] [--cell=2000,2000,-440,-420] [--only=pieces] [--nochain]
//     [--big=2]  ->  o/utsubo/<out>.jpg
import { shoot, here } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const need = createRequire(import.meta.url),
  args = process.argv.slice(2),
  flag = (k, d) => {
    const a = args.find(q => q.startsWith('--' + k + '='));
    return a ? a.slice(k.length + 3) : d;
  };
process.env.MAXMS = process.env.MAXMS || '240000';
const S = { y: -170, p: 6, l: 14, n: -8, tw: 0.1, Su: -52, Sf: 66, w: 62, Nu: -128, Nf: 62, Lx: 190, Rx: -205, Rr: -8, ca: -96, cr: 250 },
  AIR = { Lk: 1, Rk: 1, y: 160 };
const POSES = {
  rest: { Su: -72.3, Sf: 7.7, Nu: -111, Nf: 31.7, w: 25.4, Lx: 124, Rx: -135 },
  guard: S,
  guard2: { ...S, y: -230, l: 24, tw: 0.5, Su: -20, Sf: 40, w: 80, Nu: 60, Nf: 60, ca: 120, cr: 300, Lx: 230, Rx: -240 },
  walk1: { ...S, y: -120, Lx: 260, Lr: 14, Rx: -120, Rr: -34 },
  walk2: { ...S, y: -100, Lx: 60, Rx: 40, Ry: 90, Rr: -30 },
  run1: {
    ...S,
    y: -90,
    l: 40,
    p: 20,
    n: 12,
    Lk: 1,
    Lh: -10,
    Ln: 70,
    Lr: 0,
    Rx: -260,
    Rr: -50,
    Su: -140,
    Sf: 80,
    Nu: -170,
    Nf: 30,
    w: -20,
    ca: 180,
    vx: 1500
  },
  run2: {
    ...S,
    y: -140,
    l: 42,
    p: 20,
    n: 14,
    Lx: 40,
    Rk: 1,
    Rh: -120,
    Rn: 110,
    Rr: -30,
    Su: -170,
    Sf: 40,
    Nu: 170,
    Nf: 20,
    w: 10,
    ca: 170,
    vx: 1500
  },
  lunge: {
    ...S,
    y: -330,
    p: 16,
    l: 40,
    n: -20,
    tw: 0.8,
    Lx: 440,
    Rx: -430,
    Rr: -46,
    Su: 4,
    Sf: 6,
    w: 20,
    Nu: 170,
    Nf: 16,
    f: 'shout',
    ca: 170,
    cr: 320
  },
  crouch: { ...S, y: -340, p: 10, l: 34, n: -26, Lx: 170, Rx: -200, Rr: -30, Su: -30, Sf: 90 },
  kneel: { ...S, y: -345, l: 6, Lx: 170, Rk: 0.95, Rh: -104, Rn: 96, Rr: -76, Su: -70, Sf: 30, Nu: -90, Nf: 40, w: -30, f: 'closed' },
  jump: {
    ...S,
    ...AIR,
    y: 260,
    Lh: -56,
    Ln: 40,
    Rh: -112,
    Rn: 40,
    Lr: -50,
    Rr: -60,
    Su: 80,
    Sf: 30,
    w: 140,
    Nu: 100,
    Nf: 30,
    ca: 60,
    vy: -900
  },
  tuck: {
    ...S,
    ...AIR,
    y: 200,
    p: 10,
    l: 40,
    n: 20,
    Lh: 26,
    Ln: 128,
    Rh: 10,
    Rn: 130,
    Lr: -20,
    Rr: -20,
    Su: -50,
    Sf: 60,
    Nu: -60,
    Nf: 80
  },
  dive: {
    ...S,
    ...AIR,
    y: 260,
    rot: 34,
    l: 10,
    Lh: -58,
    Ln: 2,
    Rh: -20,
    Rn: 120,
    Lr: -10,
    Rr: -40,
    Su: 140,
    Sf: 40,
    w: 150,
    Nu: 150,
    Nf: 30,
    f: 'shout',
    vx: 1200,
    vy: 900
  },
  kickhigh: {
    ...S,
    y: -40,
    l: -30,
    p: -14,
    n: 10,
    Lk: 1,
    Lh: 62,
    Ln: 4,
    Lr: 30,
    Rx: -60,
    Rr: -10,
    Su: -120,
    Sf: 60,
    w: -10,
    Nu: -150,
    Nf: 40,
    f: 'shout'
  },
  kickmid: {
    ...S,
    y: -60,
    l: -22,
    p: -10,
    Rk: 1,
    Rh: 6,
    Rn: 4,
    Rr: 20,
    Lx: -30,
    Lr: 0,
    Su: -140,
    Sf: 60,
    Nu: -40,
    Nf: 100,
    w: -40,
    tw: -0.4
  },
  sweep: { ...S, y: -385, l: 34, p: 20, Lk: 1, Lh: -21, Ln: 0, Lr: 30, Rx: -120, Rr: -30, Su: -120, Sf: 20, w: 60, Nu: -110, Nf: 10 },
  armsup: { ...S, y: -40, l: -8, Su: 96, Sf: 10, w: 150, Nu: 84, Nf: 14, N: 'open', f: 'shout', ca: 80 },
  armsback: { ...S, l: 30, Su: 172, Sf: -4, w: 190, Nu: 188, Nf: 6, S: '', N: 'fist', ca: 180 },
  cross: { ...S, l: 8, Su: -40, Sf: 118, w: 100, Nu: -24, Nf: 110, N: 'fist', tw: 0.4 },
  slashtop: { ...S, y: -60, l: -16, n: 8, tw: -0.5, Su: 118, Sf: 46, w: 200, Nu: -20, Nf: 40, Lx: 150 },
  slashend: {
    ...S,
    y: -240,
    l: 46,
    p: 14,
    n: -20,
    tw: 0.9,
    Su: -34,
    Sf: 6,
    w: -42,
    Nu: 160,
    Nf: 40,
    Lx: 330,
    Rx: -260,
    Rr: -40,
    f: 'shout',
    ca: 150
  },
  rising: { ...S, y: -30, l: -14, tw: 0.7, Su: 64, Sf: 10, w: 84, Nu: -150, Nf: 40, Lx: 130, Rx: -130, Rr: -34, f: 'shout' },
  throwW: { ...S, y: -190, l: 26, tw: 1, Su: -160, Sf: 50, w: 100, Nu: 2, Nf: 2, N: 'open', Lx: 280, ca: 2, cr: 620, f: 'shout' },
  elbow: { ...S, tw: 0.8, Nu: 6, Nf: 136, N: 'fist', Su: -100, Sf: 60, Lx: 260 },
  bend140: { ...S, Su: 10, Sf: 140, Nu: 20, Nf: 140, w: 170, y: -20 },
  parry: { ...S, l: -10, n: 6, Su: 20, Sf: 80, w: 130, Nu: 14, Nf: 66, y: -120 },
  hithigh: { ...S, y: -60, l: -30, p: -12, n: -46, tw: -0.45, Su: -34, Sf: 36, Nu: -46, Nf: 46, w: -30, Rx: -280, Lr: 12, f: 'hurt' },
  hitlow: { ...S, y: -110, l: 46, p: -14, n: 34, Su: -120, Sf: 70, Nu: -104, Nf: 84, w: -64, f: 'hurt' },
  fly: {
    ...S,
    ...AIR,
    y: 200,
    rot: -62,
    l: -20,
    n: -36,
    Lh: -14,
    Ln: 28,
    Rh: -48,
    Rn: 44,
    Su: 44,
    Sf: 22,
    Nu: 88,
    Nf: 24,
    w: 60,
    f: 'hurt',
    vx: -900
  },
  lie: {
    ...S,
    rot: -88,
    y: -490,
    p: -4,
    l: -3,
    n: -8,
    Lk: 1,
    Lh: -78,
    Ln: 22,
    Lr: 60,
    Rk: 1,
    Rh: -96,
    Rn: 8,
    Rr: 66,
    Su: -150,
    Sf: 18,
    Nu: -40,
    Nf: 20,
    w: -140,
    f: 'closed',
    N: 'open',
    cr: 300,
    ca: -170
  },
  salto1: { ...S, ...AIR, y: 200, rot: 70, l: 44, n: 30, Lh: 20, Ln: 130, Rh: 6, Rn: 132, Su: -30, Sf: 90, Nu: -40, Nf: 100, vx: 700 },
  salto2: { ...S, ...AIR, y: 260, rot: 170, l: 44, n: 30, Lh: 20, Ln: 130, Rh: 6, Rn: 132, Su: -30, Sf: 90, Nu: -40, Nf: 100, vx: 700 },
  salto3: { ...S, ...AIR, y: 200, rot: 270, l: 30, n: 20, Lh: -10, Ln: 90, Rh: -40, Rn: 80, Su: -60, Sf: 50, Nu: -90, Nf: 50, vx: 700 },
  farback: { ...S, l: 30, Su: 172, Sf: -4, w: 190, Nu: 60, Nf: 60, order: 'far' },
  faceguard: { ...S, l: 4, y: -120, Su: 6, Sf: 100, w: 120, Nu: 20, Nf: 104, N: 'fist', order: 'face' },
  armsup2: { ...S, y: -40, l: -8, Su: 96, Sf: 10, w: 150, Nu: 84, Nf: 14, N: 'open', f: 'shout', ca: 80, order: 'up' },
  kickbare: {
    ...S,
    y: -40,
    l: -30,
    p: -14,
    n: 10,
    Lk: 1,
    Lh: 62,
    Ln: 4,
    Lr: 30,
    Rx: -60,
    Rr: -10,
    Su: -120,
    Sf: 60,
    w: -10,
    Nu: -150,
    Nf: 40,
    f: 'shout',
    order: 'kick'
  },
  open: {
    ...S,
    y: -120,
    l: -10,
    n: -12,
    Su: -4,
    Sf: 12,
    w: 40,
    S: 'open',
    Nu: 176,
    Nf: -10,
    N: 'open',
    Lx: 210,
    Rx: -210,
    f: 'shout',
    ca: 170
  },
  win: { ...S, y: -10, l: -6, n: -10, Su: -84, Sf: 20, w: -70, Nu: -60, Nf: 70, Lx: 100, Rx: -80 },
  split: { ...S, ...AIR, y: 240, Lh: 4, Ln: 2, Rh: 176, Rn: 4, Lr: -20, Rr: -40, Su: 150, Sf: 10, Nu: 30, Nf: 10, w: 160 },
  backarm: { ...S, order: 'back', l: 26, tw: 0.6, Nu: 200, Nf: -4, Su: 10, Sf: 20, w: 60 }
};
// her own numbers in the game (../duel/fight/utsubo.js): g_S, g_C, g_RUN, g_GUARD...; and of each blow, the postures it goes through:
// g_K_1, g_K_2...
{
  const own = new Function(
      'AMBER_',
      'cycle',
      'c_',
      readFileSync(resolve(here, '../duel/fight/utsubo.js'), 'utf8').replace('CH.utsubo =', 'return')
    )('', () => 0),
    g = own.S;
  for (const n of ['S', 'C', 'GUARD', 'CGUARD', 'JOLT', 'PARRY', 'RUN']) POSES['g_' + n] = { ...g, ...own[n] };
  for (const n of ['AIR', 'TUCK', 'DROP', 'BALL']) POSES['g_' + n] = { ...g, ...own.AIR, ...own[n], Lk: 1, Rk: 1, y: 240 };
  const src = own.blows.toString(),
    blow = (F, o, from) => ({ ...o, from }),
    all = new Function('blow', 'three', 'DIVE', 'F', 'S', 'C', `return ({${src}}).blows.call(F, S, C)`)(
      blow,
      (k, f) => ({ [k + 1]: f(1), [k + 2]: f(2) }),
      [],
      own,
      g,
      own.C
    );
  for (const n in all)
    (all[n].keys || []).forEach((q, i) => {
      POSES[`g_${n}_${i + 1}`] = { ...(i ? POSES[`g_${n}_${i}`] : all[n].air ? { ...POSES.g_AIR } : all[n].from || g), ...q[1] };
    });
}
for (let i = 0; i < 8; i++) {
  POSES['a' + i * 45] = { ...POSES.rest, Su: -90 + i * 45, Sf: 0, w: -90 + i * 45 + 90, Nu: -90 - i * 45, Nf: 0 };
  POSES['e' + i * 20] = { ...POSES.rest, Su: -60, Sf: i * 20, w: -60 + i * 20 + 80, Nu: -70, Nf: i * 20 };
  POSES['k' + i * 20] = {
    ...POSES.rest,
    y: 100,
    Lk: 1,
    Lh: -40 + i * 8,
    Ln: i * 20,
    Lr: -10,
    Rk: 1,
    Rh: -100 + i * 8,
    Rn: i * 20,
    Rr: -10
  };
}
const names = flag(
  'poses',
  Object.keys(POSES)
    .filter(n => !/^[aek]\d+$|^g_/.test(n))
    .join()
)
  .split(',')
  .flatMap(n =>
    n === 'arms'
      ? [...Array(8)].map((_, i) => 'a' + i * 45)
      : n === 'elbows'
        ? [...Array(8)].map((_, i) => 'e' + i * 20)
        : n === 'knees'
          ? [...Array(8)].map((_, i) => 'k' + i * 20)
          : [n]
  );
const V = need('./utsubo-front34.js'),
  { sheet } = need('./sheet.js'),
  R = V.RIG,
  P = { ...V.parts('night') },
  rects = {},
  w = V.weapon('night'),
  c = V.chain('night'),
  extra = { blade: w, link: c.link, linkSide: c.side, weight: c.weight };
for (const n in R.pieces) rects[n] = R.pieces[n].rect;
for (const n in extra) {
  rects[n] = [0, 0, extra[n].w, extra[n].h];
  P[n] = extra[n].svg;
}
if (flag('only')) for (const n in P) if (!flag('only').split(',').includes(n)) P[n] = '<g/>';
let ph = 1024,
  s;
try {
  s = sheet(P, rects, 2048, ph);
  if (2048 / s.size[0] < 0.9) throw 0;
} catch (e) {
  ph = 2048;
  s = sheet(P, rects, 2048, ph);
}
for (const n in extra)
  if (n !== 'blade')
    s.places[n].splice(
      4,
      4,
      extra[n].x === undefined ? -extra[n].w / 2 : extra[n].x,
      extra[n].y === undefined ? -extra[n].h / 2 : extra[n].y,
      extra[n].w,
      extra[n].h
    );
console.log(Object.keys(rects).length, 'pieces, sheet 2048x' + ph, 'scale', (2048 / s.size[0]).toFixed(2));
const big = +flag('big', 1),
  k = +flag('k', 0.3),
  cols = +flag('cols', 7),
  cell = flag('cell', '2000,2000,-440,-420').split(',').map(Number),
  cw = Math.round(cell[0] * k),
  ch = Math.round(cell[1] * k),
  rows = Math.ceil(names.length / cols),
  W = cw * Math.min(cols, names.length),
  H = ch * rows;
const src = f => readFileSync(resolve(here, '../duel/fight', f), 'utf8'),
  clean = t => t.replace(/<\/script/g, '<\\/script');
const canvas = id => `<canvas id=${id} width=${W} height=${H} style="position:absolute;left:0;top:0"></canvas>`;
const html = `<body style="margin:0;background:#3a427f">${canvas('c')}${canvas('t')}
<script>window.BUSY=1;window.onerror=(m,f,l)=>{console.error(m+' '+l);BUSY=0}</script><script>
const TAU = Math.PI * 2,
  cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v),
  lerp = (a, b, t) => a + (b - a) * t,
  ap = (m, x, y) => [m[0] * x + m[1] * y + m[2], m[3] * x + m[4] * y + m[5]],
  mul = (A, B) => [
    A[0] * B[0] + A[1] * B[3],
    A[0] * B[1] + A[1] * B[4],
    A[0] * B[2] + A[1] * B[5] + A[2],
    A[3] * B[0] + A[4] * B[3],
    A[3] * B[1] + A[4] * B[4],
    A[3] * B[2] + A[4] * B[5] + A[5]
  ],
  tr = (x, y) => [1, 0, x, 0, 1, y],
  sc = (a, b = a) => [a, 0, 0, 0, b, 0],
  ro = a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0],
  sm01 = (a, b, x) => {
    const u = cl((x - a) / (b - a));
    return u * u * (3 - 2 * u);
  },
  rnd = (a, b) => a + Math.random() * (b - a);
const gl = document
  .getElementById('c')
  .getContext('webgl', { preserveDrawingBuffer: true, antialias: true, premultipliedAlpha: true });
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
const prog = (V, F) => {
  const p = gl.createProgram();
  for (const [t, s] of [
    [gl.VERTEX_SHADER, V],
    [gl.FRAGMENT_SHADER, F]
  ]) {
    const o = gl.createShader(t);
    gl.shaderSource(o, s);
    gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
    gl.attachShader(p, o);
  }
  gl.bindAttribLocation(p, 0, 'a');
  gl.bindAttribLocation(p, 1, 'c');
  gl.linkProgram(p);
  return p;
};
const P2 = prog(
    'attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 p=vec3(a,1.);' +
      'gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}',
    'precision mediump float;varying vec2 v;uniform sampler2D T;uniform vec4 tint;uniform float N,al;' +
      'void main(){vec4 c=texture2D(T,v);c.rgb=mix(c.rgb,tint.rgb*c.a,tint.a);gl_FragColor=c*al;}'
  ),
  U2 = Object.fromEntries(['m0', 'm1', 'tint', 'N', 'T', 'al'].map(n => [n, gl.getUniformLocation(P2, n)])),
  pr = P2;
const quadBuf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(8), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.enable(gl.BLEND);
gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
gl.enable(gl.SCISSOR_TEST);
let CLIP;
const quads_ = () => {
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
};
</script>${['pose.js', 'body.js', 'chain.js'].map(f => `<script>${clean(src(f))}</script>`).join('')}<script>
(async () => {
  try {
    const RIG = ${JSON.stringify(R)},
      D = ${JSON.stringify({ size: s.size, places: s.places })},
      WP = ${JSON.stringify([w.x, w.y, w.w, w.h])},
      POSES = ${JSON.stringify(names.map(n => POSES[n]))},
      NAMES = ${JSON.stringify(names)};
    const im = new Image();
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(document.getElementById('sheet').textContent);
    await im.decode();
    const cv = document.createElement('canvas');
    cv.width = 2048 * ${big};
    cv.height = ${ph} * ${big};
    cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
    const TIP = [300, 6],
      L = makeLook(RIG, D, WP, cv),
      T = document.getElementById('t').getContext('2d'),
      F = { whip: 640, weapon: { tip: TIP } };
    POSES.forEach((q0, i) => {
      const X = (i % ${cols}) * ${cw},
        Y = Math.floor(i / ${cols}) * ${ch};
      gl.viewport(X, ${H} - Y - ${ch}, ${cw}, ${ch});
      gl.scissor(X, ${H} - Y - ${ch}, ${cw}, ${ch});
      const g = (i + Math.floor(i / ${cols})) % 2;
      gl.clearColor(g ? 0.245 : 0.227, g ? 0.28 : 0.259, g ? 0.53 : 0.498, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      CLIP = [2 / ${cw}, 0, -1, 0, -2 / ${ch}, 1];
      const q = { ...FULL, ...q0 },
        o = makeBody({ front34: L }),
        rope = makeRope();
      face(o, 'front34', 1);
      let b;
      for (let n = 0; n < 70; n++) {
        const t = n / 60 + 3;
        b = o.look.fk(q, t, F);
        setBones(o, b, F);
        if (q0.order) o.order = q0.order;
        simBody(o, b, t, 1 / 60, 0.7, (-(q0.vx || 0) / 60) * -1 * -1, (q0.vy || 0) / 60);
        stepRope(rope, null, ap(b.blade, ...TIP), b.weight, 1 / 60, 1480, 640);
      }
      skinBody(o);
      const M = mul(sc(${k}), tr(${-cell[2]}, ${-cell[3]}));
      drawBody(o, M, 1, [0, 0, 0, 0]);
      if (${!args.includes('--nochain')}) drawRope(rope, o, M, 1, [0, 0, 0, 0], 1);
      T.strokeStyle = '#8fa';
      T.globalAlpha = 0.35;
      T.beginPath();
      T.moveTo(X, Y + ${1480 - cell[3]} * ${k});
      T.lineTo(X + ${cw}, Y + ${1480 - cell[3]} * ${k});
      T.stroke();
      T.globalAlpha = 1;
      T.fillStyle = '#fff';
      T.font = '13px sans-serif';
      T.fillText(NAMES[i], X + 6, Y + 16);
    });
  } catch (e) {
    console.error(e.stack || e);
  }
  window.BUSY = 0;
})();
</script>`;
const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" width="${2048 * big}" height="${ph * big}" ` +
  `viewBox="0 0 ${s.size[0]} ${s.size[1]}" preserveAspectRatio="none" fill="none">${s.svg}</svg>`;
await shoot([
  {
    html: html.replace('<script>window.BUSY=1', () => `<script type="text/plain" id=sheet>${svg}</script><script>window.BUSY=1`),
    w: W,
    h: H,
    bg: '#3a427f',
    out: `utsubo/${flag('out', 'poses')}.jpg`
  }
]);
process.exit(0);
