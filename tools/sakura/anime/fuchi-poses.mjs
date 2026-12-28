// Fuchi in many poses, by the game's own code (../duel/fight/pose.js, body.js), read as it is now.
//   node fuchi-poses.mjs [--poses=a,b] [--k=.3] [--cols=5] [--out=poses] [--art] [--noweapon] [--only=pieces] [--cell=w,h,x,y] [--big=2]
//   ->  o/fuchi/<out>.jpg. In place of a name: game, blows (his postures and blows as the game has them); arms, elbows, knees, hips, neck
//   (eight of each, to look at one joint)
import { shoot, here } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const need = createRequire(import.meta.url),
  args = process.argv.slice(2);
const flag = (k, d) => {
  const a = args.find(q => q.startsWith('--' + k + '='));
  return a ? a.slice(k.length + 3) : d;
};
process.env.MAXMS = process.env.MAXMS || '100000';

// his guard (vis: 0, nothing in his hands), then what is thrown at a skeleton that must not open anywhere
const G = {
  y: -110,
  p: 4,
  l: 16,
  n: 4,
  ht: 4,
  tw: 0.15,
  Su: -30,
  Sf: 62,
  Sh: 20,
  S: 'open',
  w: -90,
  Nu: -58,
  Nf: 66,
  Nh: 10,
  N: 'open',
  Lx: 200,
  Rx: -190,
  vis: 0
};
const AIR = { Lk: 1, Rk: 1 };
const POSES = {
  rest: { Su: -80, Sf: 8, Nu: -98, Nf: 12, Lx: 96, Rx: -110, vis: 0 },
  guard: G,
  squat: { ...G, y: -230, p: 0, l: 10, n: 6, Su: -62, Sf: 40, Sh: 0, Nu: -96, Nf: 34, Nh: 0, S: 'fist', N: 'fist', Lx: 230, Rx: -230 },
  // the wrestler's own: both knees out, his weight between them (the legs told by their angles)
  shiko: {
    ...G,
    y: -150,
    p: 2,
    l: 14,
    n: 4,
    Lk: 1,
    Lh: -18,
    Ln: 74,
    Lr: 0,
    Rk: 1,
    Rh: -160,
    Rn: -68,
    Rr: 0,
    Su: -56,
    Sf: 30,
    Sh: 0,
    Nu: -120,
    Nf: 40,
    Nh: 0,
    S: 'fist',
    N: 'fist'
  },
  shiko2: { ...G, y: -90, l: 6, Lk: 1, Lh: -34, Ln: 58, Lr: 0, Rk: 1, Rh: -140, Rn: -48, Rr: 0 },
  crouch: { ...G, y: -250, p: 8, l: 36, n: 0, Lx: 210, Rx: -210, Su: -20, Sf: 60, Nu: -50, Nf: 60 },
  palm: { ...G, y: -130, l: 26, tw: -0.5, Su: 2, Sf: 4, Sh: 74, Nu: -130, Nf: 70, Lx: 260, Rx: -220, Rr: -26, f: 'shout' },
  palm2: { ...G, y: -130, l: 30, tw: 1, Su: -130, Sf: 90, Nu: 6, Nf: 2, Nh: 76, Lx: 260, Rx: -220, Rr: -30, f: 'shout' },
  palmup: { ...G, y: -40, l: -4, tw: 0.8, Nu: 58, Nf: 8, Nh: 60, Su: -110, Sf: 70, Lx: 180, Rx: -170, Rr: -30, f: 'shout' },
  sweep: { ...G, y: -150, l: 34, p: 10, tw: 0.9, Nu: -14, Nf: 0, Nh: 0, Su: -150, Sf: 40, Lx: 270, Rx: -240, Rr: -30, f: 'shout' },
  sweep2: { ...G, y: -170, l: 30, p: 8, tw: -0.6, Su: -34, Sf: -6, Sh: 0, Nu: 196, Nf: 8, Nh: 0, Lx: 250, Rx: -240, Rr: -20 },
  wide: { ...G, y: -90, l: -6, n: -4, Su: 14, Sf: 4, Sh: 0, Nu: 166, Nf: -4, Nh: 0, f: 'shout' },
  armsup: { ...G, y: -20, l: -8, n: -8, Su: 74, Sf: 26, Sh: 0, Nu: 70, Nf: 30, Nh: 0, f: 'shout', order: 'face' },
  clap: { ...G, y: -120, l: 24, tw: 0.4, Su: 14, Sf: 6, Sh: 60, Nu: 12, Nf: 4, Nh: 60, order: 'front' },
  grab: { ...G, y: -150, l: 34, p: 8, tw: 0.5, Su: -8, Sf: 20, S: 'fist', Nu: -14, Nf: 20, Nh: 0, N: 'grip', Lx: 250, Rx: -230 },
  bow: {
    ...G,
    y: -30,
    p: 10,
    l: 44,
    n: 66,
    ht: 20,
    Su: -70,
    Sf: 10,
    Sh: 0,
    Nu: -80,
    Nf: 10,
    Nh: 0,
    S: 'fist',
    N: 'rest',
    Lx: 90,
    Rx: -100,
    f: 'closed'
  },
  jump: { ...G, ...AIR, y: 260, l: 14, Lh: -30, Ln: 80, Rh: -70, Rn: 80, Lr: -20, Rr: -30, Su: 50, Sf: 20, Nu: 130, Nf: -20, vy: -900 },
  drop: {
    ...G,
    ...AIR,
    y: 240,
    l: 20,
    p: 10,
    Lh: 10,
    Ln: 90,
    Rh: -10,
    Rn: 100,
    Lr: 10,
    Rr: 10,
    Su: 120,
    Sf: 20,
    Nu: 110,
    Nf: 20,
    vy: 1200,
    f: 'shout'
  },
  kick: { ...G, y: -20, l: -18, p: -10, Lk: 1, Lh: 10, Ln: 10, Lr: 50, Rx: -40, Su: -120, Sf: 40, Nu: -150, Nf: 40, order: 'kick' },
  stomp: { ...G, y: 0, l: -14, p: -4, Lx: 120, Rk: 1, Rh: 20, Rn: 50, Rr: 30, Su: -20, Sf: 30, Nu: 190, Nf: 10, order: 'kick' },
  roll: { ...G, ...AIR, y: -140, rot: 100, l: 60, p: 20, n: 40, Lh: 40, Ln: 130, Rh: 30, Rn: 130, Su: -30, Sf: 90, Nu: -40, Nf: 90 },
  hit: { ...G, y: -60, l: -24, p: -10, n: -24, tw: -0.4, Su: -40, Sf: 40, Nu: -60, Nf: 50, Rx: -210, f: 'hurt' },
  hitlow: { ...G, y: -130, l: 44, p: -6, n: 30, Su: -110, Sf: 60, Nu: -100, Nf: 80, S: 'fist', f: 'hurt' },
  kneel: {
    ...G,
    y: -270,
    p: 4,
    l: 22,
    n: 26,
    Lx: 150,
    Rx: -200,
    Rr: -60,
    Su: -70,
    Sf: 10,
    Nu: -80,
    Nf: 10,
    Sh: 0,
    Nh: 0,
    S: 'fist',
    N: 'fist',
    f: 'closed'
  },
  fly: {
    ...G,
    ...AIR,
    y: 200,
    rot: -62,
    l: -16,
    n: -20,
    Lh: -20,
    Ln: 30,
    Rh: -50,
    Rn: 40,
    Su: 40,
    Sf: 20,
    Nu: 88,
    Nf: 20,
    f: 'hurt',
    vx: -900
  },
  // on his back he lies on the round of his shell: his hips stay high (never lower than -95)
  lie: {
    ...G,
    ...AIR,
    rot: -86,
    y: -95,
    p: -4,
    l: -2,
    n: 10,
    Lh: -40,
    Ln: 60,
    Lr: 30,
    Rh: -70,
    Rn: 50,
    Rr: 30,
    Su: -150,
    Sf: 10,
    Nu: -30,
    Nf: 14,
    Sh: 0,
    Nh: 0,
    f: 'closed'
  },
  shell: { ...G, ...AIR, y: -340, p: 0, l: 0, order: 'shell' },
  walk1: { ...G, Lx: 240, Lr: 14, Rx: -140, Rr: -30 },
  walk2: { ...G, Lx: 60, Rx: 10, Ry: 50, Rr: -20 },
  run: { ...G, y: -100, l: 38, p: 14, n: -10, Lk: 1, Lh: 0, Ln: 70, Lr: 0, Rx: -230, Rr: -44, Su: -130, Sf: 40, Nu: -30, Nf: 70, vx: 1500 },
  gourd: { ...G, y: -60, l: 0, Su: -6, Sf: 10, Sh: 0, S: '', w: -90, vis: 1, Nu: -120, Nf: 70, N: 'fist' },
  swing: { ...G, y: -120, l: 24, tw: 0.5, Su: 10, Sf: 10, Sh: 0, S: '', w: 4, vis: 1, Nu: 190, Nf: 10, Lx: 240, Rx: -220, f: 'shout' },
  back: { ...G, order: 'back', l: 22, tw: 0.6, Nu: 196, Nf: -4, Su: 6, Sf: 10 },
  far: { ...G, order: 'far', l: 20, Su: 176, Sf: -4, Nu: 40, Nf: 40 }
};
for (let i = 0; i < 8; i++) {
  const a = i * 45,
    e = i * 18;
  POSES['a' + a] = { ...POSES.rest, Su: -90 + a, w: -90, Nu: -90 - a, Nf: 0 };
  POSES['e' + e] = { ...POSES.rest, Su: -60, Sf: e, w: -90, Nu: -70, Nf: e, N: 'grip' };
  POSES['k' + e] = { ...POSES.rest, y: 40, ...AIR, Lh: -60 + i * 10, Ln: i * 14, Lr: -10, Rh: -100 + i * 8, Rn: i * 14, Rr: -10 };
  POSES['h' + i] = { ...POSES.rest, y: -i * 32, l: i * 4 };
  POSES['n' + i] = { ...POSES.rest, n: -56 + i * 16, ht: (56 - i * 16) * (i % 2 ? 0.3 : 0.9), f: i % 2 ? 'shout' : 'calm' };
}
// the game's own numbers, out of his file (../duel/fight/fuchi.js), run with nothing around it: his postures (g...), then every key of his
// blows (sL.1: the second key of L), a pose keeping what the keys before it changed. Feet are told from where the move began: x is taken
// off them
const KEYS = {};
try {
  const vm = need('node:vm'),
    any = () => new Proxy(() => 0, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : any()), apply: () => any() });
  const blow = (F, o, base) => ({ ...o, base }),
    three = (n, f) => ({ [n]: f(0) }),
    waits = (F, n, q) => ({ keys: [[0, q]] });
  const box = { CH: {}, blow, three, waits, DIVE: [], Math, Array, Object };
  vm.runInNewContext(
    readFileSync(resolve(here, '../duel/fight/fuchi.js'), 'utf8'),
    new Proxy(box, { has: () => true, get: (t, k) => (k in t ? t[k] : k in globalThis ? globalThis[k] : any()) })
  );
  const H = box.CH.fuchi,
    on = (q, o = {}) => {
      const r = { ...H.S, ...q, ...o },
        x = r.x || 0;
      return { ...r, x: 0, Lx: r.Lx - x, Rx: r.Rx - x };
    };
  for (const k of ['S', 'C', 'GUARD', 'CGUARD', 'PARRY', 'RUN', 'AIR', 'DROP', 'TUCK', 'BALL'])
    KEYS['g' + k] = on(H[k], /AIR|DROP|TUCK|BALL/.test(k) ? { Lk: 1, Rk: 1, y: 260 } : {});
  for (const [n, b] of Object.entries(H.blows(H.S, H.C))) {
    let q = { ...(b.base || H.S), ...(b.air ? { ...H.AIR, Lk: 1, Rk: 1, y: 260 } : {}) };
    (b.keys || []).forEach(([, d], i) => {
      q = { ...q, ...d };
      KEYS[`s${n}.${i}`] = on(q, b.kick ? { order: 'kick' } : {});
    });
  }
  // the low kick, drawn back and brought home: the knee high, or the foot goes under the ground
  KEYS.gCKa = on(H.C, { y: -170, l: 10, Rk: 1, Rh: 0, Rn: 100, Rr: -10 });
  KEYS.gCKb = on(H.C, { y: -170, l: 10, Rk: 1, Rh: -16, Rn: 128, Rr: -40 });
  Object.assign(POSES, KEYS);
} catch (e) {
  console.log('the game has no file of his yet:', e.message);
}
const GROUP = { arms: 'a', elbows: 'e', knees: 'k', hips: 'h', neck: 'n' };
const names = flag(
  'poses',
  Object.keys(POSES)
    .filter(n => !KEYS[n] && !/^[aekhn]\d+$/.test(n))
    .join()
)
  .split(',')
  .flatMap(n =>
    n === 'game' || n === 'blows'
      ? Object.keys(KEYS).filter(q => q[0] === n[0].replace('b', 's'))
      : GROUP[n]
        ? Object.keys(POSES).filter(q => new RegExp(`^${GROUP[n]}\\d+$`).test(q))
        : [n]
  );

// the sheet of pieces, as bodies.mjs makes it
const base = need('./fuchi-front34.js'),
  V = args.includes('--art') ? { ...base, ...need('./fuchi-art.js') } : base;
const { sheet } = need('./sheet.js'),
  R = base.RIG,
  P = { ...V.parts('night') },
  w = V.weapon('night'),
  rects = { blade: [0, 0, w.w, w.h] };
P.blade = args.includes('--noweapon') ? '<g/>' : w.svg;
for (const n in R.pieces) rects[n] = R.pieces[n].rect;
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
console.log(Object.keys(rects).length, 'pieces, sheet 2048x' + ph, 'scale', (2048 / s.size[0]).toFixed(2));
const big = +flag('big', 1),
  k = +flag('k', 0.3),
  cols = +flag('cols', 5),
  cell = flag('cell', '1700,1420,-330,140').split(',').map(Number);
const cw = Math.round(cell[0] * k),
  ch = Math.round(cell[1] * k),
  W = cw * Math.min(cols, names.length),
  H = ch * Math.ceil(names.length / cols);

const src = f => readFileSync(resolve(here, '../duel/fight', f), 'utf8').replace(/<\/script/g, '<\\/script');
const HELP = `const TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ap=(m,x,y)=>[m[0]*x+m[1]*y+m[2],m[3]*x+m[4]*y+m[5]],
mul=(A,B)=>[A[0]*B[0]+A[1]*B[3],A[0]*B[1]+A[1]*B[4],A[0]*B[2]+A[1]*B[5]+A[2],
  A[3]*B[0]+A[4]*B[3],A[3]*B[1]+A[4]*B[4],A[3]*B[2]+A[4]*B[5]+A[5]],
tr=(x,y)=>[1,0,x,0,1,y],sc=(a,b=a)=>[a,0,0,0,b,0],ro=a=>[Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a),0],
sm01=(a,b,x)=>{const u=cl((x-a)/(b-a));return u*u*(3-2*u)},rnd=(a,b)=>a+Math.random()*(b-a);
const gl=document.getElementById('c').getContext('webgl',{preserveDrawingBuffer:true,antialias:true,premultipliedAlpha:true});
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1);
const prog=(V,F)=>{const p=gl.createProgram();for(const [t,s] of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){
  const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);
  if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'a');gl.bindAttribLocation(p,1,'c');gl.linkProgram(p);return p};
const P2=prog('attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 p=vec3(a,1.);'+
'gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}',
  'precision mediump float;varying vec2 v;uniform sampler2D T;uniform vec4 tint;uniform float N,al;'+
  'void main(){vec4 c=texture2D(T,v);c.rgb=mix(c.rgb,tint.rgb*c.a,tint.a);gl_FragColor=c*al;}');
const U2=Object.fromEntries(['m0','m1','tint','N','T','al'].map(n=>[n,gl.getUniformLocation(P2,n)])),pr=P2;
const quadBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(8),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.SCISSOR_TEST);let CLIP;`;
const DATA = `const RIG=${JSON.stringify(R)},D=${JSON.stringify({ size: s.size, places: s.places })},
WP=${JSON.stringify([w.x, w.y, w.w, w.h])};
const POSES=${JSON.stringify(names.map(n => POSES[n]))},NAMES=${JSON.stringify(names)};`;
const DRAW = `const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+
encodeURIComponent(document.getElementById('sheet').textContent);
await im.decode();const cv=document.createElement('canvas');cv.width=2048*${big};cv.height=${ph}*${big};
cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
const L=makeLook(RIG,D,WP,cv),T=document.getElementById('t').getContext('2d'),F={weapon:{tip:[330,0]}};
POSES.forEach((q0,i)=>{const X=(i%${cols})*${cw},Y=Math.floor(i/${cols})*${ch},g=(i+Math.floor(i/${cols}))%2;
 gl.viewport(X,${H}-Y-${ch},${cw},${ch});gl.scissor(X,${H}-Y-${ch},${cw},${ch});
 gl.clearColor(g?.245:.227,g?.28:.259,g?.53:.498,1);gl.clear(gl.COLOR_BUFFER_BIT);CLIP=[2/${cw},0,-1,0,-2/${ch},1];
 const q={...FULL,...q0},o=makeBody({front34:L});face(o,'front34',1);
 for(let n=0;n<70;n++){const t=n/60+3,b=o.look.fk(q,t,F);setBones(o,b,F);if(q0.order)o.order=q0.order;
  simBody(o,b,t,1/60,.7,-(q0.vx||0)/60,(q0.vy||0)/60)}
 skinBody(o);drawBody(o,mul(sc(${k}),tr(${-cell[2]},${-cell[3]})),1,[0,0,0,0]);
 const y=Y+${1480 - cell[3]}*${k};T.strokeStyle='#8fa';T.globalAlpha=.35;T.beginPath();T.moveTo(X,y);T.lineTo(X+${cw},y);T.stroke();
 T.globalAlpha=1;T.fillStyle='#fff';T.font='13px sans-serif';T.fillText(NAMES[i],X+6,Y+16)})`;
const canvas = id => `<canvas id=${id} width=${W} height=${H} style="position:absolute;left:0;top:0"></canvas>`;
const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" width="${2048 * big}" height="${ph * big}" viewBox="0 0 ${s.size[0]} ${s.size[1]}" ` +
  `preserveAspectRatio="none" fill="none">${s.svg}</svg>`;
const html = `<body style="margin:0;background:#3a427f">${canvas('c')}${canvas('t')}<script type="text/plain" id=sheet>${svg}</script>
<script>window.BUSY=1;window.onerror=(m,f,l)=>{console.error(m+' '+l);BUSY=0}</script><script>${HELP}</script>
<script>${src('effects.js').match(/const quads_ = [^]*?\n};/)[0]}</script>
<script>${src('pose.js')}</script><script>${src('body.js')}</script>
<script>(async()=>{try{${DATA}${DRAW}}catch(e){console.error(e.stack||e)}window.BUSY=0})()</script>`;
await shoot([{ html, w: W, h: H, bg: '#3a427f', out: `fuchi/${flag('out', 'poses')}.jpg` }]);
process.exit(0);
