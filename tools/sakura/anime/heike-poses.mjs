// Heike in many poses, by the game's own code (../duel/fight/pose.js, body.js), read as it is now.
//   node heike-poses.mjs [--poses=a,b] [--k=.3] [--cols=5] [--out=poses] [--cell=2000,1960,-660,-400] [--only=pieces] [--art]
//     [--noweapon] [--big=2]  ->  o/heike/<out>.jpg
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
// wide apart, leaning on us, the pincer half open before him, the fan by his thigh. w - Su - Sf: how open the pincer is (0 shut, 45 wide);
// sa: how open the thin legs of his back are (-30 folded, 38 spread)
const S = { y: -120, p: 4, l: 12, n: 4, tw: 0.15, Su: -62, Sf: 88, w: 46, Nu: -116, Nf: 48, Lx: 250, Rx: -230, Rr: -4, sa: -14 },
  AIR = { Lk: 1, Rk: 1, y: 160 };
const POSES = {
  rest: { Su: -58.8, Sf: 93.5, Nu: -112.2, Nf: 29.3, w: 34.7, Lx: 0, Rx: 0 },
  guard: S,
  walk: { ...S, y: -100, l: 9, Lx: 330, Rk: 1, Rh: -88, Rn: 62, Rr: -8, Su: -56, Sf: 84, w: 34, Nu: -122, Nf: 40, sa: -20 },
  thrust: {
    ...S,
    y: -230,
    p: 10,
    l: 30,
    n: 2,
    tw: 0.9,
    Lx: 440,
    Rx: -400,
    Rr: -44,
    Su: 6,
    Sf: -2,
    w: 6,
    Nu: -160,
    Nf: 40,
    sa: 26,
    f: 'shout'
  },
  high: {
    ...S,
    y: -60,
    p: -4,
    l: -14,
    n: -6,
    tw: 0.6,
    Su: 64,
    Sf: 34,
    w: 142,
    Nu: -140,
    Nf: 60,
    Lx: 190,
    Rx: -230,
    sa: 34,
    f: 'shout',
    o: 'up'
  },
  sweep: {
    ...S,
    y: -350,
    p: 14,
    l: 44,
    n: -10,
    tw: 0.9,
    Su: -34,
    Sf: 16,
    w: 20,
    Nu: 176,
    Nf: 20,
    Lx: 350,
    Rx: -330,
    Rr: -36,
    sa: 30,
    f: 'shout'
  },
  stamp: {
    ...S,
    y: -40,
    p: -8,
    l: -12,
    n: 10,
    Lk: 1,
    Lh: 34,
    Ln: 74,
    Lr: 10,
    Rx: -90,
    Su: -20,
    Sf: 90,
    w: 100,
    Nu: -150,
    Nf: 50,
    sa: 20,
    o: 'kick'
  },
  jump: {
    ...S,
    ...AIR,
    y: 150,
    l: 16,
    Lh: -20,
    Ln: 74,
    Rh: -84,
    Rn: 62,
    Lr: -30,
    Rr: -50,
    Su: 26,
    Sf: 56,
    w: 118,
    Nu: -150,
    Nf: 30,
    sa: 38,
    vy: -900
  },
  shell: {
    ...S,
    y: -330,
    p: 10,
    l: 30,
    n: 22,
    tw: 0.5,
    Su: -24,
    Sf: 112,
    w: 92,
    Nu: -100,
    Nf: 40,
    Lx: 270,
    Rx: -250,
    Rr: -20,
    sa: -30,
    f: 'closed'
  },
  hit: {
    ...S,
    y: -80,
    p: -12,
    l: -28,
    n: -26,
    tw: -0.4,
    Su: -30,
    Sf: 60,
    w: 66,
    Nu: -60,
    Nf: 40,
    N: 'open',
    Rx: -300,
    Lr: 12,
    sa: 34,
    f: 'hurt'
  },
  kneel: {
    ...S,
    y: -330,
    p: 6,
    l: 30,
    n: 26,
    Lx: 240,
    Rk: 0.95,
    Rh: -98,
    Rn: 106,
    Rr: -50,
    Su: -84,
    Sf: 76,
    w: 6,
    Nu: -104,
    Nf: 22,
    sa: -26,
    f: 'closed'
  },
  // more, for the joints
  thrown: { ...S, y: -200, p: 8, l: 22, tw: 0.8, Su: 0, Sf: 4, w: 0, vis: 0, Lx: 400, Rx: -330, Rr: -40, sa: 20, f: 'shout' },
  club: { ...S, y: -200, l: 28, tw: -0.8, Su: -110, Sf: 100, w: 0, Nu: 4, Nf: -4, N: 'grip', Lx: 360, Rx: -300, Rr: -36, o: 'main' },
  fan: { ...S, y: -120, l: 4, tw: -0.5, Nu: -40, Nf: 80, Su: -80, Sf: 60, w: 0 },
  hold: { ...S, y: -120, l: 14, tw: 0.5, Su: 6, Sf: 14, w: 46, Nu: -40, Nf: 90, N: 'fist', f: 'shout' },
  armsup: { ...S, y: -60, l: -8, n: -10, Su: 88, Sf: 14, w: 140, Nu: 84, Nf: 10, N: 'open', sa: 38, f: 'shout', o: 'up' },
  fly: {
    ...S,
    ...AIR,
    y: 200,
    rot: -62,
    l: -20,
    n: -26,
    Lh: -14,
    Ln: 28,
    Rh: -48,
    Rn: 44,
    Su: 44,
    Sf: 22,
    Nu: 88,
    Nf: 24,
    w: 90,
    f: 'hurt',
    vx: -900
  },
  lie: {
    ...S,
    rot: -88,
    y: -340,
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
    w: -120,
    f: 'closed',
    N: 'open'
  },
  rush: {
    ...S,
    y: -170,
    p: 14,
    l: 38,
    n: 10,
    tw: 0.4,
    Lx: 330,
    Rx: -300,
    Rr: -50,
    Su: -40,
    Sf: 118,
    w: 80,
    Nu: -170,
    Nf: 40,
    sa: 34,
    vx: 1500
  },
  crack1: { ...S, o: 'main1' },
  crack2: { ...S, o: 'main2' },
  crack3: { ...S, o: 'main3' },
  bare: { ...S, o: 'mainB', sa: 10 },
  bend: { ...S, Su: 10, Sf: 130, Nu: 20, Nf: 140, w: 150, y: -20 }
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
const TEN = 'guard,walk,thrust,high,sweep,stamp,jump,shell,hit,kneel',
  names = flag('poses', TEN)
    .split(',')
    .flatMap(n =>
      n === 'arms' || n === 'elbows' || n === 'knees' ? Object.keys(POSES).filter(q => new RegExp(`^${n[0]}\\d+$`).test(q)) : [n]
    );

// the sheet of pieces, as bodies.mjs makes it
const base = need('./heike-front34.js'),
  V = args.includes('--art') ? { ...base, ...need('./heike-art.js') } : base;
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
  cell = flag('cell', '2000,1960,-660,-400').split(',').map(Number);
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
const L=makeLook(RIG,D,WP,cv),T=document.getElementById('t').getContext('2d'),F={weapon:{tip:[388,0]}};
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
await shoot([{ html, w: W, h: H, bg: '#3a427f', out: `heike/${flag('out', 'poses')}.jpg` }]);
process.exit(0);
