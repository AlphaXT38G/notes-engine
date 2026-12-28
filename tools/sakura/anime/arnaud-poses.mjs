// Arnaud in many poses, by the game's own code (../duel/fight/pose.js, body.js), read as it is now.
//   node arnaud-poses.mjs [--poses=a,b] [--k=.3] [--cols=5] [--out=poses] [--art] [--noweapon] [--only=pieces] [--cell=w,h,x,y] [--big=2]
//   ->  o/arnaud/<out>.jpg. In place of a name: arms, elbows, knees, hips, neck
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

// his guard, then what is thrown at a skeleton that must not open anywhere. The rapier (w) points at the opponent, the dagger is held low
const G = { y: -90, p: 4, l: 6, n: -4, tw: 0.15, Su: -34, Sf: 40, w: 8, Nu: -136, Nf: 74, N: 'grip', Lx: 170, Rx: -170, Rr: 0 };
const AIR = { Lk: 1, Rk: 1 };
const POSES = {
  rest: { Su: -74, Sf: 4, w: -14, Nu: -108, Nf: 14, Lx: 104, Rx: -112 },
  guard: G,
  crouch: { ...G, y: -330, p: 10, l: 24, n: -18, Su: -22, Sf: 40, w: 20, Lx: 190, Rx: -210, Rr: -30 },
  high: { ...G, y: -30, l: -14, n: 8, tw: -0.5, Su: 112, Sf: 40, w: 176, Nu: -20, Nf: 40, Lx: 130, Rx: -150 },
  sweep: { ...G, y: -230, l: 34, p: 12, n: -18, tw: 0.9, Su: -18, Sf: 4, w: -14, Nu: 176, Nf: 20, Lx: 330, Rx: -260, Rr: -40, f: 'shout' },
  lunge: { ...G, y: -330, p: 14, l: 30, n: -18, tw: 0.8, Su: 4, Sf: 0, w: 4, Nu: 172, Nf: 8, Lx: 450, Rx: -400, Rr: -44, f: 'shout' },
  kick: {
    ...G,
    y: -30,
    l: -24,
    p: -12,
    n: 10,
    Lk: 1,
    Lh: 22,
    Ln: 6,
    Lr: 26,
    Rx: -50,
    Su: -130,
    Sf: 50,
    w: 60,
    Nu: -150,
    Nf: 40,
    order: 'kick'
  },
  jump: { ...G, ...AIR, y: 250, Lh: -40, Ln: 60, Rh: -100, Rn: 60, Lr: -40, Rr: -50, Su: 60, Sf: 30, w: 80, Nu: 120, Nf: 30, vy: -900 },
  armsup: { ...G, y: -20, l: -8, n: 6, Su: 98, Sf: 10, w: 110, Nu: 82, Nf: 12, N: 'open', f: 'shout', order: 'up' },
  open: { ...G, y: -30, l: -4, n: 2, Su: 6, Sf: 6, S: 'open', vis: 0, Nu: 174, Nf: -6, N: 'open', f: 'shout' },
  hit: { ...G, y: -60, l: -28, p: -12, n: -40, tw: -0.4, Su: -30, Sf: 34, w: -20, Nu: -50, Nf: 44, Rx: -260, Lr: 12, f: 'hurt' },
  kneel: {
    ...G,
    y: -350,
    p: 4,
    l: 14,
    n: 24,
    Lx: 170,
    Rk: 0.95,
    Rh: -104,
    Rn: 92,
    Rr: -76,
    Su: -60,
    Sf: 20,
    w: -70,
    Nu: -80,
    Nf: 60,
    N: 'fist',
    f: 'closed'
  },
  cross: { ...G, l: 10, Su: -30, Sf: 110, w: 110, Nu: -24, Nf: 100, tw: 0.4, order: 'front' },
  salute: { ...G, y: 0, l: -4, n: 2, Su: -40, Sf: 128, w: 92, Nu: -130, Nf: 10, N: 'open', Lx: 100, Rx: -90 },
  squat: { ...G, y: -400, p: 8, l: 26, n: -16, w: 14, Lx: 150, Rx: -210, Rr: -40 },
  deep: { ...G, y: -460, p: 8, l: 30, n: -18, w: 14, Lx: 150, Rx: -230, Rr: -50 },
  tall: { ...G, y: 0, Lx: 90, Rx: -90 },
  bow: { ...G, y: -120, l: 54, p: 20, n: 30, ht: 6, Su: 168, Sf: 10, w: 200, Nu: -60, Nf: 60, N: 'open', Lx: 220, Rx: -130, f: 'closed' },
  hitlow: { ...G, y: -110, l: 46, p: -12, n: 34, Su: -120, Sf: 70, w: -64, Nu: -104, Nf: 84, f: 'hurt' },
  fly: {
    ...G,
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
    ...G,
    ...AIR,
    rot: -88,
    y: -560,
    p: -4,
    l: -3,
    n: -8,
    Lh: -80,
    Ln: 16,
    Lr: 60,
    Rh: -96,
    Rn: 8,
    Rr: 66,
    Su: -150,
    Sf: 18,
    Nu: -40,
    Nf: 20,
    w: -140,
    f: 'closed',
    N: 'open'
  },
  tuck: { ...G, ...AIR, y: 220, p: 10, l: 40, n: 20, Lh: 26, Ln: 124, Rh: 10, Rn: 126, Lr: -20, Rr: -20, Su: -50, Sf: 60, Nu: -60, Nf: 80 },
  dive: {
    ...G,
    ...AIR,
    y: 260,
    rot: 34,
    l: 10,
    Lh: -58,
    Ln: 6,
    Rh: -20,
    Rn: 110,
    Lr: -10,
    Rr: -40,
    Su: -10,
    Sf: 6,
    w: -12,
    Nu: 160,
    Nf: 20,
    f: 'shout',
    vx: 1200,
    vy: 900
  },
  walk1: { ...G, y: -60, Lx: 240, Lr: 14, Rx: -120, Rr: -34 },
  walk2: { ...G, y: -40, Lx: 50, Rx: 40, Ry: 80, Rr: -30 },
  run: {
    ...G,
    y: -80,
    l: 34,
    p: 16,
    n: 8,
    Lk: 1,
    Lh: -10,
    Ln: 66,
    Lr: 0,
    Rx: -260,
    Rr: -50,
    Su: -140,
    Sf: 60,
    w: -20,
    Nu: -170,
    Nf: 30,
    vx: 1500
  },
  back: { ...G, order: 'back', l: 24, tw: 0.6, Nu: 200, Nf: -4, Su: 8, Sf: 10, w: 14 },
  far: { ...G, order: 'far', l: 26, Su: 172, Sf: -4, w: 190, Nu: 50, Nf: 50 },
  throwN: { ...G, y: -160, l: 24, tw: -0.6, Nu: 4, Nf: 4, Su: -150, Sf: 40, w: 60, Lx: 260 }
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
const GROUP = { arms: 'a', elbows: 'e', knees: 'k', hips: 'h', neck: 'n' };
const names = flag(
  'poses',
  Object.keys(POSES)
    .filter(n => !/^[aekhn]\d+$/.test(n))
    .join()
)
  .split(',')
  .flatMap(n => (GROUP[n] ? Object.keys(POSES).filter(q => new RegExp(`^${GROUP[n]}\\d+$`).test(q)) : [n]));

// the sheet of pieces, as bodies.mjs makes it
const base = need('./arnaud-front34.js'),
  V = args.includes('--art') ? { ...base, ...need('./arnaud-art.js') } : base;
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
  cell = flag('cell', '2100,1760,-660,-180').split(',').map(Number);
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
const L=makeLook(RIG,D,WP,cv),T=document.getElementById('t').getContext('2d'),F={weapon:{tip:[820,0]}};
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
await shoot([{ html, w: W, h: H, bg: '#3a427f', out: `arnaud/${flag('out', 'poses')}.jpg` }]);
process.exit(0);
