// Hyōga in many poses, by the game's own code (../duel/fight/pose.js, body.js), read as it is now.
//   node hyoga-poses.mjs [--poses=a,b] [--k=.3] [--cols=5] [--out=poses] [--art] [--noweapon] [--only=pieces] [--cell=w,h,x,y] [--big=2]
//   ->  o/hyoga/<out>.jpg. In place of a name: game, blows (his postures and blows as the game has them); arms, elbows, knees, hips, neck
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
process.env.MAXMS = process.env.MAXMS || '240000';

// his guard, then what is thrown at a skeleton that must not open anywhere. ht = -n keeps his bill level when his neck leans
const G = { y: -40, p: 3, l: 8, n: 10, ht: -8, tw: 0.1, Su: -62, Sf: 44, w: 24, Nu: -112, Nf: 30, Lx: 130, Rx: -120, Rr: 0 };
const AIR = { Lk: 1, Rk: 1 };
const POSES = {
  rest: { Su: -72, Sf: 0, w: 14, Nu: -112, Nf: 22, Lx: 72, Rx: -90 },
  guard: G,
  crouch: { ...G, y: -170, p: 6, l: 20, n: -14, ht: 6, Su: -40, Sf: 60, w: 40, Lx: 150, Rx: -160 },
  high: { ...G, y: -10, l: -14, n: -8, ht: 6, tw: -0.5, Su: 112, Sf: 34, w: 176, Nu: -30, Nf: 40, Lx: 110, Rx: -150 },
  sweep: {
    ...G,
    y: -110,
    l: 34,
    p: 12,
    n: 24,
    ht: -20,
    tw: 0.8,
    Su: -14,
    Sf: 8,
    w: -8,
    Nu: 170,
    Nf: 30,
    Lx: 230,
    Rx: -210,
    Rr: -30,
    f: 'shout'
  },
  overhead: {
    ...G,
    y: -130,
    l: 40,
    p: 14,
    n: 30,
    ht: -28,
    tw: 0.9,
    Su: -30,
    Sf: 6,
    w: -36,
    Nu: -160,
    Nf: 30,
    Lx: 240,
    Rx: -200,
    Rr: -34,
    f: 'shout'
  },
  kick: {
    ...G,
    y: 0,
    l: -26,
    p: -14,
    n: 8,
    ht: 0,
    Lk: 1,
    Lh: 18,
    Ln: 6,
    Lr: 30,
    Rx: -30,
    Rr: 0,
    Su: -120,
    Sf: 40,
    w: 60,
    Nu: -150,
    Nf: 40,
    order: 'kick'
  },
  stomp: {
    ...G,
    y: 10,
    l: -10,
    p: -4,
    n: 14,
    ht: -14,
    Lk: 1,
    Lh: -20,
    Ln: 60,
    Lr: 14,
    Rx: -30,
    Su: 60,
    Sf: 30,
    w: 100,
    Nu: -160,
    Nf: 20,
    order: 'kick'
  },
  jump: { ...G, ...AIR, y: 240, Lh: -50, Ln: 50, Rh: -100, Rn: 50, Lr: -40, Rr: -50, Su: 40, Sf: 30, w: 70, Nu: 60, Nf: 20, vy: -900 },
  dive: {
    ...G,
    ...AIR,
    y: 260,
    rot: 66,
    l: 4,
    n: -40,
    ht: 30,
    Lh: -84,
    Ln: 10,
    Rh: -96,
    Rn: 14,
    Lr: -50,
    Rr: -60,
    Su: 150,
    Sf: 10,
    w: 176,
    Nu: 200,
    Nf: 0,
    N: 'open',
    vx: 1300,
    vy: 500
  },
  slide: {
    ...G,
    ...AIR,
    y: -165,
    rot: 84,
    l: -8,
    n: -50,
    ht: 0,
    Lh: -88,
    Ln: 4,
    Rh: -100,
    Rn: 10,
    Lr: -60,
    Rr: -70,
    Su: 40,
    Sf: -6,
    w: 2,
    Nu: 172,
    Nf: 0,
    N: 'open',
    vx: 1500
  },
  armsup: { ...G, y: 0, l: -8, n: -10, ht: 0, Su: 98, Sf: 8, w: 150, Nu: 82, Nf: 10, N: 'open', f: 'shout', order: 'face' },
  open: { ...G, y: -10, l: -4, n: 0, ht: 0, Su: 8, Sf: 6, S: 'open', vis: 0, Nu: 172, Nf: -6, N: 'open', f: 'shout' },
  cross: { ...G, l: 10, Su: -36, Sf: 110, w: 100, Nu: -30, Nf: 100, N: 'fist', tw: 0.4 },
  hit: { ...G, y: -30, l: -26, p: -10, n: -40, ht: 10, tw: -0.4, Su: -30, Sf: 30, w: -20, Nu: -50, Nf: 40, Rx: -210, f: 'hurt' },
  hitlow: { ...G, y: -90, l: 40, p: -8, n: 46, ht: -10, Su: -110, Sf: 50, Nu: -100, Nf: 60, w: -50, f: 'hurt' },
  kneel: { ...G, y: -190, p: 4, l: 16, n: 26, ht: -4, Lx: 130, Rx: -190, Rr: -60, Su: -10, Sf: 60, w: 88, Nu: -90, Nf: 40, f: 'closed' },
  fly: {
    ...G,
    ...AIR,
    y: 200,
    rot: -62,
    l: -16,
    n: -30,
    ht: 0,
    Lh: -20,
    Ln: 20,
    Rh: -50,
    Rn: 40,
    Su: 40,
    Sf: 20,
    Nu: 88,
    Nf: 20,
    w: 60,
    f: 'hurt',
    vx: -900
  },
  lie: {
    ...G,
    ...AIR,
    rot: -86,
    y: -165,
    p: -4,
    l: -3,
    n: -10,
    ht: 0,
    Lh: -84,
    Ln: 14,
    Lr: 60,
    Rh: -96,
    Rn: 8,
    Rr: 66,
    Su: -150,
    Sf: 10,
    Nu: -40,
    Nf: 14,
    w: -150,
    f: 'closed',
    N: 'open'
  },
  sunk: { ...G, y: -60, l: 14, n: -30, ht: 26, Su: -80, Sf: 40, w: 30 },
  stretch: { ...G, y: 0, l: 20, p: 6, n: 62, ht: -56, Su: -100, Sf: 50, w: 40, f: 'shout' },
  walk1: { ...G, Lx: 170, Lr: 14, Rx: -90, Rr: -30 },
  walk2: { ...G, Lx: 20, Rx: 30, Ry: 60, Rr: -20 },
  run: {
    ...G,
    y: -40,
    l: 34,
    p: 14,
    n: 30,
    ht: -30,
    Lk: 1,
    Lh: -20,
    Ln: 50,
    Lr: 0,
    Rx: -190,
    Rr: -44,
    Su: -130,
    Sf: 30,
    w: -10,
    Nu: -170,
    Nf: 20,
    vx: 1500
  },
  back: { ...G, order: 'back', l: 22, tw: 0.6, Nu: 196, Nf: -4, Su: 6, Sf: 10, w: 20 },
  far: { ...G, order: 'far', l: 20, Su: 176, Sf: -4, w: 190, Nu: 40, Nf: 40 },
  front: { ...G, order: 'front', l: 4, Su: 30, Sf: 90, w: 130, Nu: 30, Nf: 90, N: 'fist' }
};
for (let i = 0; i < 8; i++) {
  const a = i * 45,
    e = i * 18;
  POSES['a' + a] = { ...POSES.rest, Su: -90 + a, w: a, Nu: -90 - a, Nf: 0 };
  POSES['e' + e] = { ...POSES.rest, Su: -60, Sf: e, w: 20 + e, Nu: -70, Nf: e, N: 'grip' };
  POSES['k' + e] = { ...POSES.rest, y: 60, ...AIR, Lh: -60 + i * 10, Ln: i * 14, Lr: -10, Rh: -100 + i * 8, Rn: i * 14, Rr: -10 };
  POSES['h' + i] = { ...POSES.rest, y: -i * 32, l: i * 4 };
  POSES['n' + i] = { ...POSES.rest, n: -56 + i * 16, ht: (56 - i * 16) * (i % 2 ? 0.3 : 0.9), f: i % 2 ? 'shout' : 'calm' };
}
// the game's own numbers, out of his file (../duel/fight/hyoga.js), run with nothing around it: his postures (g...), then every key of his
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
    readFileSync(resolve(here, '../duel/fight/hyoga.js'), 'utf8'),
    new Proxy(box, { has: () => true, get: (t, k) => (k in t ? t[k] : k in globalThis ? globalThis[k] : any()) })
  );
  const H = box.CH.hyoga,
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
const base = need('./hyoga-front34.js'),
  V = args.includes('--art') ? { ...base, ...need('./hyoga-art.js') } : base;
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
  cell = flag('cell', '1900,1700,-560,-90').split(',').map(Number);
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
await shoot([{ html, w: W, h: H, bg: '#3a427f', out: `hyoga/${flag('out', 'poses')}.jpg` }]);
process.exit(0);
