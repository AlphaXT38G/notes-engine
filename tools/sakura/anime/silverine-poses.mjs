// Silverine in many poses, by the game's own code (../duel/fight/pose.js, body.js), read as it is now.
//   node silverine-poses.mjs [--poses=a,b] [--k=.3] [--cols=5] [--out=poses] [--cell=1900,1900,-520,-330] [--only=pieces] [--art]
//     [--noweapon] [--big=2]  ->  o/silverine/<out>.jpg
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
process.env.MAXMS = process.env.MAXMS || '100000';
// very upright, her weight behind, the point of the fork before her, the napkin held away: a fencer of the court
const S = { y: -70, p: -2, l: -4, n: 6, tw: 0.1, Su: -48, Sf: 44, w: 14, Nu: -140, Nf: 44, Lx: 190, Rx: -150, Rr: -6 },
  AIR = { Lk: 1, Rk: 1, y: 160 };
const POSES = {
  rest: { Su: -68.6, Sf: 0, Nu: -112, Nf: 17, w: 16, Lx: 90, Rx: -112 },
  guard: S,
  lunge: { ...S, y: -300, p: 8, l: 18, n: 12, tw: 0.8, Lx: 440, Rx: -400, Rr: -46, Su: 4, Sf: 2, w: 3, Nu: 176, Nf: -14, f: 'shout' },
  bow: {
    ...S,
    y: -190,
    p: 30,
    l: 62,
    n: 88,
    tw: 0.2,
    Lx: 300,
    Rx: -220,
    Rr: -30,
    Su: -150,
    Sf: 10,
    w: -160,
    Nu: 170,
    Nf: -20,
    f: 'shout',
    o: 'bow'
  },
  high: { ...S, y: -10, p: -4, l: -10, n: -12, tw: 0.7, Su: 58, Sf: 6, w: 66, Nu: -130, Nf: 20, Lx: 130, Rx: -120, Rr: -40, f: 'shout' },
  sweep: { ...S, y: -380, p: 16, l: 40, n: 10, tw: 0.8, Su: -16, Sf: 8, w: -12, Nu: 160, Nf: 20, Lx: 330, Rx: -260, Rr: -40 },
  kick: { ...S, y: -20, p: -10, l: -24, n: 6, Lk: 1, Lh: 22, Ln: 4, Lr: 40, Rx: -30, Su: -150, Sf: 40, w: 60, Nu: -170, Nf: 40, o: 'kick' },
  kickhigh: {
    ...S,
    y: -20,
    p: -14,
    l: -34,
    n: 10,
    Lk: 1,
    Lh: 62,
    Ln: 2,
    Lr: 50,
    Rx: -40,
    Su: -130,
    Sf: 60,
    w: 0,
    Nu: -160,
    Nf: 30,
    f: 'shout',
    o: 'kick'
  },
  jump: { ...S, ...AIR, y: 260, Lh: -40, Ln: 60, Rh: -110, Rn: 40, Lr: -40, Rr: -60, Su: 60, Sf: 30, w: 120, Nu: 150, Nf: -20, vy: -900 },
  kneel: { ...S, y: -345, l: 8, n: 30, Lx: 170, Rk: 0.95, Rh: -104, Rn: 96, Rr: -76, Su: -40, Sf: 40, w: 70, Nu: -90, Nf: 40, f: 'closed' },
  hit: { ...S, y: -60, p: -12, l: -30, n: -44, tw: -0.4, Su: -30, Sf: 40, Nu: -40, Nf: 40, w: -20, Rx: -280, Lr: 12, f: 'hurt' },
  armsup: { ...S, y: -40, l: -8, n: -10, Su: 100, Sf: 14, w: 150, Nu: 84, Nf: 10, N: 'open', f: 'shout', o: 'up' },
  open: {
    ...S,
    y: -100,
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
    vis: 0
  },
  crouch: { ...S, y: -340, p: 8, l: 26, n: 0, Lx: 170, Rx: -200, Rr: -30, Su: -40, Sf: 60, w: 10 },
  twohands: { ...S, y: -120, l: 20, tw: 0.6, Su: 100, Sf: 40, w: 60, Nu: 60, Nf: 60, Nk: 1, Ng: -120, Lx: 240, Rx: -200, o: 'front' },
  dive: {
    ...S,
    ...AIR,
    y: 330,
    rot: 60,
    l: 40,
    n: 60,
    Lh: -100,
    Ln: 30,
    Rh: -130,
    Rn: 60,
    Su: 170,
    Sf: 0,
    w: 170,
    Nu: 190,
    Nf: 0,
    f: 'shout',
    vy: 900,
    o: 'bow'
  },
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
    N: 'open'
  },
  run: {
    ...S,
    y: -90,
    l: 34,
    p: 16,
    n: 20,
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
    vx: 1500
  },
  snap: { ...S, y: -110, l: 14, tw: -0.8, Su: -150, Sf: 60, w: 40, Nu: 6, Nf: -4, ca: 4, cs: 1, Lx: 260, o: 'main' },
  low: { ...S, y: -340, p: 16, l: 40, tw: -0.9, Su: -150, Sf: 60, w: 60, Nu: -30, Nf: 10, ca: -14, cs: 1, Lx: 330, Rx: -260, Rr: -40 },
  bend: { ...S, Su: 10, Sf: 140, Nu: 20, Nf: 140, w: 120, y: -20 }
};
for (let i = 0; i < 8; i++) {
  POSES['a' + i * 45] = { ...POSES.rest, Su: -90 + i * 45, Sf: 0, w: i * 45, Nu: -90 - i * 45, Nf: 0 };
  POSES['e' + i * 20] = { ...POSES.rest, Su: -60, Sf: i * 20, w: i * 20 + 20, Nu: -70, Nf: i * 20 };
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
const TEN = 'guard,lunge,bow,high,sweep,kick,kickhigh,jump,kneel,hit',
  names = flag('poses', TEN)
    .split(',')
    .flatMap(n =>
      n === 'arms' || n === 'elbows' || n === 'knees' ? Object.keys(POSES).filter(q => new RegExp(`^${n[0]}\\d+$`).test(q)) : [n]
    );

// the sheet of pieces, as bodies.mjs makes it
const base = need('./silverine-front34.js'),
  V = args.includes('--art') ? { ...base, ...need('./silverine-art.js') } : base;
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
  cell = flag('cell', '1900,1900,-520,-330').split(',').map(Number);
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
const L=makeLook(RIG,D,WP,cv),T=document.getElementById('t').getContext('2d'),F={weapon:{tip:[572,0]}};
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
await shoot([{ html, w: W, h: H, bg: '#3a427f', out: `silverine/${flag('out', 'poses')}.jpg` }]);
process.exit(0);
