// Made by tools/sakura/duel/site.py from tools/sakura/duel/fight/: change it there, not here.
(()=>{
'use strict';
const IMG={"sky": "../img/sakura/sky.webp", "mountains": "../img/sakura/mountains.webp", "tree": "../img/sakura/tree.webp", "ground": "ground.webp"},SKINS={"ronin": "ronin.webp", "shiro": "shiro.webp", "akai": "akai.webp", "tsuki": "tsuki.webp"},SHEET_P={"skirt": [0, 0, 715, 806], "torso": [0, 824, 299, 458], "saya": [320, 824, 435, 286], "sleeveN": [736, 0, 185, 470], "sleeveR": [776, 488, 202, 429], "skirtIn": [320, 1128, 525, 165], "legL": [0, 1296, 196, 382], "hatF": [216, 1312, 436, 153], "mane": [672, 1312, 278, 229], "legR": [864, 936, 132, 353], "hatU": [216, 1480, 435, 88], "head": [672, 1560, 184, 205], "handN": [872, 1560, 89, 264], "obi": [216, 1584, 162, 135], "hilt": [392, 1584, 120, 115], "pony": [528, 1584, 107, 88]},PMETA={"hatF": [271, 20, 436, 153], "head": [408, 60, 184, 205], "pony": [555, 157, 107, 88], "hatU": [271, 103, 435, 88], "hilt": [234, 562, 120, 115], "handN": [324, 558, 89, 264], "saya": [263, 664, 435, 286], "sleeveN": [298, 267, 185, 470], "obi": [471, 496, 162, 135], "sleeveR": [598, 289, 202, 429], "legL": [309, 1128, 196, 382], "legR": [593, 1148, 132, 353], "skirtIn": [268, 1178, 525, 165], "torso": [394, 185, 299, 458], "skirt": [268, 595, 715, 806]},SITE=true;

// ── The page around the game: its loop, its keys, its loading, what it tells the site ──
const tell=what=>{if(parent!==window)parent.postMessage({duel:what},'*')};
// until it is ready, any error (no WebGL...) gives the page back
let up=false;addEventListener('error',()=>{if(!up)tell('fail')});
const GAMES={},kan=document.getElementById('kanji');let tickRaw=0;

const BW=1536,BH=1024,TAU=Math.PI*2;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const R=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
const cv=document.getElementById('sc'),ov=document.getElementById('ov'),o2=ov.getContext('2d'),gl=cv.getContext('webgl',{alpha:false,antialias:false,failIfMajorPerformanceCaveat:true});
const VS='attribute vec2 a;uniform vec3 m0,m1;uniform vec4 box;varying vec2 v;void main(){v=box.xy+a*box.zw;vec3 p=vec3(v,1.);gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D T,M;uniform float t,wind,gust,mode,N,far,al;uniform vec2 sz;uniform vec4 pose,pose2;uniform vec4 B[4];uniform float Ba[4];
vec2 bgh(vec2 p){vec2 o=vec2(0);for(int i=0;i<4;i++){vec2 a=B[i].xy,d=B[i].zw-a;float L=length(d);d/=L;vec2 q=p-a;float u=dot(q,d)/L,e=abs(q.x*d.y-q.y*d.x)/(L*.2+95.);float w=clamp(u,0.,1.15);w=w*w*(1.6-.6*w)*exp(-e*e);float g=-Ba[i]*w;o+=vec2(q.x*cos(g)-q.y*sin(g),q.x*sin(g)+q.y*cos(g))-q;}return p+o;}
float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec4 tx(vec2 u){if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0);return texture2D(T,u);}
vec2 cloth(vec2 p){
 p.y-=pose.y*(1.-smoothstep(520.,665.,p.y));
 p.x+=pose.w*(1.-smoothstep(480.,665.,p.y))*.5;
 float k=1.-smoothstep(256.,395.,p.y),a=-pose.x*k;vec2 c=vec2(276.,335.),d=p-c;p=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
 k=1.-smoothstep(100.,124.,p.y);a=-pose2.x*k;c=vec2(250.,113.);d=p-c;p=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
 float br=.5+.5*sin(t*1.5);p.y+=br*2.*(1.-smoothstep(150.,330.,p.y));p.x+=(p.x-262.)*-.007*br*(1.-smoothstep(230.,320.,p.y))*smoothstep(100.,140.,p.y);
 float w=smoothstep(195.,250.,p.y)*(1.-smoothstep(318.,372.,p.y))*pose2.y;p.x=p.x>305.?305.+(p.x-305.)*(1.+1.9*w):p.x;
 float dn=clamp((p.y-307.)/317.,0.,1.),rt=clamp((p.x-225.)/262.,0.,1.);vec2 A=vec2(168.,322.),B=vec2(342.,468.);float q=clamp(dot(p-A,B-A)/dot(B-A,B-A),0.,1.);float s=smoothstep(9.,46.,distance(p,A+(B-A)*q));
 float legs=1.-smoothstep(625.,655.,p.y)*(1.-smoothstep(395.,420.,p.x));
 float am=wind*(dn*dn*3.2+pow(rt,1.4)*smoothstep(.05,.5,dn)*17.)*s*legs;float ph=t*3.1-p.x*.021-p.y*.013;
 vec2 o=vec2(am*(sin(ph)*.55+sin(ph*.53+1.3)*.4)+wind*dn*rt*7.*s*legs,am*(cos(ph*.9+.6)*.8+sin(ph*1.7)*.22)-am*.1);
 float hr=smoothstep(281.,326.,p.x)*smoothstep(84.,92.,p.y)*(1.-smoothstep(112.,126.,p.y));o+=hr*wind*vec2(sin(t*4.-p.x*.09)*2.5,sin(t*4.6-p.x*.11)*6.);
 float sl=smoothstep(318.,385.,p.x)*smoothstep(215.,335.,p.y)*(1.-smoothstep(335.,360.,p.y));o+=sl*wind*vec2(sin(ph*.8)*4.,cos(ph)*2.5);
 float ls=smoothstep(235.,345.,p.y)*(1.-smoothstep(345.,362.,p.y))*smoothstep(180.,226.,p.x)*(1.-smoothstep(236.,250.,p.x));o+=ls*wind*vec2(sin(ph+1.)*2.2,cos(ph*1.1)*1.6);
 return p-o;}
void main(){vec2 u=v/sz;vec4 c;
 if(mode<.5)c=tx(u);
 else if(mode<1.5){u=bgh(v)/sz;float m=texture2D(M,clamp(u,0.,1.)).r;float a=n(v*.006)*6.28+n(v*.017+9.)*3.;vec2 d=vec2(sin(t*1.05+a)*3.+sin(t*2.6+v.x*.045+a)*1.1,cos(t*.9+a*1.3)*2.4+sin(t*3.1+v.y*.06+a)*1.)*(1.+gust*2.6);d.x-=gust*5.;vec2 e=1./sz;vec2 q=u-d*m*e;c=tx(q);float k=min(min(tx(q+vec2(e.x*1.3,0)).a,tx(q-vec2(e.x*1.3,0)).a),min(tx(q+vec2(0,e.y*1.3)).a,tx(q-vec2(0,e.y*1.3)).a));float b=c.a>0.?min(c.a,k):0.;c=c.a>0.?c/c.a*smoothstep(.25,.95,b):vec4(0);}
 else if(mode<2.5){float m=texture2D(M,clamp(u,0.,1.)).r;float g=sin(t*1.7-v.x*.02+n(v*.02)*4.)*1.7*(1.+gust*1.8)+sin(t*4.1-v.x*.07)*.5;c=tx(u+vec2(g+gust*1.5,abs(g)*.25)*m/sz);}
 else if(mode<3.5)c=tx(cloth(v)/sz);
 else if(mode<4.5){vec2 q=u;q.x=q.x*.92+.04+sin(t*.012)*.035;q+=vec2(fb(v*.004+t*.012)-.5,fb(v*.004-t*.01+5.)-.5)*.012;c=texture2D(T,q);
  vec3 z=mix(vec3(.02,.03,.12),vec3(.2,.1,.27),smoothstep(0.,.75,u.y));z+=vec3(.12,.05,.13)*fb(v*.004+t*.01)*(1.-u.y);vec2 g=floor(v/7.);float s=step(.986,h(g))*(1.-smoothstep(.4,.62,u.y));vec2 f=fract(v/7.)-.5;z+=s*smoothstep(.22,.02,length(f))*(.55+.45*sin(t*1.6+h(g+3.)*40.));
  float r=distance(v,vec2(190.,300.));z+=vec3(1.,.55,.75)*.5*exp(-r*.011);float D=smoothstep(75.,73.,r);vec2 mv=(v-vec2(190.,300.))/74.;vec3 mo=mix(vec3(1.,.9,.92),vec3(.87,.6,.72),smoothstep(-.3,1.3,mv.x*.6+mv.y*.6+length(mv)*.5));mo*=1.-.2*smoothstep(.48,.62,fb(mv*1.9+3.));z=mix(z,mo,D);c=vec4(mix(c.rgb,z,N),1.);gl_FragColor=c;return;}
 else{float d=fb(v*vec2(.0055,.012)+vec2(-t*.022*far,0.)+fb(v*.006+t*.012)*.9);float a=smoothstep(.36,.72,d+.2-pow(abs(u.y*2.-1.),2.)*.42)*smoothstep(0.,.16,u.x)*smoothstep(1.,.84,u.x);vec3 q=mix(vec3(.78,.83,.93),vec3(.98,.97,.98),smoothstep(.35,.75,d));q=mix(q,vec3(.3,.2,.42),N);c=vec4(q,1.)*a*al;gl_FragColor=c;return;}
 float g=dot(c.rgb,vec3(.3,.59,.11)),k=N*far;c.rgb=mix(c.rgb,mix(c.rgb,vec3(g),.32)*vec3(.34,.29,.6),k);gl_FragColor=c*al;}`;
const pr=gl.createProgram();for(const [k,s] of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
const U={};for(const n of['m0','m1','box','T','M','t','wind','gust','mode','N','far','al','sz','pose','pose2','B','Ba'])U[n]=gl.getUniformLocation(pr,n);gl.uniform1i(U.T,0);gl.uniform1i(U.M,1);
const tex=s=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);for(const [k,v] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return x};
let sam_={},X={},P={},night=0,nT=0,zoom=0,zT=0,wind=.6,gust=0,iai=-1,bow=-1,last=0,px=0,py=0,cut=-1;
const mask=(im,f)=>{const w=384,h=256,c=mk(w,h),g=c.getContext('2d');g.drawImage(im,0,0,w,h);const d=g.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const q=d.data,a=q[i+3]/255,v=a?f(q[i],q[i+1],q[i+2])*255:0;q[i]=q[i+1]=q[i+2]=v;q[i+3]=255}g.putImageData(d,0,0);const o=mk(w,h),G=o.getContext('2d');G.filter='blur(4px)';G.drawImage(c,0,0);return tex(o)};
const mul=(A,B)=>[A[0]*B[0]+A[1]*B[3],A[0]*B[1]+A[1]*B[4],A[0]*B[2]+A[1]*B[5]+A[2],A[3]*B[0]+A[4]*B[3],A[3]*B[1]+A[4]*B[4],A[3]*B[2]+A[4]*B[5]+A[5]];const tr=(x,y)=>[1,0,x,0,1,y],sc=(a,b=a)=>[a,0,0,0,b,0],ro=a=>[Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a),0];
let CLIP;const draw=(tx_,M_,w,h,mode=0,o={})=>{const m=mul(CLIP,M_);gl.uniform3f(U.m0,m[0],m[1],m[2]);gl.uniform3f(U.m1,m[3],m[4],m[5]);const b=o.box||[0,0,w,h];gl.uniform4f(U.box,...b);gl.uniform2f(U.sz,w,h);gl.uniform1f(U.mode,mode);gl.uniform1f(U.far,o.far||1);gl.uniform1f(U.al,o.al===undefined?1:o.al);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,o.m||tx_);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx_);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const petals=[];{const r=R(77);for(let i=0;i<64;i++)petals.push({x:r(),y:r(),z:.45+r()*r()*1.7,p:r()*9,v:r(),c:r()*4|0,k:-9})}
const PET=[['#ffd9e6','#f77fae'],['#ffb3cf','#e8558f'],['#fff0f4','#ff9fc2'],['#ff92bb','#c93674']].map(([a,b])=>{const c=mk(64,48),g=c.getContext('2d'),q=g.createLinearGradient(4,0,60,0);q.addColorStop(0,b);q.addColorStop(1,a);g.translate(32,24);g.beginPath();g.moveTo(-28,0);g.bezierCurveTo(-12,-22,18,-22,28,-6);g.lineTo(23,0);g.lineTo(28,6);g.bezierCurveTo(18,22,-12,22,-28,0);g.fillStyle=q;g.fill();g.strokeStyle=b;g.globalAlpha=.5;g.lineWidth=1.5;for(const k of[-7,0,7]){g.beginPath();g.moveTo(-24,0);g.quadraticCurveTo(0,k*1.3,20,k);g.stroke()}return c});
const sm01=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
const ap=(m,x,y)=>[m[0]*x+m[1]*y+m[2],m[3]*x+m[4]*y+m[5]],about=(a,x,y)=>mul(mul(tr(x,y),ro(a)),tr(-x,-y)),lerp=(a,b,k)=>a+(b-a)*k;
const REST={rx:0,ry:0,rot:0,flip:1,sq:0,tA:0,hA:0,ha:0,Lx:0,Ly:0,Lr:0,Rx:0,Ry:0,Rr:0,fo:0,sA:0,arm:0,sx:470,sy:315,hx:292,hy:606,sw:.655,vis:0,nx:0,ny:0,rA:0};
const EZ={l:u=>u,o:u=>1-Math.pow(1-u,3),i:u=>u*u*u,s:u=>u*u*(3-2*u),x:u=>u>=1?1:1-Math.pow(2,-11*u),b:u=>{const c=1.7;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)}};
const ik=(A,T,a0,j0,h0,bend)=>{const l1=Math.hypot(j0[0]-a0[0],j0[1]-a0[1]),l2=Math.hypot(h0[0]-j0[0],h0[1]-j0[1]);let dx=T[0]-A[0],dy=T[1]-A[1],d=Math.hypot(dx,dy)||1;const m=(l1+l2)*.9995;let st=1;if(d>m){st=Math.min(1.14,d/m);if(d>m*st){dx*=m*st/d;dy*=m*st/d;d=m*st}}const D=d/st,ca=Math.max(-1,Math.min(1,(l1*l1+D*D-l2*l2)/(2*l1*D))),b=Math.atan2(dy,dx)+bend*Math.acos(ca),J=[A[0]+Math.cos(b)*l1*st,A[1]+Math.sin(b)*l1*st],E=[A[0]+dx,A[1]+dy];
 const u=b-Math.atan2(j0[1]-a0[1],j0[0]-a0[0]),l=Math.atan2(E[1]-J[1],E[0]-J[0])-Math.atan2(h0[1]-j0[1],h0[0]-j0[0]);return{A,J,E,U:mul(mul(tr(...A),ro(u)),tr(-a0[0],-a0[1])),L:mul(mul(tr(...J),ro(l)),tr(-j0[0],-j0[1])),u,l}};
const SH=[425,295],EL=[398,455],HD=[355,775],LEG={L:[[480,760],[462,1090],[447,1430]],R:[[625,760],[652,1095],[668,1430]]};
const fkSam=(q,t)=>{const br=Math.sin(t*1.6)*(1-q.arm*.6),b={q};
 b.ROOT=mul(mul(tr(q.rx,q.ry),about(q.rot,555,700)),mul(mul(tr(555,1480),sc(1-q.sq*.6,1+q.sq)),tr(-555,-1480)));
 b.TOR=mul(b.ROOT,mul(about(q.tA+br*.004,550,640),mul(mul(tr(550,640),sc(1+br*.003,1+br*.005)),tr(-550,-640))));b.HEAD=mul(b.TOR,about(q.hA+Math.sin(t*.4)*.025*(1-q.arm),520,222));b.HAT=mul(b.HEAD,about(q.ha+Math.sin(t*.9+1)*.008,488,130));
 for(const k of['L','R']){const [h,kn,an]=LEG[k],dx=q[k+'x'],dy=q[k+'y'],g=[an[0]+dx,an[1]+dy],f=ap(b.ROOT,an[0]+dx,an[1]+dy),T=[lerp(g[0],f[0],q.fo),lerp(g[1],f[1],q.fo)];const e=ik(ap(b.ROOT,...h),T,h,kn,an,1);e.F=mul(mul(tr(...e.E),ro(q[k+'r']+q.rot*q.fo)),tr(-an[0],-an[1]));b[k]=e}
 b.SAYA=mul(b.ROOT,about(q.sA+br*.004,410,735));b.N=ik(ap(b.TOR,...SH),ap(b.SAYA,HD[0]+q.nx,HD[1]+q.ny),SH,EL,HD,-1);
 b.FAR=mul(b.TOR,about(q.rA+br*.008,660,320));
 // the sword: in the hand, or in its scabbard
 const hd=ap(b.ROOT,q.hx,q.hy),an=q.sw+q.rot;b.S=ik(ap(b.TOR,q.sx,q.sy),hd,SH,EL,HD,-1);b.SW=mul(mul(tr(...(q.arm>.02?b.S.E:hd)),ro(an-.655)),tr(-292,-606));if(q.arm<=.02||q.vis<.5&&q.hx===292)b.SW=mul(b.SAYA,tr(0,0));
 b.blade=mul(mul(tr(...ap(b.SW,292,606)),ro(Math.atan2(b.SW[3],b.SW[0])+.655)),tr(54,0));b.FLIP=mul(mul(tr(555+q.rx,0),sc((q.flip<0?-1:1)*(.58+.42*Math.abs(q.flip)),1)),tr(-555-q.rx,0));return b};
const NX=9,NY=9,X0=250,X1=1000,Y0=585,Y1=1420,net=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=lerp(X0,X1,i/(NX-1)),y=lerp(Y0,Y1,j/(NY-1)),v=sm01(640,1330,y),r=sm01(660,960,x);net.push({x,y,p:[x,y],v:[0,0],o:[0,0],k:lerp(1500,150,Math.min(1,v*1.05))*lerp(1,.42,r*Math.min(1,v*3)),w:Math.min(1,v*.75+r*sm01(690,820,y)*.9),l:30+105*Math.max(v*.8,r)})}
const cr=u=>[(-u+2*u*u-u*u*u)/2,(2-5*u*u+3*u*u*u)/2,(u+4*u*u-3*u*u*u)/2,(-u*u+u*u*u)/2];
const netW=(x,y)=>{const gx=Math.min(NX-1.001,Math.max(0,(x-X0)/(X1-X0)*(NX-1))),gy=Math.min(NY-1.001,Math.max(0,(y-Y0)/(Y1-Y0)*(NY-1))),i=Math.floor(gx),j=Math.floor(gy),a=cr(gx-i),b=cr(gy-j),o=[];for(let m=-1;m<3;m++)for(let n=-1;n<3;n++)o.push([Math.min(NY-1,Math.max(0,j+m))*NX+Math.min(NX-1,Math.max(0,i+n)),a[n+1]*b[m+1]]);return o};
const P2=gl.createProgram();{const V='attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 p=vec3(a,1.);gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}',F='precision mediump float;varying vec2 v;uniform sampler2D T;uniform vec4 tint;uniform float N,al;void main(){vec4 c=texture2D(T,v);float g=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(c.rgb,mix(c.rgb,vec3(g),.32)*vec3(.42,.37,.7),N);c.rgb=mix(c.rgb,tint.rgb*c.a,tint.a);gl_FragColor=c*al;}';for(const [k,s] of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(P2,h)}gl.bindAttribLocation(P2,0,'a');gl.bindAttribLocation(P2,1,'c');gl.linkProgram(P2)}
const U2={};for(const n of['m0','m1','T','tint','N','al'])U2[n]=gl.getUniformLocation(P2,n);
const quadBuf=gl.getParameter(gl.ARRAY_BUFFER_BINDING),posBuf=gl.createBuffer();
const PUFF=(()=>{const c=mk(64,64),g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(244,226,226,.9)');q.addColorStop(.5,'rgba(232,206,212,.4)');q.addColorStop(1,'rgba(232,206,212,0)');g.fillStyle=q;g.fillRect(0,0,64,64);return c})();let camY=0;
const boughs=[{B:[1130,200,60,200],v:0,a:0,f:1},{B:[1080,215,940,520],v:0,a:0,f:1.5},{B:[800,150,400,440],v:0,a:0,f:1.25},{B:[1330,300,1500,90],v:0,a:0,f:.8}];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const S={...REST,arm:1,vis:1,ry:55,Lx:-70,Rx:70,tA:-.04,hx:120,hy:490,sx:440,sy:315,sw:3.85,rA:.05};
let ac=null;const audio=()=>{if(!ac&&window.AudioContext){ac=new AudioContext;ac.out=ac.createGain();ac.out.gain.value=.7;ac.out.connect(ac.destination)}if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});return ac};
const noise=(sec,f,type,g,dl=0,q=1,sh=2)=>{if(!ac)return;const n=ac.sampleRate*sec|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,sh);const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),v=ac.createGain();s.buffer=b;fl.type=type;fl.frequency.value=f;fl.Q.value=q;v.gain.value=g;s.connect(fl);fl.connect(v);v.connect(ac.out);s.start(ac.currentTime+dl)};
const tone=(f,sec,g,dl=0,to=f,type='sine')=>{if(!ac)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+dl;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+sec);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0005,t+sec);o.connect(v);v.connect(ac.out);o.start(t);o.stop(t+sec)};
const SND={swish(k=1){noise(.2,2300,'bandpass',.45*k,0,.8,3)},steel(k=1){noise(.05,5200,'highpass',.35*k);for(const [f,g] of[[2093,.09],[3170,.06],[4710,.04]])tone(f*rnd(.97,1.03),.7,g*k)},flesh(){noise(.16,700,'lowpass',.9);tone(150,.2,.4,0,60)},drum(k=1){tone(92,.9,.75*k,0,44);noise(.12,320,'lowpass',.6*k)},wind(){noise(1.6,520,'bandpass',.18,0,.7,1)},step(){noise(.06,420,'lowpass',.12)},bell(){tone(880,1.6,.12);tone(1318,1.3,.07)}};
const kanji=(s,col='#d3122b',ms=700)=>{kan.textContent=s;kan.style.color=col;kan.style.transition='none';kan.style.opacity=1;kan.style.transform='scale(1.25) rotate(-4deg)';void kan.offsetWidth;kan.style.transition=`transform .12s cubic-bezier(0,1.6,.6,1),opacity .35s ${ms}ms`;kan.style.transform='rotate(-4deg)';kan.style.opacity=0};
{
// ── A fighter's body: the painted parts in one picture, drawn in one call ──
// Same skeleton (fkSam) and same places as sam.js, but every point of the cloth is a weighted sum of
// bones worked out once: nothing is allocated from one image to the next, and two fighters keep their
// own cloth. `sheet` = {places, image}: see skins.py.
const BONES=['ROOT','TOR','HEAD','HAT','FAR','SAYA','SW','LU','LL','LF','RU','RL','RF','NU','NL','SU','SL','BLADE'],BI=Object.fromEntries(BONES.map((n,i)=>[n,i]));
const HEMS={N:['NL',440,700,190,110],S:['SL',440,700,150,110],F:['FAR',760,680,170,110],H:['HEAD',660,205,120,70]},HK=Object.keys(HEMS);
const wMix=(a,b,k)=>{const o={};for(const n in a)o[n]=(o[n]||0)+a[n]*(1-k);for(const n in b)o[n]=(o[n]||0)+b[n]*k;return o};
const wTrunk=(x,y)=>wMix({ROOT:1},{TOR:1},1-sm01(520,665,y));
const wLeg=(k,x,y)=>{const [h,kn]=LEG[k];return wMix({ROOT:1},wMix({[k+'U']:1},{[k+'L']:1},sm01(kn[1]-110,kn[1]+110,y)),y<h[1]?0:sm01(h[1],h[1]+130,y))};
const wHakama=(x,y)=>y<665?wTrunk(x,y):wMix(wMix(wLeg('L',x,y),wLeg('R',x,y),sm01(430,690,x)),{ROOT:1},sm01(700,900,x)*.55);
const wSleeve=k=>(x,y)=>wMix({[k+'U']:1},{[k+'L']:1},sm01(395,520,y)),hSleeve=(x,y)=>Math.pow(sm01(430,740,y),1.5)*(.45+.55*sm01(330,470,x));
const wFoot=k=>(x,y)=>wMix(wMix({[k+'L']:1},{[k+'U']:1},1-sm01(1035,1155,y)),{[k+'F']:1},sm01(1395,1450,y)),one=n=>()=>({[n]:1});
// from back to front: place in the picture, mesh, bones, spring; `when`: only with the sword drawn (1) or sheathed (0)
const LAYERS=[
 {n:'blade',m:[1,1],w:one('BLADE')},{n:'hilt',m:[2,2],w:one('SW'),when:1},{n:'handN',m:[2,6],w:one('SL'),when:1},{n:'sleeveN',m:[8,16],w:wSleeve('S'),hem:['S',hSleeve],when:1},
 {n:'sleeveR',m:[8,14],w:one('FAR'),hem:['F',(x,y)=>Math.pow(sm01(400,710,y),1.5)]},{n:'hatU',m:[6,2],w:one('HAT')},{n:'head',m:[3,3],w:(x,y)=>wMix({HEAD:1},{TOR:1},sm01(200,262,y))},
 {n:'skirtIn',m:[14,4],w:wHakama,net:1},{n:'legR',m:[2,18],w:wFoot('R')},{n:'legL',m:[3,18],w:wFoot('L')},{n:'skirt',m:[24,26],w:wHakama,net:1},{n:'torso',m:[8,14],w:wTrunk},{n:'obi',m:[5,4],w:wTrunk},
 {n:'pony',m:[10,6],w:one('HEAD'),hem:['H',(x,y,b)=>Math.pow(sm01(b[0]+8,b[0]+b[2],x),1.4)]},{n:'saya',m:[2,2],w:one('SAYA')},{n:'hilt',m:[2,2],w:one('SAYA'),when:0},{n:'handN',m:[2,8],w:one('NL')},
 {n:'sleeveN',m:[8,16],w:wSleeve('N'),hem:['N',hSleeve]},{n:'hatF',m:[8,3],w:one('HAT')}];
const NN=NX*NY,netL=net.map(q=>{const w=wHakama(q.x,q.y);return Object.keys(w).filter(n=>w[n]>.001).map(n=>[BI[n]*6,w[n]*q.x,w[n]*q.y,w[n]])});
const potTex=c=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);for(const [k,v] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameteri(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,2);return x};
// what never changes for a fighter: mesh, weights, picture. o: {places, image, meta, blade:{x,y,w,h}, hat, mane, saya, weapon(ctx,x,y,w,h)}
const makeLook=o=>{const W=1024,H=2048,c=mk(W,H),g=c.getContext('2d'),pos=[],uv=[],idx=[],inf=[],start=[0],nw=[],hw=[],hk=[],ranges=[];
 g.drawImage(o.image,0,0);const WR=[4,1872,1016,164];g.clearRect(0,1860,W,188);o.weapon(g,...WR);
 for(const L of LAYERS){let n=L.n;if((n==='hatU'||n==='hatF')&&!o.hat||n==='saya'&&!o.saya||n==='hilt'&&(o.noHilt||!L.when&&!o.saya))continue;
  let r,b,f=L.w;if(n==='blade'){r=WR;b=[o.blade.x,o.blade.y,o.blade.w,o.blade.h]}else{const m=o.meta[n];r=o.places[n==='pony'&&o.mane?'mane':n];b=n==='pony'&&o.mane?[m[0]-10,m[1]-34,r[2],r[3]]:m}
  if(o.hat>1&&(n==='hatU'||n==='hatF')){const k=o.hat,cx=488,cy=150;b=[cx+(b[0]-cx)*k,cy+(b[1]-cy)*k,b[2]*k,b[3]*k]}
  const [mx,my]=L.m,i0=pos.length/2,v0=idx.length;
  for(let j=0;j<=my;j++)for(let i=0;i<=mx;i++){const x=b[0]+b[2]*i/mx,y=b[1]+b[3]*j/my;pos.push(x,y);uv.push((r[0]+r[2]*i/mx)/W,(r[1]+r[3]*j/my)/H);
   const w=f(x,y);for(const k in w)if(w[k]>.002)inf.push(BI[k]*6,w[k]*x,w[k]*y,w[k]);start.push(inf.length);
   if(L.net){const s=sm01(610,780,y);for(const [q,k] of netW(x,y))nw.push(q*2,k*s)}else for(let q=0;q<16;q++)nw.push(0,0);
   hk.push(L.hem?HK.indexOf(L.hem[0])*2:-1);hw.push(L.hem?L.hem[1](x,y,b):0)}
  for(let j=0;j<my;j++)for(let i=0;i<mx;i++){const a=i0+j*(mx+1)+i;idx.push(a,a+1,a+mx+1,a+1,a+mx+2,a+mx+1)}
  ranges.push({n,when:L.when,net:L.net,v:[i0,pos.length/2],i:[v0,idx.length]})}
 const ub=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ub);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(uv),gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);
 return{tex:potTex(c),ub,ib,count:idx.length,nv:pos.length/2,inf:new Float32Array(inf),start:new Uint32Array(start),nw:new Float32Array(nw),hk:new Int8Array(hk),hw:new Float32Array(hw),ranges,mane:!!o.mane}};
// one fighter's moving part: his bones, cloth and points
const makeBody=look=>({look,B:new Float32Array(BONES.length*6),np:new Float32Array(NN*2),nv:new Float32Array(NN*2),nt:new Float32Array(NN*2),no:new Float32Array(NN*2),nf:new Float32Array(NN*2),hp:new Float32Array(8),hv:new Float32Array(8),ho:new Float32Array(8),on:false,rx:0,ry:0,out:new Float32Array(look.nv*2),vb:gl.createBuffer(),flip:[1,0,0,0,1,0]});
const setBones=(o,b)=>{const B=o.B,p=(n,m)=>B.set(m,BI[n]*6);p('ROOT',b.ROOT);p('TOR',b.TOR);p('HEAD',b.HEAD);p('HAT',b.HAT);p('FAR',b.FAR);p('SAYA',b.SAYA);p('SW',b.SW);p('BLADE',b.blade);
 p('LU',b.L.U);p('LL',b.L.L);p('LF',b.L.F);p('RU',b.R.U);p('RL',b.R.L);p('RF',b.R.F);p('NU',b.N.U);p('NL',b.N.L);p('SU',b.S.U);p('SL',b.S.L);o.flip=b.FLIP;o.vis=b.q.vis>.5;o.arm=b.q.arm>.02};
// cloth and hair on springs. dx, dy: how far he moved since the last time (the cloth stays behind)
const simBody=(o,b,t,dt,wind,dx,dy=0)=>{const B=o.B,T=o.nt,P=o.np,V=o.nv,F=o.nf,hp=o.hp,hv=o.hv;
 for(let i=0;i<NN;i++){let x=0,y=0;for(const [m,wx,wy,w] of netL[i]){x+=B[m]*wx+B[m+1]*wy+B[m+2]*w;y+=B[m+3]*wx+B[m+4]*wy+B[m+5]*w}T[2*i]=x;T[2*i+1]=y}
 const ht=o.ht||(o.ht=new Float32Array(8));HK.forEach((k,i)=>{const h=HEMS[k],m=BI[h[0]]*6;ht[2*i]=B[m]*h[1]+B[m+1]*h[2]+B[m+2];ht[2*i+1]=B[m+3]*h[1]+B[m+4]*h[2]+B[m+5]});
 const rx=B[0]*555+B[1]*900+B[2],ry=B[3]*555+B[4]*900+B[5];
 if(!o.on){o.on=true;P.set(T);V.fill(0);hp.set(ht);hv.fill(0)}else{const cx=(rx-o.rx)*.8+Math.max(-160,Math.min(160,dx))*.22,cy=(ry-o.ry)*.8-Math.max(-130,Math.min(130,dy))*.34;for(let i=0;i<NN;i++){P[2*i]+=cx;P[2*i+1]+=cy}for(let i=0;i<4;i++){hp[2*i]+=cx;hp[2*i+1]+=cy}}
 o.rx=rx;o.ry=ry;
 for(let i=0;i<NN;i++){const q=net[i],ph=t*3.3-q.x*.010-q.y*.0065,W=wind*q.w*q.k;F[2*i]=W*(9*Math.sin(ph)+5*Math.sin(ph*.57+2)+5);F[2*i+1]=W*(13*Math.sin(ph*1.05+.9)+6*Math.sin(ph*1.7)-3)}
 const n=Math.max(1,Math.ceil(dt/.0085)),h=dt/n;
 for(let s=0;s<n;s++){for(let i=0;i<NN;i++){const q=net[i],k=q.k,c=.72*Math.sqrt(k);for(let a=2*i;a<2*i+2;a++){V[a]+=h*((T[a]-P[a])*k-V[a]*c+F[a]);P[a]+=h*V[a];const d=P[a]-T[a];if(d>q.l||d<-q.l){P[a]=T[a]+(d>0?q.l:-q.l);V[a]*=.5}}}
  for(let i=0;i<4;i++){const e=HEMS[HK[i]],mane=i===3&&o.look.mane,k=mane?62:e[3],c=.6*Math.sqrt(k),ph=t*3.1+HK[i].charCodeAt(0),W=wind*k*(i===3?1.5:1),lim=mane?190:e[4];for(let a=0;a<2;a++){const j=2*i+a;hv[j]+=h*((ht[j]-hp[j])*k-hv[j]*c+W*(a?6*Math.cos(ph*1.1):5*Math.sin(ph)+4));hp[j]+=h*hv[j];const d=hp[j]-ht[j];if(d>lim||d<-lim){hp[j]=ht[j]+(d>0?lim:-lim);hv[j]*=.5}}}}
 for(let i=0;i<NN*2;i++)o.no[i]=P[i]-T[i];for(let i=0;i<8;i++)o.ho[i]=hp[i]-ht[i]};
// every point of the body where the bones and the springs put it
const skinBody=o=>{const L=o.look,B=o.B,I=L.inf,S_=L.start,O=o.out,N=o.no,Hh=o.ho,W=L.nw;
 for(const r of L.ranges){const [a,z]=r.v;if(r.n==='blade'&&!o.vis||r.when===1&&!o.arm||r.when===0&&o.arm){O.fill(0,2*a,2*z);continue}
  for(let v=a;v<z;v++){let x=0,y=0;for(let i=S_[v];i<S_[v+1];i+=4){const m=I[i],wx=I[i+1],wy=I[i+2],w=I[i+3];x+=B[m]*wx+B[m+1]*wy+B[m+2]*w;y+=B[m+3]*wx+B[m+4]*wy+B[m+5]*w}
   if(r.net)for(let i=v*32;i<v*32+32;i+=2){const q=W[i],k=W[i+1];x+=N[q]*k;y+=N[q+1]*k}else if(L.hk[v]>=0){x+=Hh[L.hk[v]]*L.hw[v];y+=Hh[L.hk[v]+1]*L.hw[v]}
   O[2*v]=x;O[2*v+1]=y}}};
let bodyOn=false;
const drawBody=(o,M_,pts,al,tint)=>{const m=mul(CLIP,mul(M_,o.flip)),L=o.look;gl.useProgram(P2);gl.enableVertexAttribArray(1);gl.uniform3f(U2.m0,m[0],m[1],m[2]);gl.uniform3f(U2.m1,m[3],m[4],m[5]);gl.uniform4f(U2.tint,tint[0],tint[1],tint[2],tint[3]);gl.uniform1f(U2.N,nT);gl.uniform1i(U2.T,0);gl.uniform1f(U2.al,al);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,L.tex);
 gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.bufferData(gl.ARRAY_BUFFER,pts,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,L.ub);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,L.ib);gl.drawElements(gl.TRIANGLES,L.count,gl.UNSIGNED_SHORT,0);
 gl.disableVertexAttribArray(1);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)};
// ── the weapons, in the bottom strip of the picture (x0,y0,w,h) ──
const steel=(g,len,h,curve)=>{const top=x=>h*.52-Math.sin(x/len*1.5)*h*.36*curve,sh=()=>{g.beginPath();g.moveTo(0,top(0)-h*.10);for(let x=0;x<=len*.96;x+=len/60)g.lineTo(x,top(x)-h*.12+x/len*h*.03);g.lineTo(len,top(len)+h*.03);for(let x=len*.955;x>=0;x-=len/60)g.lineTo(x,top(x)+h*.13-x/len*h*.02);g.closePath()};
 sh();const G=g.createLinearGradient(0,h*.1,0,h*.72);G.addColorStop(0,'#59627f');G.addColorStop(.45,'#a9b4cc');G.addColorStop(1,'#eef3fb');g.fillStyle=G;g.fill();g.save();g.clip();g.strokeStyle='#fbfdff';g.lineWidth=h*.1;g.beginPath();for(let x=0;x<=len;x+=len/110)g.lineTo(x,top(x)+h*.105+Math.sin(x*.12)*h*.014+Math.sin(x*.05)*h*.016);g.stroke();g.strokeStyle='rgba(50,56,88,.8)';g.lineWidth=h*.022;g.beginPath();for(let x=0;x<=len;x+=len/60)g.lineTo(x,top(x)-h*.03);g.stroke();g.restore();sh();g.strokeStyle='rgba(28,24,48,.8)';g.lineWidth=h*.03;g.stroke()};
const WEAPONS={
 katana:{blade:{x:0,y:-29,w:452,h:64},tip:[430,-12],near:[150,2],draw(g,x,y,w,h){g.save();g.translate(x,y+h*.18);steel(g,w,h*.62,1);g.fillStyle='#b98548';g.fillRect(-1,h*.2,w*.03,h*.26);g.restore()}},
 // a great blade, the edge red as if heated
 nodachi:{blade:{x:0,y:-46,w:690,h:98},tip:[672,-20],near:[220,2],draw(g,x,y,w,h){g.save();g.translate(x,y+h*.14);steel(g,w,h*.7,1);g.globalCompositeOperation='source-atop';const G=g.createLinearGradient(0,0,w,0);G.addColorStop(0,'rgba(120,10,20,.1)');G.addColorStop(1,'rgba(255,60,40,.42)');g.fillStyle=G;g.fillRect(0,0,w,h*.7);g.globalCompositeOperation='source-over';g.fillStyle='#d8a24c';g.fillRect(-1,h*.2,w*.022,h*.32);g.restore()}},
 // the shaft: the scabbard's own lacquer and flowers, stretched; the blade at its end
 naginata:{blade:{x:-470,y:-41,w:1180,h:84},tip:[700,-26],near:[400,0],draw(g,x,y,w,h){const a=w*.70,c=g.createLinearGradient(0,y+h*.42,0,y+h*.60);c.addColorStop(0,'#5d3a5c');c.addColorStop(.35,'#c98aa8');c.addColorStop(.6,'#6a2c4e');c.addColorStop(1,'#1c0a1a');g.fillStyle=c;g.fillRect(x,y+h*.42,a,h*.18);for(const q of[0,.06,.36,.42,.62,.94]){g.fillStyle='#e8bf6a';g.fillRect(x+a*q,y+h*.40,a*.014,h*.22)}g.fillStyle='rgba(20,6,18,.55)';for(let q=.12;q<.34;q+=.02)g.fillRect(x+a*q,y+h*.42,a*.006,h*.18);
  g.save();g.translate(x+a,y+h*.06);steel(g,w-a,h*.86,1.05);g.restore();g.fillStyle='#d8a24c';g.fillRect(x+a-w*.012,y+h*.34,w*.022,h*.34)}}};

// ── The four fighters: stance, blows, special moves ──
// Times are in frames (1/60 s): st before the blow, ac while it can touch, rc to come back.
// A pose only names what changes (see REST in sam.js); a move goes `from` a wind-up `to` the end of the
// blow. The reach is not written: it is measured on the pose, so what touches is what is seen.
const PK=Object.keys(REST);
const compile=(base,k,len)=>{const T={};for(const p of PK)T[p]=[[0,EZ.l,base[p]]];for(const [t,e,o] of k)for(const p in o)if(T[p])T[p].push([t,EZ[e],o[p]]);return{T,len}};
const evalAnim=(a,s,q)=>{for(const p of PK){const K=a.T[p];let i=K.length-1;while(i>0&&K[i-1][0]>s)i--;if(s>=K[i][0]||!i)q[p]=K[i][2];else{const A=K[i-1],B=K[i];q[p]=A[2]+(B[2]-A[2])*B[1](Math.min(1,Math.max(0,(s-A[0])/(B[0]-A[0]||1))))}}return q};
const feet=(S,r)=>({rx:r,Lx:S.Lx+r*1.12-(r<-40?30:0),Rx:S.Rx+r*.8});
// a blow: wind-up, a breath held, the cut, the follow-through, back on guard
const blow=(S,base,o)=>{const {st,ac,rc}=o,len=st+ac+rc,A={vis:1,arm:1,...o.a},B={...feet(S,o.r||0),...o.b},w=o.w||.62;
 const k=[[Math.max(1,st*w),'o',A],[st-.6,'l',A],[st+ac*.62,'x',B],...(o.k||[])];
 if(!o.k)k.push([st+ac+rc*.30,'o',{...B,sw:B.sw+Math.sign(B.sw-A.sw||1)*.14,tA:(B.tA||0)-.015}]);
 k.push([len-3,'s',{...base,rx:B.rx,Lx:base.Lx+B.rx,Rx:base.Rx+B.rx,vis:1}],[len,'l',{vis:base.vis}]);
 return{...o,len,anim:compile(base,k,len)}};
const UP={hx:170,hy:110,sy:285,sw:4.9,tA:.10,ry:42},UPB={hx:215,hy:50,sy:280,sw:5.3,tA:.15,ry:34},LOWB={hx:215,hy:650,sw:1.85,tA:-.10,ry:98},SIDE={hx:330,hy:600,sx:520,sw:1.15,tA:-.14,ry:112},BACK={hx:270,hy:420,sx:520,sw:3.16,tA:.07,ry:78};
const DOWN={hx:20,hy:620,sy:330,sw:2.2,tA:-.18,ry:96,rA:-.15},RISE={hx:20,hy:240,sw:4.3,tA:.05,ry:48,rA:.25},THR={hx:-70,hy:385,sx:400,sw:3.16,tA:-.15,ry:98,rA:.5},FLAT={hx:-20,hy:360,sx:410,sw:3.9,tA:-.07,ry:92,rA:.42};
const crouch=S=>({...S,ry:S.ry+185,Lx:S.Lx-70,Rx:S.Rx+120,tA:S.tA-.08,hA:.05});
const AIRF={Lx:-70,Ly:-190,Lr:.4,Rx:60,Ry:-130,Rr:.6};
// blows every sword shares; `t` slows them, `d` their damage
const normals=(S,C,{t=0,d=1,P={}})=>{const N=(o,b=S)=>blow(S,b,{...o,st:o.st+Math.round(t*o.st/8),rc:o.rc+Math.round(t*o.rc/14),dmg:Math.round(o.dmg*d),...(P[o.id]||{})}),a=k=>P[k]&&P[k].a,b=k=>P[k]&&P[k].b;
 return{
 L:N({id:'L',rank:1,st:5,ac:3,rc:9,r:-70,dmg:34,hs:15,bs:11,a:{hx:160,hy:230,sw:4.5,tA:.05,ry:50},b:{hx:-5,hy:440,sw:2.95,tA:-.09,ry:78,rA:.1}}),
 M:N({id:'M',rank:2,st:8,ac:3,rc:15,r:-170,dmg:62,hs:20,bs:14,a:UP,b:DOWN}),
 H:N({id:'H',rank:3,st:13,ac:4,rc:21,r:-290,dmg:104,hs:25,bs:17,push:900,big:1,a:SIDE,b:FLAT}),
 K:N({id:'K',rank:2,kick:1,st:7,ac:4,rc:14,r:-90,dmg:52,hs:19,bs:13,push:900,a:{Rx:20,Ry:-190,Rr:.2,tA:.05,ry:30},b:{Lx:S.Lx-40,Rx:-600,Ry:-560,Rr:1.0,tA:.17,ry:22,rA:-.5}}),
 cL:N({id:'cL',rank:1,low:1,st:5,ac:3,rc:9,r:-50,dmg:30,hs:14,bs:10,a:{hx:250,hy:480,sw:2.95},b:{hx:-20,hy:500,sw:2.9,tA:-.2,ry:C.ry}},C),
 cM:N({id:'cM',rank:2,low:1,st:8,ac:4,rc:15,r:-120,dmg:56,hs:20,bs:13,a:{hx:330,hy:520,sx:500,sw:1.2,ry:C.ry+10},b:{hx:0,hy:520,sw:3.05,tA:-.22,ry:C.ry,rA:.35}},C),
 cH:N({id:'cH',rank:3,up:1,st:9,ac:5,rc:25,r:-110,dmg:92,hs:26,bs:16,launch:-2150,big:1,a:{...LOWB,ry:C.ry+20},b:{hx:70,hy:110,sy:285,sw:4.75,ry:6,tA:.12,rA:.5}},C),
 cK:N({id:'cK',rank:2,kick:1,low:1,kd:1,st:8,ac:4,rc:20,r:-40,dmg:54,hs:20,bs:12,a:{Rx:170,Ry:-40,ry:C.ry+20},b:{Lx:S.Lx+30,Rx:-600,Ry:-26,Rr:.25,tA:.14,ry:C.ry+24,rA:-.6}},C),
 fH:N({id:'fH',rank:3,over:1,st:21,ac:4,rc:19,r:-240,dmg:88,hs:24,bs:15,big:1,w:.5,a:UPB,b:{...DOWN,hy:660,sw:2.05,ry:120}}),
 jL:N({id:'jL',rank:1,air:1,st:5,ac:6,rc:8,dmg:32,hs:17,bs:11,a:{...AIRF,hx:200,hy:240,sw:4.4},b:{...AIRF,rx:0,hx:0,hy:520,sw:2.75}}),
 jM:N({id:'jM',rank:2,air:1,st:7,ac:6,rc:12,dmg:56,hs:20,bs:13,a:{...AIRF,...UP,ry:0},b:{...AIRF,rx:0,...DOWN,ry:0}}),
 jH:N({id:'jH',rank:3,air:1,st:10,ac:7,rc:14,dmg:84,hs:24,bs:16,spike:1,big:1,a:{...AIRF,...UPB,ry:-10},b:{...AIRF,rx:0,hx:20,hy:700,sy:345,sw:1.75,tA:-.3,ry:10}}),
 jK:N({id:'jK',rank:2,air:1,kick:1,st:5,ac:10,rc:8,dmg:50,hs:19,bs:12,a:{Lx:0,Ly:-240,Rx:120,Ry:-300,Rr:.4,tA:.05,ry:0},b:{Lx:-330,Ly:-330,Lr:.7,Rx:200,Ry:-380,Rr:-.4,tA:.12,rx:0,ry:0}})}};
// ── reactions and postures, from the fighter's own stance ──
const GUARD={hx:115,hy:430,sx:430,sw:4.85,tA:.03,ry:72,Lx:-90,Rx:85,vis:1};
const TUCK={fo:1,ry:-10,sq:-.05,tA:-.26,hA:-.1,Lx:-90,Ly:-300,Lr:.3,Rx:20,Ry:-260,Rr:.5,rA:.5},DROP={fo:0,ry:-20,sq:.03,tA:.02,Lx:-85,Ly:-70,Lr:.22,Rx:55,Ry:10,Rr:.5},GLIDE={ry:-10,tA:-.06,Lx:-60,Ly:-60,Lr:.6,Rx:70,Ry:-120,Rr:.9,rA:1},RUN={ry:112,tA:-.30,hA:.14,Lx:0,Rx:0,hx:185,hy:500,sx:440,sw:5.0,rA:.75,sA:-.12,vis:1};
const postures=(S,C)=>{const c=(k,l,b=S)=>compile(b,k,l),back=(t,b=S)=>[t,'s',{...b,rx:0}];const LIE={rot:1.46,fo:1,ry:560,Lx:-20,Rx:60,Ly:-30,Ry:-60,Lr:-.3,hx:330,hy:560,sw:2.4,tA:.05,hA:.1,rA:-.4};return{
 stand:c([],1),crouch:c([],1,C),
 pre:c([[3.4,'o',{ry:S.ry+165,tA:-.20,hA:.08,Lx:S.Lx-10,Rx:S.Rx+10,rA:.45,sq:-.03}]],4),
 // jumps: the push, the knees drawn up at the top, the feet reaching for the ground. Forward and
 // backward, each his own way: see G in the fighters
 up:c([[4,'o',{ry:-40,sq:.05,tA:-.04,Lx:20,Ly:40,Lr:.7,Rx:70,Ry:70,Rr:.9,rA:-.35}],[15,'s',{...AIRF,Lx:-110,Ly:-250,Rx:50,Ry:-190,ry:10,sq:-.03,tA:-.10,rA:.3}],[30,'s',{Lx:-90,Ly:-220,Rx:40,Ry:-150,tA:-.02,rA:.6}],[46,'s',{...DROP,rA:.8}]],60),
 drop:c([[9,'s',{...DROP,rA:.7}]],40),
 flipF:c([[4,'o',{ry:-40,sq:.05,tA:-.12,Lx:10,Ly:40,Lr:.6,Rx:90,Ry:60,Rr:.9}],[11,'s',TUCK],[17,'l',{...TUCK,rot:-1.1}],[37,'l',{...TUCK,rot:-5.5}],[47,'o',{...DROP,rot:-6.2832,rA:.7}]],60),
 flipB:c([[4,'o',{ry:-40,sq:.06,tA:.16,Lx:-60,Ly:40,Lr:.4,Rx:20,Ry:60,Rr:.7}],[11,'s',{...TUCK,tA:.10}],[17,'l',{...TUCK,tA:.10,rot:1.1}],[37,'l',{...TUCK,tA:.05,rot:5.5}],[47,'o',{...DROP,rot:6.2832,rA:.7}]],60),
 // he turns on himself, upright, his sleeves out
 spinF:c([[4,'o',{ry:-40,sq:.06,tA:-.12,Lx:0,Ly:40,Rx:80,Ry:70,Rr:.9}],[14,'s',{...GLIDE}],[18,'l',{flip:0}],[21,'l',{flip:-1}],[24,'l',{flip:0}],[27,'l',{flip:1}],[31,'l',{flip:0}],[34,'l',{flip:-1}],[37,'l',{flip:0}],[41,'o',{flip:1}],[49,'s',{...DROP,rA:.6}]],60),
 // the heavy one: no figure, all his weight, the great blade high
 leap:c([[5,'o',{ry:-30,sq:.05,tA:-.16,Lx:-30,Ly:30,Rx:120,Ry:40,Rr:.8,hx:300,hy:240}],[20,'s',{Lx:-230,Ly:-290,Lr:.3,Rx:140,Ry:-150,Rr:.8,ry:10,tA:-.02,hx:240,hy:90,sw:5.5,rA:.5}],[46,'s',{...DROP,tA:-.2,hx:230,hy:140,sw:5.3}]],60),
 run:c([[5,'o',{...RUN}]],1),
 skid:c([[3,'o',{ry:120,tA:.20,Lx:-210,Rx:130,Lr:.25,hx:240,hy:520,rA:-.7}],[9,'l',{ry:112,tA:.16}],back(18)],18),
 land:c([[2,'o',{ry:S.ry+120,tA:-.12,Lx:S.Lx-20,Rx:S.Rx+20,rA:.5}],back(11)],11),
 heavy:c([[2,'x',{ry:S.ry+215,tA:-.26,hA:.1,Lx:S.Lx-90,Rx:S.Rx+90,rA:.8}],[7,'l',{ry:S.ry+190}],back(20)],20),
 // one long push of the back leg, low, then the feet close up
 dash:c([[2,'o',{ry:138,tA:-.22,Lx:-60,Rx:170}],[6,'o',{ry:122,tA:-.34,hA:.12,Lx:-330,Ly:-34,Lr:-.25,Rx:330,Ry:-30,Rr:.8,rA:.9,sA:-.2}],[11,'s',{ry:128,tA:-.26,Lx:-240,Ly:0,Lr:0,Rx:110,Ry:-50,Rr:.5}],back(18)],18),
 // a hop back, both feet off the ground, eyes on him
 bdash:c([[2,'o',{ry:130,tA:-.10,Lx:-60,Rx:60}],[7,'o',{ry:-38,tA:.13,hA:-.06,Lx:-150,Ly:-150,Lr:.35,Rx:110,Ry:-90,Rr:.2,rA:-.7}],[12,'i',{ry:96,Lx:-150,Ly:0,Lr:0,Rx:190,Ry:0,Rr:0}],[15,'o',{ry:150,tA:-.06,rA:-.2}],back(22)],22),
 guard:c([[3,'x',GUARD]],1),cguard:c([[3,'x',{...GUARD,ry:C.ry,hy:470,Lx:C.Lx,Rx:C.Rx}]],1,C),
 block:c([[0,'l',GUARD],[3,'x',{hx:178,hy:415,sw:5.12,tA:.15,rx:0,ry:86}],[16,'s',GUARD]],16),cblock:c([[0,'l',{...GUARD,ry:C.ry,hy:470}],[3,'x',{hx:170,hy:450,sw:5.05,tA:.08}],[16,'s',{...GUARD,ry:C.ry,hy:470}]],16,C),
 // the parry: the blade waits turned away, then beats his aside: high, low, or over the head
 parry:c([[2,'x',{hx:150,hy:390,sx:450,sw:5.3,tA:.05,ry:70,vis:1,rA:-.2}],[30,'l',{}]],30),
 beat0:c([[0,'l',{hx:150,hy:390,sw:5.3,vis:1}],[4,'x',{hx:-20,hy:300,sx:410,sw:3.75,tA:-.12,ry:96,rA:.55}],[14,'o',{hx:-30,hy:310,sw:3.6}],back(26)],26),
 beat1:c([[0,'l',{hx:190,hy:560,sw:2.0,vis:1}],[4,'x',{hx:40,hy:170,sx:420,sy:290,sw:4.45,tA:.10,ry:36,rA:.45}],[14,'o',{hx:45,hy:150,sw:4.6}],back(26)],26),
 beat2:c([[0,'l',{hx:120,hy:170,sw:5.6,vis:1}],[4,'x',{hx:20,hy:560,sy:330,sw:2.45,tA:-.16,ry:104,rA:-.3}],[14,'o',{hx:10,hy:580,sw:2.35}],back(26)],26),
 recoil:c([[4,'x',{hx:390,hy:250,sx:545,sy:275,sw:5.95,tA:.24,hA:.16,ry:92,Rx:S.Rx+90,rA:-.6,vis:1}],[26,'l',{tA:.2,hA:.12}],back(44)],44),
 hitH:c([[3,'x',{tA:.27,hA:.24,hx:320,hy:440,sw:2.6,ry:82,Rx:S.Rx+70,rA:-.5,vis:1}],[10,'l',{tA:.2}],back(26)],26),
 hitL:c([[3,'x',{tA:-.34,hA:-.22,hx:250,hy:620,sw:2.2,ry:120,Rx:S.Rx+60,rA:.4,vis:1}],[10,'l',{tA:-.28}],back(26)],26),
 hitC:c([[3,'x',{tA:.12,hA:.22,hx:300,hy:520,sw:2.5}],back(24,C)],24,C),
 crumple:c([[5,'x',{tA:-.3,hA:-.2,hx:270,hy:600,sw:2.3,ry:120,vis:1}],[46,'s',{ry:330,Lx:-130,Rx:230,tA:-.4,hA:-.3}]],60),
 stun:c([[5,'x',{tA:.2,hA:.2,hx:370,hy:520,sx:540,sw:5.6,ry:104,Rx:S.Rx+90,vis:1}],[24,'s',{tA:.05,hA:-.1,hx:330,hy:640,sw:2.4}],[42,'s',{tA:.14,hA:.14}],[60,'s',{tA:.04,hA:-.08}]],70),
 // thrown in the air, on the ground, up again
 fly:c([[5,'x',{rot:.75,fo:1,Lx:-90,Rx:30,Ly:-60,Ry:-110,Lr:.3,Rr:.5,tA:.16,hA:.25,hx:330,hy:430,sw:2.4,rA:-.8,ry:0,vis:1}],[34,'s',{rot:1.25,tA:.1}]],60),
 fall:c([[0,'l',{rot:1.2,fo:1,ry:0}],[4,'i',LIE],[8,'o',{ry:500}],[14,'i',{ry:560}]],16),lie:c([[0,'l',LIE]],1),
 rise:c([[0,'l',LIE],[7,'s',{rot:.5,ry:420,fo:.5,Lx:-120,Rx:160,Ly:0,Ry:0}],[13,'s',{rot:0,fo:0,ry:260,tA:-.2}],back(24)],24),
 tech:c([[6,'s',{rot:-3.6,fo:1,ry:-60,Lx:-40,Rx:40,Ly:-200,Ry:-180}],[13,'s',{rot:-6.2832,ry:90,Ly:0,Ry:0,fo:0,Lx:-120,Rx:130}],[13.1,'l',{rot:0}],back(20)],20),
 grab:c([[4,'x',{Lx:S.Lx-90,Rx:S.Rx-30,tA:-.14,hx:110,hy:330,sw:4.4,ry:88,rA:.75,vis:1}],[12,'l',{}],back(28)],28),
 hurl:c([[6,'o',{tA:.12,ry:120,rA:.9,hx:200,hy:480,sw:2.2}],[14,'s',{flip:0}],[17,'l',{flip:-1,tA:-.24}],[30,'l',{ry:110}],[36,'l',{flip:0}],[40,'l',{flip:1,tA:0}],back(50)],50),
 held:c([[3,'x',{tA:.16,hA:.2,hx:340,hy:560,sw:2.5,rA:-.4,vis:1}]],1),
 intro:c([[34,'l',{}],[40,'l',{hx:245,hy:570,vis:1,sw:.7}],[52,'x',{hx:-10,hy:330,sw:3.9,tA:.02}],[70,'s',S]],78,{...REST,arm:1}),
 noto:c([[14,'s',{hx:150,hy:520,sw:2.2,tA:.02,ry:40,vis:1}],[30,'s',{hx:225,hy:520,sw:.80,sy:315,sx:470}],[40,'s',{hx:196,hy:530,sw:.66}],[66,'i',{hx:292,hy:606,sw:.655,vis:1}],[66.5,'l',{vis:0}],[80,'s',{tA:-.06,hA:-.1}]],1e6),
 win:c([[30,'s',{hx:20,hy:300,sw:4.7,tA:.05,ry:20}],[60,'s',{hx:60,hy:560,sw:2.3,tA:0,hA:-.05}]],1e6),
 lose:c([[15,'o',{tA:.1,ry:120,hx:330,hy:640,sw:2.4,vis:1}],[44,'i',{ry:395,tA:-.36,hA:-.22,Lx:-130,Rx:250,hx:210,hy:840,sw:2.35}],[70,'o',{tA:-.42,hA:-.3}]],1e6)}};
// ── the fighters ──
const katana={...S,rx:0},iai={...REST,arm:1,vis:0,ry:70,Lx:-90,Rx:90,tA:-.13,hA:.08,sA:-.1,rA:-.12},shoulder={...S,hx:262,hy:300,sx:470,sy:300,sw:5.35,ry:74,Lx:-115,Rx:115,tA:.02},lance={...S,hx:205,hy:500,sx:440,sw:3.5,ry:62,Lx:-95,Rx:95,tA:-.05};
const strong=s=>s||0; // 0 light, 1 medium, 2 heavy
const CH={
 ronin:{name:'THE RŌNIN',kanji:'浪',style:'Balanced',line:'A wave from afar, a rising cut against jumps, a sword counter.',size:1,hp:1120,walk:700,back:560,jump:2380,weapon:'katana',hat:1,saya:1,S:katana,G:{s:165,up:62,bob:22,f:'flipF',b:'flipB'},dive:'Rakuyō',glow:'255,170,214',core:'255,236,246',stars:[3,3,3],
  specials:S=>({
   sp1:s=>blow(S,S,{name:'Kazekiri',rank:4,st:12-s,ac:3,rc:25,r:-90,dmg:0,noHit:1,a:UP,b:{...DOWN,rx:-90},ev:[[13-s,p=>shoot(p,{kind:'wave',v:1500+500*s,dmg:66+8*s,hs:22,bs:16,y:620})]]}),
   sp2:s=>blow(S,S,{name:'Shōryūzan',rank:4,up:1,st:5,ac:13,rc:30+3*s,r:-140,dmg:108+16*s,hs:30,bs:18,launch:-2300,big:1,inv:[0,9+2*s],jump:[5,-1900-180*s,330],a:{...LOWB,ry:230},b:{hx:70,hy:90,sy:285,sw:4.85,ry:-10,tA:.14,rA:.6,...AIRF,rx:-140,Lx:-210,Rx:-60}}),
   sp3:s=>blow(S,S,{name:'Hayate',rank:4,through:1,ghost:1,st:15-s,ac:5,rc:22,r:-1150-150*s,dmg:92+12*s,hs:26,bs:16,kd:1,big:1,a:{rx:0,hx:300,hy:590,sx:520,sw:.9,ry:120,tA:-.2,Lx:-120,Rx:120},b:{hx:-20,hy:400,sx:410,sw:3.6,tA:-.2,ry:100,rA:.6}}),
   sp4:s=>counterStance(S,'Kaeshi',{hx:100,hy:470,sw:3.7,tA:.02,ry:96},124)})},
 shiro:{name:'SHIRO',kanji:'白',style:'Quick draw',line:'Blade in its scabbard, a flash from far away, gone and behind you.',size:.985,hp:950,walk:780,back:640,jump:2450,weapon:'katana',hat:0,saya:1,S:iai,G:{s:205,up:34,bob:10,f:'spinF',b:'flipB'},dive:'Ryūsei',glow:'170,205,255',core:'240,248,255',stars:[2,5,3],t:-1,d:.94,
  specials:S=>({
   sp1:s=>blow(S,S,{name:'Issen',rank:4,flash:1,reach:1500+260*s,st:15+4*s,ac:3,rc:25,r:-160,dmg:84+18*s,hs:26,bs:16,big:1,kd:s===2,w:.4,a:{hx:300,hy:590,sw:.72,ry:128,tA:-.24,hA:.1,Lx:-150,Rx:130},b:{hx:-10,hy:380,sx:420,sw:3.5,tA:-.03,ry:94,rA:.5}}),
   sp2:s=>blow(S,S,{name:'Tsukikage',rank:4,up:1,moon:1,st:6,ac:10,rc:28,r:-120,dmg:52+8*s,multi:2,gap:5,hs:28,bs:16,launch:-2050,big:1,inv:[0,8+2*s],a:{...LOWB,ry:210},b:{hx:90,hy:80,sy:285,sw:5.2,ry:20,tA:.16,rA:.5}}),
   sp3:s=>vanish(S,s),
   sp4:s=>counterStance(S,'Mikiri',{hx:292,hy:606,sw:.655,vis:0,tA:-.2,ry:130},138)})},
 akai:{name:'AKAI ONI',kanji:'鬼',style:'Brute force',line:'A great blade, takes a blow while striking, splits the ground.',size:1.1,hp:1130,walk:560,back:440,jump:2200,weapon:'nodachi',hat:1.16,saya:0,S:shoulder,G:{s:165,up:88,bob:40,roll:.035,heavy:1,f:'leap',b:'leap'},dive:'Tenchū',glow:'255,70,50',core:'255,226,190',stars:[5,1,4],t:2.2,d:1.24,
  specials:S=>({
   sp1:s=>blow(S,S,{name:'Jiwari',rank:4,st:20,ac:3,rc:27,r:-120,dmg:0,noHit:1,a:UPB,b:{hx:20,hy:700,sy:345,sw:2.0,tA:-.28,ry:135,rx:-120},ev:[[21,p=>{quake(p,430,14);shoot(p,{kind:'quake',v:1500+420*s,dmg:86+10*s,hs:26,bs:18,low:1,kd:1,y:120})}]]}),
   sp2:s=>blow(S,S,{name:'Arashi',rank:4,armor:[4,30],st:11,ac:26,rc:24,r:-520-140*s,dmg:46+7*s,multi:3,gap:8,hs:24,bs:14,push:420,big:1,a:SIDE,b:{hx:0,hy:430,sx:420,sw:3.2,tA:-.08,ry:104},k:spin(11,26,-520-140*s)}),
   sp3:s=>blow(S,S,{name:'Iwakudaki',rank:4,over:1,st:27,ac:5,rc:25,r:-300-190*s,dmg:122+10*s,hs:30,bs:20,kd:1,big:1,leap:[8,27,-620],a:{...UPB,...AIRF,ry:0},b:{hx:20,hy:700,sy:345,sw:1.95,tA:-.28,ry:140},ev:[[29,p=>quake(p,520,22)]]}),
   sp4:s=>({...blow(S,S,{name:'Oni-nage',rank:4,st:9-s,ac:3,rc:32,r:-190,dmg:0,noHit:1,a:{hx:330,hy:470,sw:5.4,tA:.05,ry:90},b:{hx:210,hy:360,sw:5.3,tA:-.24,ry:110,rA:.85}}),grab:{range:880,dmg:176+12*s}})})},
 tsuki:{name:'TSUKI',kanji:'月',style:'Long reach',line:'A naginata, a wheel that sweeps waves away, a trap of petals.',size:.97,hp:885,walk:730,back:640,jump:2500,weapon:'naginata',hat:0,mane:1,saya:0,noHilt:1,S:lance,G:{s:150,up:84,bob:30,f:'flipF',b:'spinF'},dive:'Tsukiochi',glow:'140,255,226',core:'238,255,250',stars:[2,3,5],t:.7,d:.92,
  P:{L:{a:{hx:300,hy:470,sw:3.2,tA:.03},b:{rx:-70,hx:50,hy:440,sw:3.17,tA:-.09,ry:80}},M:{a:{hx:230,hy:200,sy:290,sw:4.7,tA:.09,ry:44},b:{rx:-150,Lx:-300,Rx:-50,hx:70,hy:560,sw:2.65,tA:-.14,ry:96}},H:{a:{hx:300,hy:330,sx:500,sw:6.0,tA:.12,ry:70},b:{rx:-240,Lx:-400,Rx:-130,hx:30,hy:430,sx:420,sw:3.0,tA:-.12,ry:98,rA:.5}},cH:{a:{hx:230,hy:640,sw:2.1,ry:255},b:{rx:-90,hx:90,hy:180,sy:290,sw:4.65,ry:10,tA:.1}},cL:{a:{hx:300,hy:500,sw:3.0},b:{rx:-50,hx:40,hy:520,sw:2.98,tA:-.2}},cM:{a:{hx:330,hy:470,sw:4.0},b:{rx:-110,hx:60,hy:540,sw:2.86,tA:-.2,rA:.3}}},
  specials:S=>({
   sp1:s=>blow(S,S,{name:'Hyakuretsu',rank:4,st:9,ac:26,rc:22,r:-150-60*s,dmg:21+2*s,multi:5,gap:5,hs:20,bs:13,push:210,last:{dmg:44,push:1100,hs:28,kd:1},a:{hx:310,hy:470,sw:3.2,tA:.05,ry:80},b:{hx:20,hy:420,sw:3.16,tA:-.12,ry:96},k:jabs(9,-150-60*s)}),
   sp2:s=>blow(S,S,{name:'Tsubame',rank:4,up:1,st:6,ac:16,rc:26,r:-160,dmg:56+7*s,multi:2,gap:7,hs:28,bs:16,launch:-2150,big:1,inv:[0,8+2*s],jump:[6,-2050-140*s,420],a:{hx:180,hy:620,sw:2.0,ry:200},b:{hx:140,hy:300,sw:9.6,...AIRF,ry:-20,rx:-160,Lx:-230,Rx:-80},k:[[14,'l',{sw:6.4,rot:-3.1,fo:1}],[22,'l',{sw:10.5,rot:-6.2832}],[22.1,'l',{rot:0}],[26,'s',{sw:9.8,fo:0}],[40,'s',{sw:9.78}]]}),
   sp3:s=>blow(S,S,{name:'Kazaguruma',rank:4,wheel:1,st:9,ac:27,rc:20,r:-360-150*s,dmg:32+4*s,multi:3,gap:8,hs:22,bs:13,push:380,a:{hx:230,hy:420,sw:3.8,tA:.02,ry:74},b:{hx:150,hy:420,sw:3.5,tA:-.05,ry:80},k:[[36,'l',{...feet(S,-360-150*s),hx:120,hy:420,sw:3.5+TAU*3,tA:-.07,ry:84}],[37,'l',{sw:3.5}]]}),
   sp4:s=>blow(S,S,{name:'Hanafubuki',rank:4,st:15,ac:2,rc:17,r:-20,dmg:0,noHit:1,a:{hx:240,hy:220,sw:4.9,tA:.08,ry:40},b:{rx:-20,hx:170,hy:560,sw:4.75,tA:-.05,ry:90},ev:[[16,p=>trap(p,620+430*s)]]})})}};
const spin=(st,ac,r)=>{const k=[],n=3;for(let i=0;i<n;i++){const t=st+ac*i/n,w=ac/n;k.push([t+w*.18,'l',{hx:-20,hy:400,sx:410,sw:3.6,tA:-.1,ry:102,rA:.4,rx:r*(i+.3)/n}],[t+w*.36,'l',{flip:0}],[t+w*.5,'l',{flip:-1}],[t+w*.7,'l',{flip:0}],[t+w*.86,'l',{flip:1,hx:250,hy:480,sw:2.2,rx:r*(i+.95)/n}])}
 const e=feet({Lx:-110,Rx:110},r);k.push([st+ac,'l',{...e,hx:0,hy:420,sw:3.4}]);for(const q of k)if(q[2].rx!==undefined&&q[2].Lx===undefined)Object.assign(q[2],feet({Lx:-110,Rx:110},q[2].rx));return k};
const jabs=(st,r)=>{const k=[];for(let i=0;i<5;i++)k.push([st+i*5+2,'x',{hx:10,hy:360+i%3*70,sw:3.16-.07*(i%3-1),tA:-.13,...feet({Lx:-95,Rx:95},r*(i+1)/5)}],[st+i*5+4.6,'l',{hx:i<4?240:0,tA:-.02}]);return k};
// waits for a blow to turn it back
const counterStance=(S,name,pose,dmg)=>{const len=44;return{name,rank:4,st:3,ac:0,rc:41,len,noHit:1,counter:[2,25],cdmg:dmg,anim:compile(S,[[3,'x',{vis:1,...pose}],[27,'l',{}],[len,'s',S]],len)}};
// gone, and back behind him, before him or above him
const vanish=(S,s)=>{const len=30;return{name:'Kagerō',rank:4,st:4,ac:0,rc:26,len,noHit:1,inv:[3,17],gone:[5,14],ev:[[5,p=>puffs(p)],[13,p=>{const o=other(p),d=s===0?1:s===1?-1:.35;p.x=cl(o.x+p.f*760*d,-ARENA,ARENA);p.f=o.x>p.x?1:-1;if(s===2){p.y=-760;p.vy=-500;p.vx=0;setSt(p,'air','up')}else p.on=false;puffs(p)}]],anim:compile(S,[[5,'o',{ry:120,tA:-.2}],[14,'l',{}],[len,'s',S]],len)}};
const buildFighter=id=>{const c=CH[id];if(c.mv)return c;const C=crouch(c.S);c.C=C;c.mv=normals(c.S,C,{t:c.t||0,d:c.d||1,P:c.P||{}});c.po=postures(c.S,C);const sp=c.specials(c.S);for(const k in sp)for(let s=0;s<3;s++)c.mv[k+s]=sp[k](s);
 // the super's first blow, which starts the scene if it lands
 c.mv.super=blow(c.S,c.S,{name:'',rank:5,super:1,ghost:1,st:7,ac:9,rc:36,r:-1300,dmg:60,hs:40,bs:24,big:1,inv:[0,12],a:SIDE,b:FLAT});
 // S in the air: the dive
 c.mv.jS=blow(c.S,c.S,{name:c.dive,rank:4,air:1,dive:1,ghost:1,st:9,ac:34,rc:8,dmg:Math.round(80*(c.d||1)),hs:26,bs:15,big:1,kd:1,ev:[[1,p=>{p.vy=Math.min(p.vy*.1,-250);p.vx*=.2}],[9,p=>{p.vy=2700;p.vx=p.f*1750}]],a:{...TUCK,fo:0,...UPB,ry:-20,Ly:-240,Ry:-200},b:{hx:0,hy:600,sy:340,sw:2.3,tA:-.34,ry:0,rx:0,Lx:-40,Ly:-250,Lr:.5,Rx:190,Ry:-60,Rr:1,rA:.9}});
 for(const k in c.mv){const m=c.mv[k];m.key=k;if(!m.noHit)measure(c,m)}return c};
// how far a blow goes, measured on the drawn pose
const measure=(c,m)=>{let far=0;const q={},W=WEAPONS[c.weapon];for(let s=m.st;s<=m.st+m.ac;s++){evalAnim(m.anim,s,q);const b=fkSam(q,0);const e=m.kick?[ap(b.R.F,600,1450),ap(b.L.F,380,1450)]:[ap(b.blade,...W.tip)];for(const v of e)far=Math.max(far,555+q.rx-v[0])}m.reach=Math.max(m.reach||0,far*c.size+(m.kick?60:20))};

// ── The rules: states, inputs, hits, parries, scenes ──
const F0=1480,ARENA=2100,GRAV=6400,FR=1/60;
// a jump: how high, for a fighter whose `jump` is 2400; fast up, a breath at the top, faster down
const JUMP_H=1230,G_UP=11800,G_TOP=7200,G_DOWN=13200;
const airG=p=>p.hop?GRAV*1.28:p.vy<-800?G_UP:p.vy<700?G_TOP:G_DOWN;
const HURT_W=150,KI_MAX=300,RANKS={L:1,M:2,H:3,K:2};
let me,him,shots=[],traps=[],fx=[],hs=0,shk=0,slowF=0,slowK=1,clk=0,phase='off',pt=0,round=1,timer=90,scene_=null,cine=null,ink=0,inkT=0,dim=0,dimT=0,redMoon=0,mode='vs',level=1,wash_=0,washRGB='255,255,255';
const cam={x:0,y:0,v:.36,fx:0,fy:760,z:0,punch:0};
const other=p=>p===me?him:me,looks={};
const makeFighter=(id,x,f)=>{const c=buildFighter(id);return{id,c,x,y:0,vx:0,vy:0,f,hp:c.hp,max:c.hp,ki:0,gd:100,wins:0,st:'idle',po:'stand',anim:c.po.stand,s:0,bt:9,bl:1,walk:0,inv:0,stunT:0,combo:0,comboDmg:0,jug:0,cd:0,air:{},buf:null,c0:{},body:makeBody(looks[id]),q:{...REST},qf:{...REST},lastRx:0,trail:[],ghosts:[],gT:0,push:0,on:true,parT:99,hitT:0,x0:x,seen:0}};
// a new pose, reached from the one he is in over `bl` frames
const play_=(p,anim,bl=4)=>{for(const k of PK)p.qf[k]=p.q[k];p.bl=bl;p.bt=0;p.anim=anim;p.s=0;p.lastRx=0;p.trail.push(null)};
const setSt=(p,st,po,bl)=>{p.on=true;p.st=st;p.mv=null;p.stT=0;if(po&&p.po!==po||st==='block'||st==='hit'){p.po=po;play_(p,p.c.po[po],bl)}};
const down_=p=>p.st==='down'||p.st==='rise'||p.st==='lose';
const free=p=>p.st==='idle'||p.st==='run'||p.st==='skid'||p.st==='crouch'||p.st==='guard';
const say4=(p,s,cls)=>UI.word(p,s,cls);
const washIt=(rgb,a)=>{washRGB=rgb;wash_=Math.max(wash_,a)};
const spk=(x,y,n,v,c,up=0,g=1300)=>{if(fx.length>260)return;for(let i=0;i<n;i++){const a=Math.random()*TAU,s=v*rnd(.2,1);fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-up,g:c==='dust'?250:g,a:0,l:rnd(.25,.62),c,w:rnd(3,8)})}};
const line_=(x,y,an,k,rgb='255,150,196',l=.4)=>fx.push({x,y,an,k,a:0,l,c:'line',rgb});
const ring=(x,y,r,rgb='255,240,210',l=.42,flat=1)=>fx.push({x,y,r,a:0,l,c:'ring',rgb,flat});
const puffs=p=>{spk(p.x,p.y+900,26,900,'petal',200,300);spk(p.x,p.y+900,14,500,'dust',100)};
const quake=(p,at,k)=>{const x=p.x+p.f*at;shk=Math.max(shk,k);SND.drum(1);spk(x,F0,34,1100,'dust',420);spk(x,F0,16,1300,'hot',500);ring(x,F0-10,760,'255,120,80',.5,.22)};
const shoot=(p,o)=>{shots=shots.filter(q=>q.own!==p);shots.push({own:p,x:p.x+p.f*420,f:p.f,t:0,life:1.6,...o});SND.swish(1)};
const trap=(p,d)=>{traps=traps.filter(q=>q.own!==p);traps.push({own:p,x:cl(p.x+p.f*d,-ARENA,ARENA),t:0});SND.bell()};
const gain=(p,k)=>{p.ki=Math.min(KI_MAX,p.ki+k)};
// ── blows ──
const heights=o=>{const y=-o.y;if(down_(o)||o.st==='held')return null;return[y,y+(o.st==='crouch'||o.po==='cguard'||o.po==='cblock'||o.mv&&o.mv.key[0]==='c'?1000:1420)]};
const band=(p,m)=>{const y=-p.y;return m.air?[y-420,y+1150]:m.low?[0,170]:m.up?[250,2300]:m.over?[0,1500]:m.kick?[y+300,y+1150]:[y+260,y+1330]};
// a blow that goes through him hits all it crossed since it started (fromX), even in one image
const touches=(p,o,m)=>{let d=(o.x-p.x)*p.f;if(m.through&&d<0&&(o.x-p.fromX)*p.f>0)d=0;const h=heights(o),b=band(p,m);return h&&d>-140&&d<(m.reach||900)+HURT_W&&h[0]<b[1]&&h[1]>b[0]};
const facing=(o,x)=>(x-o.x)*o.f>=-60;
const canGuard=(o,m)=>o.back&&o.y===0&&(free(o)||o.st==='block')&&(m.low?o.low:m.air||m.over?!o.low:true);
const endCombo=p=>{const o=other(p);if(p.combo>1)UI.comboEnd(p);p.combo=0;p.comboDmg=0;o.jug=0};
const hurt=(p,o,dmg,raw)=>{const k=raw?1:Math.max(.28,1-.1*Math.max(0,p.combo-2));const d=Math.max(1,Math.round(dmg*k*(raw?.8:.72)));if(mode!=='train'||o===me)o.hp-=d;p.comboDmg+=d;if(mode==='train'&&o===me)o.hp=Math.max(o.hp,1);return d};
const clash=(x,y,k=1)=>{spk(x,y,40*k|0,2100,'hot',200);ring(x,y,300+230*k,'255,232,180');line_(x,y,1.2+rnd(-.4,.4),.9*k,'255,214,140')};
// a blow lands. shot: the wave, quake or trap that carries it
const land=(p,o,m,shot)=>{const sx=shot?shot.x:p.x,cx=o.x+o.f*60,cy=F0+o.y-(m.low?260:m.up?1050:m.kick?760:820),front=facing(o,!shot&&m.through?p.fromX:sx),dir=shot?shot.f||p.f:p.f;
 // nothing lands on one who already lost, nor in the middle of a scene
 if(phase!=='fight'||scene_)return false;
 if(o.inv>0){if(o.st==='bdash'&&!o.dodged){o.dodged=true;slowF=.22;slowK=.35;say4(o,'Dodge');gain(o,14)}return false}
 // his counter stance turns the blow back
 const cw=o.mv&&o.mv.counter;if(cw&&!shot&&front&&o.s>=cw[0]&&o.s<=cw[1]){riposte(o,p,o.mv);return true}
 // the parry
 if(o.st==='parry'&&front&&o.stT<=(o.held?22:11)){beat(o,p,m,cx,cy,shot);return true}
 // through the armour of a heavy move
 const ar=o.mv&&o.mv.armor;if(ar&&o.s>=ar[0]&&o.s<=ar[1]&&!m.super&&!o.arm){o.arm=true;hurt(p,o,m.dmg*.5);hs=6;shk=8;spk(cx,cy,24,1500,'hot',100);SND.steel(.7);o.flash=1;say4(o,'Armoured');return true}
 if(canGuard(o,m)){const big=m.big||m.super;o.gd-=big?24:m.rank>1?14:8;hs=big?7:4;shk=big?10:5;const y=m.low?F0-300:F0-880;spk(o.x+o.f*170,y,big?30:16,1500,'hot',120);SND.steel(big?1:.65);if(m.rank>3)hurt(p,o,m.dmg*.12,1);gain(p,6);gain(o,4);
  o.push=dir*(big?1150:720);if(o.gd<=0){o.gd=55;setSt(o,'hit','stun',3);o.stunT=66;hs=14;shk=20;ring(cx,cy,700,'255,190,90');say4(o,'Guard broken','bad');SND.drum();return true}
  o.stunT=(m.bs||13);setSt(o,'block',o.low?'cblock':'block',2);return true}
 // it hurts
 const counter=o.mv&&!o.mv.counter&&o.s<o.mv.st+(o.mv.ac||0)&&o.y===0&&p.combo===0;p.combo++;p.cdT=0;const d=hurt(p,o,m.dmg*(counter?1.2:1));gain(p,m.rank>3?9:7+m.rank*3);gain(o,5+m.rank*2);UI.combo(p);
 const big=m.big||m.super||m.rank>3;hs=big?11:m.rank>1?8:6;shk=Math.max(shk,big?20:9);cam.punch=big?1:.45;o.flash=1;if(counter){hs+=6;say4(p,'Counter!','good')}
 if(m.kick){SND.drum(.5);SND.flesh();ring(cx,cy,340,'255,236,214',.3);spk(cx,cy,14,1000,'dust',160)}else{SND.flesh();SND.steel(.25);line_(cx,cy,m.up?1.25*dir:m.low?.1:-.65*dir+rnd(-.15,.15),big?1.6:1,p.c.glow);spk(cx,cy,big?34:18,1500,'petal',320,500)}if(big)SND.drum(.7);
 if(o===me)washIt('190,0,30',.16);
 const st=Math.max(9,(m.hs||18)+(counter?8:0)-Math.max(0,p.combo-5));o.push=o.y<0?dir*420:dir*(m.push||(big?820:520));o.f=sx>o.x?1:-1;
 const lift=m.launch||((o.y<0||m.kd)&&-(m.kd&&o.y===0?1050:1150));
 if(o.hp<=0){ko(p,o,m);return true}
 if(lift){o.jug++;o.vy=m.spike&&o.y<0?2300:lift*(o.jug>5?.55:m.launch&&!m.air?1.2:1);o.y=Math.min(o.y,-2);o.vx=dir*(m.kd?620:m.spike?500:300);o.push=0;setSt(o,'juggle','fly',3);if(o.jug>7)o.inv=1.2}
 else{setSt(o,'hit',o.low&&o.st==='crouch'?'hitC':m.low||m.kick?'hitL':'hitH',2);o.stunT=st}
 return true};
// ── the parry: his blade beaten aside, everything stops ──
const beat=(o,p,m,cx,cy,shot)=>{const perfect=o.stT<=5&&!o.held,k=m.low?2:m.up||m.air||m.over?1:(o.beat=((o.beat||0)+1)%3),y=m.low?F0-420:m.over||m.air?F0-1220:F0-860,x=o.x+o.f*330;
 setSt(o,'beat','beat'+k,1);o.inv=.1;gain(o,perfect?46:20);o.gd=Math.min(100,o.gd+(perfect?30:10));clash(x,y,perfect?2:1);spk(x,y,perfect?26:10,1300,'petal',240,420);SND.steel(perfect?1.3:.9);
 if(perfect){hs=17;shk=15;dim=.72;cam.punch=1.5;cam.fx=x;ring(x,y,1100,o.c.glow,.6);ring(x,y,640,'255,255,255',.4);line_(x,y,.5,1.8,o.c.glow,.5);line_(x,y,-.9,1.6,'255,255,255',.5);kanji('弾','#ffe9a8',420);say4(o,'Perfect parry','good');SND.bell();o.free=10;if(!shot){setSt(p,'hit','recoil',2);p.stunT=44;p.push=-p.f*560;p.vx=0;if(p.y<0){p.vy=-900;setSt(p,'juggle','fly',3)}}}
 else{hs=9;shk=9;dim=Math.max(dim,.3);say4(o,'Parry');o.free=13;if(!shot&&p.y===0){p.push=-p.f*620}}};
const riposte=(o,p,m)=>{o.f=p.x>o.x?1:-1;hs=20;shk=12;dim=.85;cam.punch=1.4;SND.steel(1.2);SND.bell();clash(o.x+o.f*300,F0-820,1.6);kanji('返',o.c.id==='shiro'?'#cfe0ff':'#ffd2e4',420);say4(o,m.name,'good');const h={...o.c.mv.H,key:'H',dmg:m.cdmg,rank:4,kd:1,reach:1700,big:1,through:1,st:5,hs:30,ghost:1};h.anim=compile(o.c.S,[[4,'l',{vis:1,...SIDE}],[7,'x',{...FLAT,...feet(o.c.S,-700),vis:1}],[24,'l',{}],[40,'s',{...o.c.S,...feet(o.c.S,-700)}]],41);h.len=41;h.ac=5;h.rc=31;o.inv=.35;startMove(o,h);p.vx=0;setSt(p,'hit','recoil',2);p.stunT=30};
const ko=(p,o,m)=>{o.hp=0;p.ki=Math.min(KI_MAX,p.ki+20);const last=p.wins>=1||mode==='sudden';
 // the last round is won standing: he staggers, waiting for the final blow
 if(last&&phase==='fight'&&!scene_&&mode!=='train'){phase='finish';pt=0;o.y=0;setSt(o,'dizzy','stun',4);hs=16;slowF=.6;slowK=.35;shk=24;dim=.5;washIt('255,255,255',.7);p.push=0;p.buf=o.buf=null;UI.finish(p);SND.drum(1.3);SND.bell();return}
 endRound(p,o,m)};
let wonBy=null;
const endRound=(p,o,m)=>{if(phase==='ko')return;phase='ko';pt=0;wonBy=p;p.wins++;UI.marks();hs=20;slowF=1.3;slowK=.28;shk=34;washIt('255,255,255',.85);kanji('斬','#d3122b',900);SND.drum(1.3);SND.steel();UI.koName(p);if(!scene_){o.vy=-1500;o.y=Math.min(o.y,-2);o.vx=p.f*780;setSt(o,'juggle','fly',3)}};
// ── moves ──
const startMove=(p,m)=>{p.fromX=p.x;p.st='move';p.po='';p.mv=m;p.stT=0;p.hits=0;p.touched=false;p.arm=false;p.evI=0;play_(p,m.anim,m.rank>1?4:2);if(p.y===0)p.vx=0;if(m.inv)p.inv=0;if(m.name&&m.rank===4){UI.move(p,m.name);SND.swish(.5)}if(m.ghost||m.rank>=4)p.gT=.3};
const pickMove=(p,c)=>{const d=p.c0,b=c.id,V=p.c.mv;if(b==='sp1'||b==='sp2'||b==='sp3'||b==='sp4')return p.y<0?V.jS:V[b+(c.s||0)];if(p.y<0)return b==='S'?V.jS:V['j'+b]||(b==='jL'?V.jL:null);if(b==='H'&&d.dir===p.f&&!d.down)return V.fH;return V[(d.down?'c':'')+b]||V[b]};
const cancels=(p,m)=>{const a=p.mv;if(!a||a.noHit||a.rank>=4)return false;
 // a technique also comes out of a blow that met nothing, once it is over
 if(!p.touched)return m.rank===4&&p.s>a.st+a.ac;if(p.s>a.st+a.ac+(m.rank>3?12:9))return false;return m.rank>a.rank||m.rank===a.rank&&(a.rank===1?p.chain<3&&m.key!==a.key||a.key==='L'&&p.chain<3:!!a.kick!==!!m.kick&&p.chain<2)};
const doCmd=(p,c)=>{const o=other(p),air=p.y<0;
 if(c.id==='super'){if(p.ki<200&&phase==='fight'&&p===me&&!(p.sayT>clk)){p.sayT=clk+.8;say4(p,'The super needs 2 bars','bad')}if(air||p.ki<200||phase!=='fight')return false;const ok=free(p)||p.st==='move'&&p.touched&&p.mv.rank<5||p.free>0;if(!ok)return false;p.ki-=200;p.f=o.x>p.x?1:-1;cineStart(p);startMove(p,p.c.mv.super);return true}
 if(c.id==='dash'||c.id==='bdash'){if(air)return false;
  if(p.st==='move'&&p.touched&&p.mv.rank<4&&p.ki>=100&&c.id==='dash'){p.ki-=100;p.f=o.x>p.x?1:-1;setSt(p,'dash','dash',2);p.gT=.3;hs=8;dim=.4;ring(p.x,F0-800,620,p.c.glow,.4);say4(p,'Break','good');SND.bell();return true}
  if(!free(p)||p.cd>0)return false;setSt(p,c.id,c.id,2);if(c.id==='bdash'){p.inv=.18;p.dodged=false}p.gT=.24;p.cd=.1;SND.swish(.6);spk(p.x,F0,12,500,'dust',90);return true}
 if(c.id==='parry'){if(air)return false;if(p.st==='block'){if(p.ki<100)return false;p.ki-=100;say4(p,'Guard counter','good');setSt(p,'idle','stand');p.f=o.x>p.x?1:-1;startMove(p,{...p.c.mv.H,st:5,anim:compile(p.c.S,[[3,'l',{vis:1,...SIDE}],[6,'x',{...FLAT,...feet(p.c.S,-160),vis:1}],[18,'l',{}],[34,'s',{...p.c.S,...feet(p.c.S,-160)}]],35),len:35,ac:5,rc:25,inv:[0,9],kd:1,dmg:45});return true}
  if(!free(p)&&!(p.free>0)&&!(p.st==='beat'))return false;p.f=o.x>p.x?1:-1;setSt(p,'parry','parry',1);p.held=false;return true}
 if(c.id==='jump'){if(!free(p)&&!(p.st==='move'&&p.touched&&p.mv.launch&&p.mv.key==='cH'))return false;p.jd=c.dir||0;p.air={};p.hop=p.st==='move';p.jr=p.st==='run';if(p.hop||!p.jr)p.vx=0;setSt(p,'pre','pre',2);return true}
 if(c.id==='throw'){if(air||!free(p)&&!(p.free>0))return false;p.f=o.x>p.x?1:-1;p.vx=0;setSt(p,'grab','grab',2);return true}
 const m=pickMove(p,c);if(!m)return false;
 if(air){if(m.rank>3&&!m.dive)return false;const ok=p.st==='air'||p.st==='move'&&p.mv.air&&!p.mv.dive&&p.touched&&m.rank>=p.mv.rank;if(!ok||p.air[m.key])return false;p.air[m.key]=1;startMove(p,m);return true}
 if(free(p)||p.free>0&&p.st==='beat'){p.chain=1;p.f=o.x>p.x?1:-1;startMove(p,m);return true}
 if(p.st==='move'&&cancels(p,m)){p.chain=m.rank===p.mv.rank?p.chain+1:1;startMove(p,m);return true}
 return false};
// ── throws ──
const tryGrab=(p,range,dmg,name)=>{const o=other(p),d=(o.x-p.x)*p.f;if(phase!=='fight'||d<0||d>range||o.y<0||o.inv>0||down_(o)||o.st==='hit'&&!name||o.st==='pre')return false;
 if(!name&&(o.st==='grab'||o.techT>0)){hs=10;clash((p.x+o.x)/2,F0-820,1);say4(o,'Escaped');for(const q of[p,o]){setSt(q,'idle','stand',6);q.push=-q.f*1100}return true}
 startScene(p,'throw',{dmg,name});return true};
// ── scenes: throws, supers, finishers. A list of [frame, what happens] ──
const act=(p,k,bl=2)=>{p.po='';play_(p,p.c.po[k]||p.c.mv[k].anim,bl)};
const SCENES={
 throw:{len:58,steps:o=>[[0,(p,v)=>{act(p,'hurl',2);act(v,'held',2);v.f=-p.f}],[1,(p,v)=>{p.x=v.x-p.f*430}],[14,(p,v)=>{act(v,'fly',3);SND.swish()}],[27,(p,v,k)=>{v.y=0;act(v,'fall',2);v.s=6;quake(p,-560,18);k(o.dmg)}],[40,()=>{}]],
  each:(p,v,t)=>{if(t>6&&t<=27){const a=(t-6)/21;v.x=p.x+p.f*(430*Math.cos(a*Math.PI)-130*a);v.y=-Math.sin(a*Math.PI)*620-60*(1-a)}}},
 ronin:{len:158,steps:()=>{const k=[[0,(p,v)=>{act(v,'held',2);dimT=.86}]];for(let i=0;i<9;i++)k.push([8+i*7,(p,v,d)=>{const s=i%2?1:-1;p.x=v.x+s*640;p.f=-s;act(p,['H','M','H'][i%3],1);p.s=p.c.mv.H.st-1;p.gT=.2;const an=rnd(-1.2,1.2);line_(v.x,F0-820,an,3.1,p.c.glow,1.5);line_(v.x,F0-820,an,2.2,'255,255,255',.3);v.flash=1;act(v,i%2?'hitH':'hitL',1);v.f=s;shk=9;SND.swish();SND.steel(.4);spk(v.x,F0-820,12,1300,'petal',250,350);d(24)}]);
   return[...k,[76,(p,v)=>{p.x=cl(v.x+p.f*900,-ARENA,ARENA);act(p,'noto',5);v.f=p.f;act(v,'crumple',4)}],[141,(p,v,d)=>{SND.steel(1.3);SND.drum(1.3);washIt('255,255,255',1);shk=30;dimT=0;spk(v.x,F0-800,90,2400,'petal',500,300);ring(v.x,F0-800,1500,p.c.glow,.8);for(let i=0;i<5;i++)line_(v.x,F0-820,i*.63,2.4,'255,190,220',.7);d(120);act(v,'fly',3);v.vy=-900;v.y=-2;v.vx=p.f*-300}]]}},
 shiro:{len:150,steps:()=>[[0,(p,v)=>{act(v,'held',2);dimT=.97;act(p,'sp10',1);p.x=v.x-p.f*900;p.s=9}],[13,(p,v)=>{p.x=cl(v.x+p.f*1000,-ARENA,ARENA);p.gT=.25;SND.swish(1.4);line_(v.x,F0-820,0,5.5,'200,222,255',.5);line_(v.x,F0-820,0,4,'255,255,255',.3)}],[26,(p,v)=>{act(p,'noto',8);v.f=p.f}],[92,(p,v,d)=>{SND.steel(1.4);SND.bell();redMoon=0;washIt('235,242,255',1);shk=34;dimT=0;for(let i=0;i<7;i++)line_(v.x+rnd(-120,120),F0-820+rnd(-200,200),rnd(-1.3,1.3),2.9,'170,205,255',1);spk(v.x,F0-820,60,2200,'petal',400,300);SND.drum(1.2);d(330);act(v,'fly',3);v.vy=-1300;v.y=-2;v.vx=p.f*-250}]]},
 akai:{len:132,steps:()=>[[0,(p,v,d)=>{act(p,'cH',2);p.s=8;dimT=.7;p.x=v.x-p.f*620}],[4,(p,v,d)=>{act(v,'fly',2);quake(p,400,16);line_(v.x,F0-900,1.35*p.f,2.4,p.c.glow,.6);d(80)}],[30,(p,v)=>{act(p,'up',4);SND.swish()}],[50,(p,v)=>{act(p,'jH',2);p.s=5}],[60,(p,v,d)=>{line_(v.x,F0+v.y-700,1.4*p.f,3,'255,255,255',.4);SND.steel(1.2)}],[67,(p,v,d)=>{p.y=0;v.y=0;act(v,'fall',2);v.s=7;p.s=p.c.mv.jH.st+5;quake(p,520,46);washIt('255,90,60',.7);for(let i=0;i<9;i++)fx.push({c:'crack',x:p.x+p.f*520,y:F0,an:rnd(-3.05,-.1),k:rnd(500,1300),a:0,l:1.3,rgb:p.c.glow});dimT=0;d(250);SND.drum(1.4);SND.flesh()}]],
  each:(p,v,t)=>{if(t>4&&t<=62){const a=(t-4)/58;v.y=-1700*Math.sin(Math.min(1,a*1.6)*Math.PI/2)}if(t>30&&t<=62){p.x=mix(p.x,v.x-p.f*420,.1);p.y=mix(p.y,-1900,.12)}if(t>62&&t<67){p.y*=.35;v.y*=.4}}},
 tsuki:{len:150,steps:()=>{const k=[[0,(p,v)=>{act(v,'fly',3);dimT=.8;act(p,'sp30',2);p.s=9;p.x=v.x-p.f*560}]];for(let i=0;i<11;i++)k.push([10+i*6,(p,v,d)=>{if(i%4===0){act(p,'sp30',1);p.s=10}SND.swish(.8);line_(v.x+rnd(-90,90),F0+v.y-760,rnd(-.5,.5),1.7,p.c.glow,.5);spk(v.x,F0+v.y-700,14,1700,'petal',500,-300);v.flash=1;shk=7;d(19)}]);return[...k,[82,(p,v)=>{act(p,'sp10',5);p.s=4}],[92,(p,v,d)=>{v.x=p.x+p.f*980;SND.steel(1.2);SND.drum(1.2);washIt('215,255,242',.9);shk=30;dimT=0;line_(v.x,F0+v.y-700,0,5,p.c.glow,.7);line_(v.x,F0+v.y-700,0,3.4,'255,255,255',.4);spk(v.x,F0+v.y-700,90,2600,'petal',400,200);d(150);v.vy=-700;v.vx=p.f*1500;act(v,'fly',2)}]]},
  each:(p,v,t)=>{if(t<84){const a=Math.min(1,t/26);v.x=p.x+p.f*(560+Math.cos(t*.3)*110);v.y=-620*a-60*Math.sin(t*.2);v.q.rot=t*.22;for(let i=0;i<2;i++){const h=Math.random();fx.length<260&&fx.push({x:v.x+Math.cos(t*.5+i*3+h*9)*(150+420*h),y:F0-1900*h,vx:-Math.sin(t*.5+i*3)*900,vy:-400,g:-200,a:0,l:.5,c:'petal',w:rnd(4,8)})}}}},
 // the final blow: ink on paper, two silhouettes, one cut
 finish:{len:250,steps:()=>[[0,(p,v)=>{ink=1;dim=dimT=0;v.f=-p.f;p.x=v.x-p.f*1250;if(Math.abs(p.x)>ARENA){v.x-=p.x-Math.sign(p.x)*ARENA;p.x=Math.sign(p.x)*ARENA}act(v,'stun',6);act(p,p.c.S.vis?'stand':'stand',6);SND.wind();SND.drum(.8)}],
   [58,(p,v)=>{const k=p.id;act(p,k==='akai'?'jH':k==='tsuki'?'sp10':k==='shiro'?'sp10':'sp30',4);if(k==='akai')p.s=2;SND.swish(1.3)}],
   [70,(p,v)=>{if(p.id!=='akai'){if(p.id!=='tsuki')p.x=v.x+p.f*820;else p.x=v.x-p.f*900}p.gT=.3;const an=p.id==='akai'?1.45*p.f:p.id==='tsuki'?0:-.22*p.f;line_(v.x,F0-820,an,7,'211,18,43',2.6);line_(v.x,F0-820,an,5,'255,255,255',.25);washIt('211,18,43',.35);hs=16;SND.steel(1.5);SND.drum(1);shk=18;if(p.id==='akai'){p.y=0;quake(p,700,40)}}],
   [104,(p,v)=>{act(p,p.c.saya?'noto':'win',10)}],[160,(p,v)=>{kanji(p.c.kanji,'#d3122b',1500);SND.drum(1.4);SND.bell();shk=22;act(v,'lose',4);spk(v.x,F0-820,120,2300,'petal',600,260);spk(v.x,F0-820,60,1500,'ink',300,900)}],[232,()=>{ink=0}]],
  each:(p,v,t)=>{if(p.id==='akai'&&t>58&&t<70){const a=(t-58)/12;p.y=-1500*Math.sin(a*Math.PI);p.x+=(v.x-p.f*560-p.x)*.25}}}};
const startScene=(p,name,o={})=>{const v=other(p),D=SCENES[name];scene_={p,v,name,t:0,i:0,steps:D.steps(o),len:D.len,each:D.each,o};p.st=v.st='scene';p.mv=v.mv=null;p.vx=v.vx=p.push=v.push=0;p.y=name==='throw'||name==='finish'?0:p.y;p.combo=Math.max(p.combo,1);if(o.name)UI.move(p,o.name)};
const stepScene=(f)=>{const c=scene_;const {p,v}=c;c.t+=f;const dm=n=>{p.combo++;const d=hurt(p,v,n,1);UI.combo(p);if(v.hp<=0&&c.name!=='finish')v.hp=0;v.flash=1};
 while(c.i<c.steps.length&&c.steps[c.i][0]<=c.t){c.steps[c.i][1](p,v,dm);c.i++}
 if(c.each)c.each(p,v,c.t);
 if(c.t>=c.len||(c.name!=='finish'&&c.i>=c.steps.length&&v.vy&&v.y>=0&&c.t>c.steps[c.steps.length-1][0]+34)){scene_=null;dimT=0;ink=0;p.y=0;setSt(p,'idle','stand',10);p.f=v.x>p.x?1:-1;
  if(c.name==='finish'){phase='ko';pt=1.2;p.wins++;UI.marks();v.st='lose';p.st='win';act(p,'win',14);return}
  v.y=0;v.vy=0;if(v.hp<=0){v.st='down';v.po='lie';play_(v,v.c.po.lie,4);v.stT=0;endRound(p,v,{});return}
  v.st='down';v.stT=0;if(c.name==='throw'||v.po!=='lie'){v.po='lie';play_(v,v.c.po.lie,5)}endCombo(p)}};
const cineStart=p=>{cine={p,t:0};dim=.9;SND.bell();SND.drum(1);kanji(p.c.kanji,'rgb('+p.c.glow+')',800);UI.super(p)};
// ── one step of one fighter. c: what he asks for ──
const control=(p,c,d)=>{const o=other(p);p.c0=c;p.back=c.dir===-p.f;p.low=!!c.down;p.techT=c.cmd&&c.cmd.id==='throw'?.15:Math.max(0,(p.techT||0)-d);
 if(c.cmd)p.buf={...c.cmd,t:c.cmd.id[0]==='s'?.36:.16};if(p.buf){if(doCmd(p,p.buf))p.buf=null;else if((p.buf.t-=d)<=0)p.buf=null}
 if(p.st==='parry'){p.held=p.stT>11&&c.parry;if(p.held){p.ki=Math.max(0,p.ki-d*70)}if(p.stT>(p.held&&p.ki>0?60:20)){setSt(p,'idle','stand',5);p.cd=.05}return}
 if(!free(p))return;
 // (never towards one whose dash is going through him: his guard would be taken from behind)
 if(Math.abs(o.x-p.x)>40&&o.st!=='scene'&&!(o.mv&&o.mv.through&&o.s<=o.mv.st+o.mv.ac)){const f=o.x>p.x?1:-1;if(f!==p.f){p.f=f;p.back=c.dir===-f;p.turn=1;if(p.st==='run')setSt(p,'idle','stand',6)}}
 // he holds back while a blow comes: the guard goes up by itself
 const threat=p.back&&(o.mv&&!o.mv.counter&&o.s<o.mv.st+(o.mv.ac||0)+2&&Math.abs(o.x-p.x)<(o.mv.reach||900)+520||shots.some(q=>q.own===o&&(p.x-q.x)*q.f>-100&&Math.abs(p.x-q.x)<900)||traps.some(q=>q.own===o&&q.t>.35&&Math.abs(q.x-p.x)<420));
 if(threat){p.vx=0;const k=c.down?'cguard':'guard';if(p.po!==k)setSt(p,'guard',k,3);return}
 // he runs as long as the way is held and there is room, then brakes
 if(p.st==='run'){if(c.dir===p.f&&!c.down&&(o.x-p.x)*p.f>760){p.vx+=(p.f*p.c.walk*2.5-p.vx)*Math.min(1,d*9);return}if(!c.down&&c.dir!==-p.f){setSt(p,'skid','skid',3);return}}
 if(p.st==='skid'&&!c.down&&p.stT<11){p.vx*=Math.exp(-d*13);return}
 if(c.down){if(p.st!=='crouch'||p.po!=='crouch')setSt(p,'crouch','crouch',5);p.vx=0;return}
 if(p.st!=='idle'||p.po!=='stand')setSt(p,'idle','stand',6);
 const w=c.dir?c.dir*(c.dir===p.f?p.c.walk:p.c.back):0;p.vx+=(w-p.vx)*Math.min(1,d*16)};
const posed=(p,t,out)=>{const q=out;evalAnim(p.anim,p.s,q);
 const run=p.st==='run',on=run||p.st==='idle'&&p.po==='stand'||phase==='pick';
 if(on){const G=p.c.G,k=cl(Math.abs(p.vx)/(run?900:330)),b=Math.sin(t*2.1+(p===me?0:2)),b2=Math.sin(t*1.05+(p===me?0:2)),still=1-k,s=G.s*(run?1.45:1),up=G.up*(run?2.6:1),st=run?.36:.6;
  // each foot: set down in front, carried back by the ground, then lifted and thrown forward
  const foot=(u,n)=>{u-=Math.floor(u);let x,y=0,r=0;if(u<st){const v=u/st;x=-s+2*s*v;r=v<.18?-.30*(1-v/.18):v>.72?.75*(v-.72)/.28:0;if(v>.72)y=-46*(v-.72)/.28}else{const v=(u-st)/(1-st),e=v*v*(3-2*v);x=s-2*s*e;y=-46*(1-v)-Math.sin(v*Math.PI)*up*(run?1.15-.5*v:1);r=.75*(1-v)*(1-v)-.30*v*v}
   q[n+'x']+=(x-(run?0:q[n+'x']*.62))*k;q[n+'y']+=y*k;q[n+'r']+=r*k*(run?1.2:.8)};
  foot(p.walk,'L');foot(p.walk+.5,'R');
  const c1=Math.cos(p.walk*TAU),c2=Math.cos(p.walk*2*TAU);
  // the hips drop on each step and rise between, the shoulders answer the legs, the head stays level
  q.ry+=(c2*G.bob*(run?1.5:1)+(run?-10:12))*k+(6*b+4)*still;q.tA+=(c1*.028+(G.roll||0)*c1-(run?0:.045*Math.sign(p.vx*p.f||1)))*k+.010*b2*still;q.hA-=(c1*.03+(G.roll||0)*.8*c1)*k+.012*b2*still;q.rA+=c1*(run?.32:.22)*k+.03*b*still;q.sA+=(-c2*.03)*k;
  if(q.vis>.5){q.hy+=(c2*13)*k+8*b*still;q.hx+=c1*(run?26:16)*k+3*b2*still;q.sw+=(c1*.05)*k+.018*b*still}}
 // his weight: knees that give when he lands or stops, a body that leans into its starts and brakes
 if(on||p.st==='land'||p.st==='crouch'||p.st==='skid'){q.ry+=p.dip||0;q.tA-=(p.dip||0)*.0006;q.tA-=p.lean||0;q.hA+=(p.lean||0)*.5}
 // turning round: the body goes through its profile
 if(p.turn>0&&p.st!=='scene'){const u=1-p.turn;q.flip*=u<.5?-(1-2*u):2*u-1;q.ry+=26*Math.sin(u*Math.PI)}
 const rx=q.rx;q.rx=0;q.Lx-=rx;q.Rx-=rx;
 if(p.bt<p.bl){const u=1-p.bt/p.bl,k=u*u,f=p.qf;for(const n of PK){if(n==='vis'||n==='flip')continue;let a=f[n];if(n==='sw'){while(a-q.sw>Math.PI)a-=TAU;while(a-q.sw<-Math.PI)a+=TAU}if(n==='rot'){while(a-q.rot>Math.PI)a-=TAU;while(a-q.rot<-Math.PI)a+=TAU}q[n]+=(a-q[n])*k}if(f.vis>.5&&q.vis<.5&&p.bt<p.bl*.6)q.vis=1}
 return rx};
const wp=(p,v)=>[p.x+p.f*p.c.size*(555-v[0]),p.y+F0+(v[1]-F0)*p.c.size];
const qt={...REST},spdOf=p=>.0019;
const stepF=(p,d,t)=>{const f=d*60,o=other(p),m=p.mv,was=p.s;p.stT+=f;p.turn=Math.max(0,(p.turn||0)-f/7);p.dipV=(p.dipV||0)-((p.dip||0)*330+(p.dipV||0)*17)*Math.min(d,.02);p.dip=(p.dip||0)+p.dipV*d;p.vs=(p.vs||0)+(p.vx-(p.vs||0))*Math.min(1,d*8);p.lean=cl((p.vx-p.vs)*p.f/1100,-1,1)*.17;p.inv-=d;p.cd-=d;p.gT-=d;if(p.free>0)p.free-=f;p.flash=Math.max(0,(p.flash||0)-d*9);if(p.st!=='block')p.gd=Math.min(100,p.gd+d*11);
 if(m&&m.inv&&was>=m.inv[0]&&was<=m.inv[1])p.inv=Math.max(p.inv,.02);
 // the pose moves on; small steps while the blade cuts, for its trail
 const cutting=(m&&!m.kick&&!m.noHit||m&&m.noHit&&!m.counter&&!m.gone||p.st==='beat'||p.st==='scene')&&p.q.vis>.5,n=cutting?Math.max(1,Math.min(9,Math.ceil(d/spdOf(p)))):1;let rx=0;
 for(let i=1;i<=n;i++){p.s=was+f*i/n;p.bt+=f/n;rx=posed(p,t,i===n?p.q:qt);const go=-(rx-p.lastRx);p.lastRx=rx;if(go){const room=(o.x-p.x)*p.f-560;p.x+=(go>0&&room>-420&&o.y>-700&&!down_(o)&&!(m&&m.through)&&p.st!=='scene'?Math.min(go,Math.max(0,room)):go)*p.f*(p.c.size)}
  const b=fkSam(i===n?p.q:qt,t);if(i===n)p.b=b;if(cutting){const W=WEAPONS[p.c.weapon],A1=wp(p,ap(b.FLIP,...ap(b.blade,...W.near))),B1=wp(p,ap(b.FLIP,...ap(b.blade,...W.tip))),l=p.trail[p.trail.length-1];p.trail.push({a:A1,p:B1,t:clk+d*i/n,sp:l?Math.hypot(B1[0]-l.p[0],B1[1]-l.p[1])/(d/n||1):0,j:!!l&&clk-l.t<.05})}}
 while(p.trail.length&&(!p.trail[0]||clk-p.trail[0].t>.15))p.trail.shift();
 if(p.st==='scene'){if(scene_&&p===scene_.v&&p.vy){p.vy+=GRAV*.7*d;p.y+=p.vy*d;p.x+=p.vx*d;if(p.y>=0){p.y=0;p.vy=0;p.vx=0;p.po='lie';act(p,'fall',2);p.po='lie';SND.drum(.5);spk(p.x,F0,24,700,'dust',160)}}p.x=cl(p.x,-ARENA-300,ARENA+300);return}
 if(m)stepMove(p,m,was,d);
 // on his feet: the steps follow the ground covered, so that a foot set down does not slide
 if(p.st==='idle'||p.st==='run'||p.st==='skid'){p.x+=p.vx*d;const run=p.st==='run',w=p.walk,G=p.c.G;p.walk+=p.vx*p.f*d*(run?.48:.6)/(2*G.s*(run?1.45:1)*p.c.size);
  if(Math.floor(w*2)!==Math.floor(p.walk*2)&&Math.abs(p.vx)>200&&p.st!=='skid'){SND.step();if(run||G.heavy)spk(p.x-p.f*60,F0,run?9:5,run?520:300,'dust',run?150:70);if(G.heavy)p.dipV=(p.dipV||0)+500}
  if(p.st==='skid'&&Math.random()<d*70)spk(p.x+p.f*170,F0,2,420,'dust',90)}
 else if(p.st==='dash'){const k=1-p.stT/22;p.x+=p.f*2850*d*k*Math.min(1,Math.max(0,((o.x-p.x)*p.f-560)/200)||(o.y<-700?1:0));if(p.stT>10&&p.buf||p.stT>=16){if(!p.buf&&p.c0&&p.c0.dir===p.f&&(o.x-p.x)*p.f>1000){setSt(p,'run','run',5);p.vx=p.f*1500}else setSt(p,'idle','stand',7)}}
 else if(p.st==='bdash'){p.x-=p.f*2700*d*(1-p.stT/24);if(was<12&&p.s>=12){spk(p.x,F0,12,480,'dust',90);SND.step();p.dipV=900}if(p.stT>=20)setSt(p,'idle','stand',7)}
 else if(p.st==='pre'){if(p.stT>=4){const G=p.c.G,k=p.c.jump/2400;p.vy=p.hop?-p.c.jump*1.47:-Math.sqrt(2*G_UP*(JUMP_H-(G_UP/G_TOP-1)*800*800/2/G_UP))*k;p.y=-1;p.vx=p.jd*(p.hop?880:p.jr?1650:1080);setSt(p,'air',p.hop||!p.jd?'up':p.jd===p.f?G.f:G.b,3);SND.swish(.55);spk(p.x-p.jd*90,F0,G.heavy?26:18,620,'dust',120);ring(p.x,F0-6,G.heavy?430:300,'255,226,236',.3,.18);spk(p.x,F0,7,700,'petal',620,500);if(G.f==='spinF')p.gT=.3}}
 else if(p.st==='land'){if(p.stT>=(p.lag||5)){p.lag=0;setSt(p,'idle','stand',5)}}
 else if(p.st==='beat'){if(p.stT>=(p.po==='beat2'?20:19))setSt(p,'idle','stand',7)}
 else if(p.st==='block'){p.stunT-=f;if(p.stunT<=0)setSt(p,'idle','stand',5)}
 else if(p.st==='hit'){p.stunT-=f;if(p.stunT<=0){setSt(p,'idle','stand',6);endCombo(o)}}
 else if(p.st==='grab'){if(p.stT>=5&&p.stT<=8&&was<20&&tryGrab(p,780,118))return;if(p.stT>=30)setSt(p,'idle','stand',6)}
 else if(p.st==='down'){if(p.stT>(p.hp<=0?1e9:p.c0&&p.c0.cmd||p.quick?8:26)){p.quick=false;setSt(p,'rise',p.c0&&(p.c0.dir===-p.f)?'tech':'rise',4);p.inv=.55}}
 else if(p.st==='rise'){if(p.po==='tech'&&p.stT<14)p.x-=p.f*950*d;p.inv=Math.max(p.inv,.05);if(p.stT>=(p.po==='tech'?20:24))setSt(p,'idle','stand',6)}
 // in the air
 if(p.y<0){const m_=p.mv;p.vy+=(p.st==='juggle'?GRAV*.82:m_&&m_.dive?(p.s<9?600:3000):p.st==='air'||m_&&m_.air?airG(p):GRAV)*d;p.y+=p.vy*d;p.x+=p.vx*d;if(p.st==='air'&&p.c0&&p.c0.dir)p.vx+=p.c0.dir*700*d;
  if(p.y>=0){const fell=p.vy;p.y=0;p.vy=0;if(p.st==='juggle'){SND.drum(.5);spk(p.x,F0,26,700,'dust',170);shk=Math.max(shk,8);p.vx=0;p.st='down';p.mv=null;p.stT=0;p.po='lie';play_(p,p.c.po.fall,2);p.s=5;endCombo(o)}
   else{const hv=p.c.G.heavy,dive=p.mv&&p.mv.dive;spk(p.x,F0,dive||hv?30:18,dive||hv?900:640,'dust',150);ring(p.x,F0-6,dive||hv?560:360,'255,226,236',.34,.18);SND.step();if(dive||hv){SND.drum(dive?.8:.45);shk=Math.max(shk,dive?12:6)}p.dipV=Math.min(4200,fell*.8);const air=p.mv&&p.mv.air,hit=p.mv&&p.mv.jump;p.vx=0;if(p.mv&&hit){p.lag=9}else p.lag=dive?15:hv?6:air?4:3;p.hop=false;if(!(p.mv&&p.mv.leap)){setSt(p,'land',dive||hv?'heavy':'land',2)}}}}
 if(p.push){const k=Math.min(1,d*60);p.x+=p.push*d;p.push*=Math.exp(-d*9);if(Math.abs(p.push)<8)p.push=0;
  // against the edge, the push goes back to the one who strikes
  if(Math.abs(p.x)>ARENA&&(p.st==='hit'||p.st==='block')&&o.y===0&&k){o.x-=Math.sign(p.x)*Math.abs(p.push)*d*.8}}
 p.x=cl(p.x,-ARENA,ARENA)};
const stepMove=(p,m,was,d)=>{const o=other(p),s=p.s;
 if(m.ev)while(p.evI<m.ev.length&&s>=m.ev[p.evI][0]){m.ev[p.evI][1](p);p.evI++;if(p.mv!==m)return}
 p.on=!(m.gone&&s>=m.gone[0]&&s<m.gone[1]);
 if(m.jump&&was<m.jump[0]&&s>=m.jump[0]){p.vy=m.jump[1];p.y=Math.min(p.y,-1);p.vx=p.f*m.jump[2]}
 if(m.leap){const [a,b,h]=m.leap;p.y=s>a&&s<b?h*Math.sin((s-a)/(b-a)*Math.PI):0}
 if(was<m.st&&s>=m.st){if(!m.kick&&!m.counter)SND.swish(m.big?1:.7);else if(m.kick)SND.swish(.5);if(m.flash){line_(p.x+p.f*(500+m.reach*.42),F0-800,0,m.reach/780,p.c.glow,.32);line_(p.x+p.f*(500+m.reach*.42),F0-800,0,m.reach/1000,'255,255,255',.2)}if(m.moon)fx.push({c:'moon',x:p.x+p.f*330,y:F0-1150,f:p.f,a:0,l:.42,rgb:p.c.glow})}
 // wheel: his waves are swept away
 if(m.wheel&&s>=m.st&&s<=m.st+m.ac){for(const q of shots)if(q.own!==p&&Math.abs(q.x-p.x-p.f*420)<430&&q.t<9){q.t=99;clash(q.x,F0-760,1)}}
 if(m.grab&&s>=m.st&&s<=m.st+m.ac&&tryGrab(p,m.grab.range,m.grab.dmg,m.name))return;
 if(!m.noHit&&s>=m.st&&was<=m.st+m.ac){const n=m.multi||1,i=p.hits;if(i<n&&s>=m.st+i*(m.gap||0)&&touches(p,o,m)){let h=m;if(m.multi&&i===n-1&&m.last)h={...m,...m.last};else if(m.multi&&i<n-1)h={...m,launch:m.launch&&-900,kd:0,big:0};
   if(m.super){if(land(p,o,h)){p.hits++;p.touched=true;if(o.st==='hit'||o.st==='juggle'||phase==='finish'){if(phase==='fight'||phase==='ko'){o.y=0;o.vy=0;if(phase==='fight')startScene(p,p.id)}}}return}
   if(land(p,o,h)){p.hits++;p.touched=true}else p.hits+=m.multi?1:0}}
 if(p.mv===m&&s>=m.len){p.on=true;if(p.y<0){setSt(p,'air','drop',8)}else{p.lag=0;setSt(p,'idle','stand',5)}}};
const stepShots=d=>{for(let i=shots.length;i--;){const q=shots[i],o=other(q.own);q.t+=d;q.x+=q.f*q.v*d;
  for(const r of shots)if(r!==q&&r.own!==q.own&&Math.abs(r.x-q.x)<220&&q.t<9&&r.t<9){q.t=r.t=99;clash(q.x,F0-700,1.2)}
  if(q.t<9){const h=heights(o);if(h&&Math.abs(o.x-q.x)<230&&(q.kind==='quake'?h[0]<260:h[0]<900&&h[1]>420)){if(land(q.own,o,{dmg:q.dmg,hs:q.hs,bs:q.bs,rank:4,low:q.low,kd:q.kd,big:1,push:900},q))q.t=99}}
  if(q.kind==='quake'&&q.t<9&&Math.random()<d*50)spk(q.x,F0,3,700,Math.random()<.4?'hot':'dust',420);
  if(q.t>q.life||Math.abs(q.x)>ARENA+900)shots.splice(i,1)}
 for(let i=traps.length;i--;){const q=traps[i],o=other(q.own);const w=q.t;q.t+=d;if(w<.72&&q.t>=.72){SND.swish(1);SND.drum(.6);spk(q.x,F0-300,44,1500,'petal',1300,500);const h=heights(o);if(h&&Math.abs(o.x-q.x)<330&&h[0]<1300)land(q.own,o,{dmg:84,hs:28,bs:18,rank:4,launch:-2000,big:1},{x:q.x+q.own.f*-1,f:q.own.f})}if(q.t>1.1)traps.splice(i,1)}};
// ── the one who plays against you ──
const LV=[{think:.5,re:[.24,.42],guard:.38,parry:.02,combo:.5,agg:.5,sup:.4},{think:.28,re:[.14,.28],guard:.62,parry:.12,combo:.85,agg:.68,sup:.8},{think:.15,re:[.07,.16],guard:.82,parry:.32,combo:1,agg:.85,sup:1}];
const brain=()=>({t:.5,dir:0,down:false,hold:0,plan:null,re:0,seen:null,q:[]});
const think=(p,a,d)=>{const L_=LV[level],o=other(p),c={dir:0},D=Math.abs(o.x-p.x),near=p.c.mv.M.reach+100,cmd=(id,s)=>{c.cmd={id,s:s||0}};
 a.t-=d;a.hold-=d;
 // a blow or a wave comes: he sees it after a moment
 const sign=o.mv?o.mv.key+o.combo+(o.chain||0):shots.some(q=>q.own===o)?'shot':'';if(sign&&sign!==a.seen){a.seen=sign;const q=shots.find(q=>q.own===o),dist=q?Math.abs(q.x-p.x):D;if(dist<(o.mv&&o.mv.reach||1200)+700){const r=Math.random();a.plan=r<L_.parry?'parry':r<L_.parry+L_.guard?'guard':r<L_.parry+L_.guard+.08?'bdash':'';a.re=rnd(...L_.re);a.lowG=o.mv&&o.mv.low?Math.random()<.45+level*.27:o.mv&&(o.mv.over||o.mv.air)?Math.random()>.4+level*.28:Math.random()<.5}}if(!sign)a.seen=null;
 if(a.plan){a.re-=d;if(a.re<=0){if(a.plan==='guard')a.hold=.42;else if(a.plan==='parry')cmd('parry');else cmd('bdash');a.plan=null}}
 if(p.st==='block'){c.dir=-p.f;c.down=a.lowG;if(level===2&&p.ki>=100&&Math.random()<d*1.2)cmd('parry');return c}
 if(a.hold>0){c.dir=-p.f;c.down=a.lowG;return c}
 // what he started, he carries on
 if(p.st==='move'&&p.touched&&o.st!=='block'&&Math.random()<L_.combo*d*45){const r=p.mv.rank;if(p.mv.key==='cH'&&Math.random()<.7){cmd('jump');c.cmd.dir=p.f}else if(p.y<0)cmd(r===1?'M':'H');else if(p.ki>=200&&r>=2&&Math.random()<L_.sup*.5)cmd('super');else if(r===1)cmd('M');else if(r===2)Math.random()<.45?(c.down=true,cmd('H')):Math.random()<.5?cmd('H'):cmd('sp'+pick([1,2,3]),1);else if(r===3&&p.mv.key!=='cH')cmd('sp'+pick([1,3]),2);return c}
 if(p.st==='air'){if(p.vy>-300&&D<1250&&Math.random()<d*14)cmd(o.y<0?pick(['L','M']):pick(['M','H','K']));c.dir=p.f;return c}
 if(!free(p)&&p.st!=='beat')return c;
 if(p.st==='beat'||o.po==='recoil'||o.po==='stun'&&o.st==='hit'){if(D<near+200)cmd(p.ki>=200&&Math.random()<L_.sup?'super':pick(['H','M']));else c.dir=p.f;return c}
 if(o.y<-300&&D<950&&o.st==='air'&&Math.random()<d*(2+level*5)){if(Math.random()<.5)cmd('sp2',1);else{c.down=true;cmd('H')}return c}
 if(o.st==='move'&&o.s>o.mv.st+o.mv.ac+4&&D<near&&Math.random()<d*(3+level*8)){cmd(pick(['M','L','H']));return c}
 if(a.t<=0){a.t=rnd(.6,1.4)*L_.think+.08;a.down=false;const r=Math.random(),g=L_.agg;
  if(D>1700){if(r<.32&&p.id!=='tsuki')cmd(p.id==='shiro'?'sp3':'sp1',1);else if(r<.42&&p.id==='tsuki')cmd('sp4',pick([1,2]));else if(r<.6)cmd('dash');else a.dir=r<.9?p.f:0}
  else if(D>near+80){if(r<.16){cmd('jump');c.cmd.dir=p.f}else if(r<.30)cmd('sp'+pick([1,3]),pick([0,1,2]));else if(r<.44)cmd('dash');else if(r<.44+g*.5)a.dir=p.f;else a.dir=r<.92?-p.f:0}
  else if(D<800&&r<.14)cmd('throw');
  else if(r<g){const k=Math.random();if(k<.34)cmd('L');else if(k<.5){c.down=true;cmd(pick(['L','M','K']))}else if(k<.66)cmd('M');else if(k<.74)cmd('K');else if(k<.84)cmd('H');else if(k<.92){c.dir=p.f;cmd('H')}else cmd('sp'+pick([1,2,3,4]),pick([0,1]))}
  else if(r<g+.12){a.hold=rnd(.2,.5);a.lowG=Math.random()<.5}else a.dir=-p.f}
 if(!c.dir&&!c.down)c.dir=D<680&&a.dir===p.f?0:a.dir;return c};

// ── The game around the rules: inputs, what is on the screen, picking a fighter, the picture ──
GAMES.profil=(()=>{
 const H_=(tag,cls,html,at)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;if(at)at.append(e);return e};
 const root=H_('div');root.id='fight';root.hidden=true;document.body.append(root);
 // ── the bars ──
 const hud=H_('div','hud','',root),side=(cls)=>{const b=H_('div','fs '+cls,'<b></b><div class="hp"><i class="lag"></i><i class="now"></i></div><div class="gd"><i></i></div><div class="wins"><s></s><s></s></div><div class="ki"><u><i></i></u><u><i></i></u><u><i></i></u></div><div class="combo"></div><div class="word"></div><div class="mvn"></div>',hud),q=s=>b.querySelector(s);return{b,name:q('b'),lag:q('.lag'),now:q('.now'),gd:q('.gd i'),wins:b.querySelectorAll('.wins s'),ki:b.querySelectorAll('.ki i'),kiB:q('.ki'),combo:q('.combo'),word:q('.word'),mvn:q('.mvn'),v:{},show:1}};
 const LS=side('l'),RS=side('r'),clock=H_('div','clock','90',hud),big=H_('div','bigw','',root),fin=H_('div','fin','',root),of=p=>p===me?LS:RS;
 const pop=(e,html,ms)=>{e.innerHTML=html;e.classList.remove('go');void e.offsetWidth;e.classList.add('go');clearTimeout(e.t_);if(ms)e.t_=setTimeout(()=>e.classList.remove('go'),ms)};
 const bar_=(s,k,e,v)=>{v=Math.round(v*500)/500;if(s.v[k]!==v){s.v[k]=v;e.style.transform=`scaleX(${v})`}};
 window.UI={word(p,s,cls=''){of(p).word.className='word '+cls;pop(of(p).word,s,900)},move(p,s){pop(of(p).mvn,s,1000)},super(p){pop(of(p).mvn,{ronin:'Senbonzakura',shiro:'Issen, Mugetsu',akai:'Jigoku-gari',tsuki:'Hana-arashi'}[p.id],1700)},
  combo(p){if(p.combo>1)pop(of(p).combo,`<b>${p.combo}</b> hits<small>${p.comboDmg}</small>`,1500)},comboEnd(p){if(p.combo>=4){const n=p.combo;UI.word(p,n>12?'Legendary':n>8?'Masterful':n>5?'Superb':'Nice','good')}},
  marks(){for(const p of[me,him])of(p).wins.forEach((e,i)=>e.className=i<p.wins?'on':'')},finish(p){fin.hidden=false;pop(fin,p===me?`Finish him<small>${touch?'Skill':kb('S')}</small>`:'On your knees…',3400)},koName(){fin.hidden=true;fin.classList.remove('go')}};
 // ── inputs: keyboard, touch, gamepad ──
 const touch=matchMedia('(pointer:coarse)').matches,held={},hist=[];let inT=0,press=[],lastTap={d:0,t:-9},stick=null,gpOld={},paused=false,opened=false;
 const KEYS={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyX:'L',KeyC:'M',KeyV:'H',KeyZ:'K',KeyS:'S',KeyD:'P',KeyF:'T',KeyE:'U',Space:'D'};
 let lab={KeyZ:'W',KeyX:'X',KeyC:'C',KeyV:'V',KeyS:'S',KeyD:'D',KeyF:'F',KeyE:'E'};if(navigator.keyboard&&navigator.keyboard.getLayoutMap)navigator.keyboard.getLayoutMap().then(m=>{for(const k in lab)if(m.get(k))lab[k]=m.get(k).toUpperCase()}).catch(()=>{});
 const kb=a=>{const c=Object.keys(KEYS).find(k=>KEYS[k]===a);return touch?{L:'Light',M:'Medium',H:'Heavy',K:'Kick',S:'Skill',P:'Parry',T:'Throw',U:'Super',D:'Dash'}[a]:c==='Space'?'Space':lab[c]};
 const onKey=(a,on)=>{if(on&&!held[a]&&!paused)press.push(a);held[a]=on};
 const dirs=()=>{const x=(held.right?1:0)-(held.left?1:0);return{x,down:!!held.down,up:!!held.up}};
 const had=(seq,w)=>{let i=seq.length-1,t=inT;for(let j=hist.length-1;j>=0&&i>=0;j--){if(t-hist[j].t>w&&hist[j].e&&t-hist[j].e>w)return false;if(hist[j].n===seq[i])i--}return i<0};
 const read=()=>{const p=me,{x,down,up}=dirs(),n=5+x*p.f+(up?3:down?-3:0),l=hist[hist.length-1];if(!l||l.n!==n){if(l)l.e=inT;hist.push({n,t:inT});if(hist.length>24)hist.shift();
   if(n===6||n===4){if(lastTap.d===n&&inT-lastTap.t<.24){press.push(n===6?'fd':'bd');lastTap.d=0}else lastTap={d:n,t:inT}}
   if(up&&!(l&&l.n>6))press.push('J')}
  const c={dir:x,down,parry:held.P};for(const a of press){let m=null;
   if(a==='J')m={id:'jump',dir:x};else if(a==='fd')m={id:'dash'};else if(a==='bd')m={id:'bdash'};else if(a==='D')m={id:x===p.f||p.st==='move'?'dash':'bdash'};else if(a==='P')m={id:'parry'};else if(a==='T')m={id:'throw'};else if(a==='U')m={id:'super'};
   else if(a==='S')m={id:down?'sp2':x===p.f?'sp3':x===-p.f?'sp4':'sp1',s:1};
   else if('LMHK'.includes(a)){const s={L:0,M:1,H:2}[a];if(s!==undefined&&p.y===0){const cur=n;if(had([2,6,2,6],.75))m={id:'super'};else if(cur!==6&&had([6,2,3],.42))m={id:'sp2',s};else if(had([2,3,6],.36))m={id:'sp1',s};else if(had([2,1,4],.36))m={id:'sp3',s};else if(down&&had([2,5,2],.36))m={id:'sp4',s};if(m)hist.length=0}if(!m)m={id:a}}
   if(m)c.cmd=m}
  press.length=0;return c};
 const pollPad=()=>{const g=navigator.getGamepads&&[...navigator.getGamepads()].find(q=>q&&q.connected);if(!g)return;const b=i=>g.buttons[i]&&g.buttons[i].pressed,x=g.axes[0]||0,y=g.axes[1]||0,s={left:b(14)||x<-.5,right:b(15)||x>.5,up:b(12)||y<-.6,down:b(13)||y>.5,L:b(2),M:b(3),H:b(1),K:b(0),P:b(5),S:b(7),T:b(4),D:b(6),U:b(8)||b(11),pause:b(9)};for(const k in s)if(s[k]!==!!gpOld[k]){gpOld[k]=s[k];if(k==='pause'){if(s[k])pause()}else onKey(k,s[k])}};
 // the touch controls: a stick on the left, eight buttons on the right
 const pad=H_('div','pad','<div class="stick"><i></i></div><div class="keys"><button data-a="P">Parry</button><button data-a="S">Skill</button><button data-a="U">Super</button><button data-a="T">Throw</button><button data-a="L">Light</button><button data-a="M">Medium</button><button data-a="H">Heavy</button><button data-a="K">Kick</button></div>',root),sk=pad.querySelector('.stick'),knob=sk.firstChild;
 const steer=e=>{const r=sk.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2),l=Math.max(1,Math.hypot(x,y));knob.style.transform=`translate(${x/l*34}px,${y/l*34}px)`;const m=Math.hypot(x,y)>.28,a=Math.atan2(y,x);onKey('left',m&&Math.abs(a)>1.97);onKey('right',m&&Math.abs(a)<1.17);onKey('down',m&&a>.42&&a<2.72);onKey('up',m&&a<-.85&&a>-2.29)};
 sk.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();stick=e.pointerId;try{sk.setPointerCapture(stick)}catch(x){}audio();steer(e)});sk.addEventListener('pointermove',e=>{if(e.pointerId===stick)steer(e)});for(const n of['pointerup','pointercancel'])sk.addEventListener(n,()=>{stick=null;knob.style.transform='';for(const k of['left','right','up','down'])onKey(k,false)});
 pad.querySelectorAll('button').forEach(b=>{const a=b.dataset.a;b.addEventListener('pointerdown',e=>{e.preventDefault();audio();b.classList.add('on');onKey(a,true)});for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,()=>{b.classList.remove('on');onKey(a,false)})});
 addEventListener('blur',()=>{for(const k in held)held[k]=false;if(opened&&phase==='fight')pause(true)});
 // ── picking ──
 const IDS=['ronin','shiro','akai','tsuki'],pickE=H_('div','pick','',root),panel=H_('div','panel','',root);let mine=typeof SITE!=='undefined'?'shiro':'ronin',foe=mine==='shiro'?'ronin':'shiro',turn=0,ladder=[],ports={};
 const portrait=(id)=>{const c=mk(300,260),g=c.getContext('2d'),I=IMGS[id],C=CH[id];g.scale(.62,.62);g.translate(-250,-10);for(const n of['sleeveR','hatU','head','torso','pony','sleeveN','hatF']){if(n[0]==='h'&&n[3]&&n.startsWith('hat')&&!C.hat)continue;const mane=n==='pony'&&C.mane,r=SHEET_P[mane?'mane':n],m=PMETA[n];g.drawImage(I,...r,m[0]-(mane?10:0),m[1]-(mane?34:0),r[2],r[3])}return c};
 // while training: what each key does, lit as it comes out
 const tips=H_('div','tips','',root);let tipsF=0,tipsK='';
 const TIPS=()=>{const f=me.f>0?['→','←']:['←','→'],V=me.c.mv,s=kb('S');return[['sp1',s,V.sp10.name],['sp2','↓ + '+s,V.sp20.name],['sp3',f[0]+' + '+s,V.sp30.name],['sp4',f[1]+' + '+s,V.sp40.name],['jS','↑ then '+s,V.jS.name],['super',kb('U'),'Super']]};
 const showTips=()=>{tips.hidden=mode!=='train'||phase==='pick'||phase==='off';if(tips.hidden)return;if(tipsF!==me.f){tipsF=me.f;tipsK='';tips.innerHTML=TIPS().map(([k,c,n])=>`<span data-k="${k}"><kbd>${c}</kbd>${n}</span>`).join('')}const k=me.st==='move'&&me.mv?me.mv.key.replace(/^(sp\d)\d$/,'$1'):'';if(k!==tipsK){tipsK=k;for(const e of tips.children)e.className=e.dataset.k===k?'on':''}};
 const stars=C=>['Strength','Speed','Reach'].map((n,i)=>`<span>${n}<em>${'●'.repeat(C.stars[i])}<i>${'●'.repeat(5-C.stars[i])}</i></em></span>`).join('');
 const showPick=()=>{pickE.hidden=false;pickE.innerHTML='';hud.hidden=true;pad.hidden=true;fin.hidden=true;panel.hidden=true;H_('h2','',turn?'Against whom?':'Choose your fighter',pickE);const row=H_('div','cards','',pickE);
  for(const id of IDS){const C=CH[id],b=H_('button','card'+((turn?foe:mine)===id?' sel':''),'',row);b.append(ports[id]||(ports[id]=portrait(id)));H_('b','',C.name,b);H_('span','',C.style,b);b.onclick=()=>{audio();SND.swish(.6);if(turn)foe=id;else{mine=id;if(foe===id)foe=IDS[(IDS.indexOf(id)+1)%4]}pose2(turn);showPick()}}
  const C=CH[turn?foe:mine];H_('div','about',`<p>${C.line}</p><div class="st">${stars(C)}</div>`,pickE);const a=H_('div','acts','',pickE),bt=(s,f,cls)=>{const b=H_('button',cls||'',s,a);b.onclick=()=>{audio();f()};return b};
  if(!turn){bt('Choose the opponent',()=>{turn=1;pose2(1);showPick()},'main');bt('Face all three',()=>{mode='tour';ladder=IDS.filter(i=>i!==mine);foe=ladder.shift();begin4()});bt('Train',()=>{mode='train';begin4()});bt('Moves',()=>moves(mine,showPick))}
  else{['Easy','Normal','Hard'].forEach((n,i)=>bt(n,()=>{level=i;b2()},level===i?'lv on':'lv'));const b2=()=>showPick();bt('Fight',()=>{mode='vs';begin4()},'main');bt('Back',()=>{turn=0;showPick()})}};
 const pose2=(t)=>{round=1;me=makeFighter(mine,-560,1);him=makeFighter(foe,560,-1);const p=t?him:me;setSt(p,'win','intro',1);phase='pick';kanji(p.c.kanji,'rgb('+p.c.glow+')',420)};
 const NUM={sp1:'↓ ↘ → + blow',sp2:'→ ↓ ↘ + blow',sp3:'↓ ↙ ← + blow',sp4:'↓ ↓ + blow'},SH={sp1:'',sp2:'↓ ',sp3:'→ ',sp4:'← '};
 const moves=(id,back)=>{const C=buildFighter(id),k=kb;panel.hidden=false;const sp=['sp1','sp2','sp3','sp4'].map(s=>`<tr><td>${C.mv[s+'1'].name}</td><td>${NUM[s]}</td><td><kbd>${SH[s]}${k('S')}</kbd></td></tr>`).join('');
  panel.innerHTML=`<div><h2>${C.name}</h2><table><tr><th>Skill</th><th>The old way</th><th>Shortcut</th></tr>${sp}<tr><td>${C.mv.jS.name}</td><td>in the air, skill</td><td><kbd>↑ then ${k('S')}</kbd></td></tr><tr><td>Super (2 bars)</td><td>↓ → ↓ → + blow</td><td><kbd>${k('U')}</kbd></td></tr></table>
  <h3>The basics</h3><ul><li><kbd>${k('L')}</kbd> light, <kbd>${k('M')}</kbd> medium, <kbd>${k('H')}</kbd> heavy, <kbd>${k('K')}</kbd> kick. They change when crouching (↓) and in the air (↑).</li><li>Guard: walk back as he strikes. Crouching against low blows, standing against jumps and <b>→ + heavy</b>.</li><li><kbd>${k('P')}</kbd> parry: right before the impact it is perfect, and leaves him open.</li><li><kbd>${k('T')}</kbd> throw, against one who guards everything. The same key escapes it.</li><li>${touch?'The stick twice':'<kbd>Space</kbd> or the arrow twice'} : dash. Hold the arrow and he runs.</li></ul>
  <h3>Combos</h3><ul><li>light → medium → heavy → skill → super</li><li>↓ heavy sends him up, then ↑ and light, medium, heavy</li><li>Dash forward during a blow that lands: <b>Break</b> (1 bar), the combo goes on</li><li>Parry while guarding: <b>Guard counter</b> (1 bar)</li></ul></div>`;
  const b=H_('button','main','Close',panel.firstChild);b.onclick=()=>{panel.hidden=true;back()}};
 const menu4=(title,txt,btns)=>{panel.hidden=false;panel.innerHTML=`<div class="small"><h2>${title}</h2><p>${txt}</p></div>`;btns.forEach(([t,f],i)=>{const b=H_('button',i?'':'main',t,panel.firstChild);b.onclick=()=>{audio();panel.hidden=true;f()}})};
 const pause=(on)=>{if(phase==='pick'||phase==='over'||phase==='off')return;if(paused&&!on){paused=false;panel.hidden=true;return}if(paused)return;paused=true;menu4('Pause',`${me.c.name} against ${him.c.name}`,[['Resume',()=>{paused=false}],['Moves',()=>moves(me.id,()=>{paused=false;pause()})],['Start again',()=>{paused=false;begin4()}],['Change fighter',()=>{paused=false;toPick()}],...(typeof tell==='function'?[['Leave',()=>tell('leave')]]:[])])};
 const toPick=()=>{turn=0;reset4();pose2(0);showPick()};
 // ── the fight's course ──
 let ai=brain(),ai2=brain();const reset4=()=>{shots=[];traps=[];fx=[];scene_=cine=null;hs=slowF=shk=ink=inkT=dim=dimT=wash_=redMoon=0;press.length=0;hist.length=0};
 const begin4=()=>{reset4();tipsF=0;round=1;me=makeFighter(mine,-900,1);him=makeFighter(foe,900,-1);pickE.hidden=true;hud.hidden=false;pad.hidden=!touch;panel.hidden=true;LS.name.textContent=me.c.name;RS.name.textContent=him.c.name;LS.v={};RS.v={};LS.show=RS.show=1;UI.marks();newRound(true)};
 const newRound=first=>{if(!first){const w=[me.wins,him.wins],k=[me.ki,him.ki];reset4();me=makeFighter(mine,-900,1);him=makeFighter(foe,900,-1);[me.wins,him.wins]=w;[me.ki,him.ki]=k}ai=brain();timer=90;phase='intro';pt=0;LS.show=RS.show=1;fin.hidden=true;for(const p of[me,him]){setSt(p,'intro',first?'intro':'stand',1);if(!first)setSt(p,'idle','stand',1)}SND.steel(.4);pop(big,mode==='train'?'Training':me.wins&&him.wins?'Final round':'Round '+round,1100)};
 const result=()=>{phase='over';const w=me.wins>him.wins;if(w&&typeof tell==='function')tell('won');const next=()=>{foe=ladder.shift();begin4()};
  if(mode==='tour'&&w&&ladder.length)menu4('Victory',`${him.c.name} bows. Next: ${CH[ladder[0]].name}.`,[['Next fight',next],['Choose another',toPick]]);
  else menu4(w?(mode==='tour'?'All of them have fallen':'Victory'):'Defeat',w?`${him.c.name} bows.`:`${him.c.name} wins.`,[['Rematch',()=>{if(mode==='tour'&&w){ladder=IDS.filter(i=>i!==mine);foe=ladder.shift()}begin4()}],['Moves',()=>moves(mine,result)],['Choose another',toPick]])};
 const update=(dt,t)=>{inT+=dt;pollPad();for(let i=fx.length;i--;){fx[i].a+=dt*(hs>0?.35:slowF>0?slowK:1);if(fx[i].a>fx[i].l)fx.splice(i,1)}
  shk*=Math.exp(-dt*9);cam.punch*=Math.exp(-dt*6);wash_*=Math.exp(-dt*7);dim+=((cine?.9:dimT)-dim)*Math.min(1,dt*(cine||dimT>dim?14:5));inkT+=(ink-inkT)*Math.min(1,dt*(ink?16:4));
  const c=phase==='pick'?{dir:0}:read();
  if(cine){cine.t+=dt;if(cine.t>.8)cine=null;if(c.cmd)me.buf={...c.cmd,t:.2};return 0}
  if(hs>0){hs-=dt*60;if(c.cmd)me.buf={...c.cmd,t:.2};return 0}
  let d=dt;if(slowF>0){slowF-=dt;d*=slowK}const n=Math.max(1,Math.ceil(d/.0112)),h=d/n;
  for(let i=0;i<n;i++){clk+=h;pt+=h;const idle={dir:0};let a=i?{...c,cmd:null}:c,b=idle;
   if(phase==='fight'){b=mode==='train'?idle:window.BOT2?window.BOT2(him):think(him,ai,h);if(window.BOT)a=think(me,ai2,h);if(mode!=='train'){timer-=h;if(timer<=0){timer=0;const k=me.hp/me.max-him.hp/him.max;endRound(k>=0?me:him,k>=0?him:me,{})}}else for(const p of[me,him]){if(free(p)&&p.st!=='guard'&&other(p).st!=='move')p.hp=p.max;p.ki=Math.min(KI_MAX,p.ki+h*40)}}
   else if(phase==='finish'){const w=me.st==='dizzy'?him:me,q=a.cmd||me.buf;if(w===me&&q&&(q.id[0]==='s'||q.id==='H'))w.fin=true;me.buf=null;const go=w===me?w.fin:pt>1.3;if(w===me){b=idle;if(window.BOT&&pt>.6)a={dir:0,cmd:{id:'sp1'}}}else{b={dir:0};a=idle}
    if((go||window.BOT&&w===me&&pt>.6)&&(free(w)||w.st==='move'||w.st==='land')&&!scene_){fin.hidden=true;startScene(w,'finish')}else if(!scene_&&pt>3.6){endRound(w,other(w),{})}if(a.cmd)a=idle}
   else a=b=idle;
   if(!scene_){control(me,a,h);control(him,b,h)}
   if(scene_)stepScene(h*60);
   stepF(me,h,t);stepF(him,h,t);stepShots(h);
   const gap=him.x-me.x,thr=p=>p.mv&&(p.mv.through||p.mv.gone)||down_(p)||p.st==='scene'||p.st==='bdash';if(Math.abs(gap)<560&&me.y>-560&&him.y>-560&&!thr(me)&&!thr(him)){const s=(560-Math.abs(gap))/2*(gap<0?-1:1)*Math.min(1,h*34);me.x=cl(me.x-s,-ARENA,ARENA);him.x=cl(him.x+s,-ARENA,ARENA)}
   if(hs>0||cine)break}
  if(phase==='intro'&&pt>(round===1&&mode!=='train'?1.35:.9)){phase='fight';pt=0;for(const p of[me,him])if(p.st==='intro')setSt(p,'idle','stand',6);pop(big,'Fight!',650);SND.drum()}
  if(phase==='ko'&&!scene_){const W=me.hp<=0?him:him.hp<=0?me:wonBy;if(pt>1.4&&free(W)&&W.y===0){setSt(W,'win',W.c.saya?'noto':'win',10)}if(pt>3.1){if(mode==='train'){newRound(true);me.wins=him.wins=0;UI.marks()}else if(me.wins>1||him.wins>1)result();else{round++;newRound(false)}}}
  return d};
 // ── the bars, only when they change ──
 let lastClock='';const bars=dt=>{for(const [p,s] of[[me,LS],[him,RS]]){const k=Math.max(0,p.hp/p.max);if(other(p).combo<1||p.hp<=0)s.show+=(k-s.show)*Math.min(1,dt*5);s.show=Math.max(k,s.show);bar_(s,'n',s.now,k);bar_(s,'l',s.lag,s.show);bar_(s,'g',s.gd,p.gd/100);for(let i=0;i<3;i++)bar_(s,'k'+i,s.ki[i],cl(p.ki/100-i));const f=p.ki>=200;if(s.v.f!==f){s.v.f=f;s.kiB.classList.toggle('full',f)}}const c=mode==='train'?'∞':String(Math.ceil(timer));if(c!==lastClock)clock.textContent=lastClock=c};
 // ── the picture ──
 let far=null,still_=false,Qk=1,slowMs=0,slowN=0,frN=0,frT=0;const base=()=>Math.min(devicePixelRatio||1,1.5);
 const fit=()=>{if(!opened)return;const d=base()*Qk;cv.width=innerWidth*d;cv.height=innerHeight*d;const e=Math.min(d,innerWidth<760?1.1:1.2);ov.width=innerWidth*e;ov.height=innerHeight*e;still_=false;if(far){gl.deleteTexture(far.t);gl.deleteFramebuffer(far.f)}far=null};addEventListener('resize',()=>fit());
 // slower than the screen for a while: fewer points, never a slower fight
 const keepUp=raw=>{if(raw>.2||phase==='pick')return;frN++;frT+=raw;if(frN>=50){const ms=frT/frN*1000;
  // three steps down, then judged once: if they changed nothing (a screen at 30 Hz), sharp again for good
  if(ms>21&&slowMs<1e9){if(Qk<=.56){if(ms>slowMs*.93){Qk=1;fit()}slowMs=1e9}else if(++slowN>=2){if(!slowMs)slowMs=ms;Qk*=.82;slowN=0;fit()}}else slowN=0;
  frN=frT=0}};
 const solid=(c)=>{const k=mk(4,4),g=k.getContext('2d');g.fillStyle=c;g.fillRect(0,0,4,4);return tex(k)};
 const paper=()=>{const c=mk(1024,640),g=c.getContext('2d');g.fillStyle='#eee4d2';g.fillRect(0,0,1024,640);const r=R(5);for(let i=0;i<5200;i++){g.fillStyle=r()<.5?'rgba(120,90,60,.05)':'rgba(255,255,255,.10)';g.fillRect(r()*1024,r()*640,1+r()*26,1)}const v=g.createRadialGradient(512,300,200,512,320,640);v.addColorStop(0,'rgba(90,50,30,0)');v.addColorStop(1,'rgba(90,50,30,.36)');g.fillStyle=v;g.fillRect(0,0,1024,640);return tex(c)};
 const sun=()=>{const c=mk(512,512),g=c.getContext('2d'),r=R(9);g.fillStyle='#c8132b';g.beginPath();for(let i=0;i<=120;i++){const a=i/120*TAU,q=232+4*Math.sin(a*5)+r()*7;g.lineTo(256+Math.cos(a)*q,256+Math.sin(a)*q)}g.fill();g.globalCompositeOperation='destination-out';for(let i=0;i<70;i++){g.globalAlpha=.10+r()*.16;g.fillRect(0,r()*512,512,1+r()*3)}return tex(c)};
 const backdrop=(W,H)=>{if(!far)far={t:gl.createTexture(),f:gl.createFramebuffer()};gl.bindTexture(gl.TEXTURE_2D,far.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [k,v] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,far.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,far.t,0);
  gl.viewport(0,0,W,H);const tall=H>W*1.1,cov=Math.max(W/1536,H/1024)*1.5;draw(X.sky,[cov,0,-W*.04-240*cov,0,cov,-370*cov],1536,1024,4);const mr=Math.min(H*.37,W*.42),mx=W/2,my=tall?H*.33:H*.40;far.moon=[mx,my,mr];draw(X.halo,[mr*3.4/256,0,mx-mr*1.7,0,mr*3.4/256,my-mr*1.7],256,256,0,{far:.001});draw(X.moon,[mr*2.1/640,0,mx-mr*1.05,0,mr*2.1/640,my-mr*1.05],640,640,0,{far:.001});gl.bindFramebuffer(gl.FRAMEBUFFER,null)};
 const picture=(t,dt,d)=>{const W=cv.width,H=cv.height,q=H/810,tall=H>W*1.1,wide=scene_&&(scene_.name==='shiro'||scene_.name==='ronin');
  const gap=Math.abs(him.x-me.x),hi=Math.max(0,-Math.min(me.y,him.y)-120),pick=phase==='pick';let v=Math.min(H/(2250+hi*1.12),W/(gap+(tall?1250:1650)+hi*.3));v=Math.max(v,W/7600);let tx=(me.x+him.x)/2,z=1+cam.punch*.075;if(cine){z=1.55;tx=cine.p.x+cine.p.f*160}else if(scene_&&scene_.name!=='finish')z*=wide?1.02:hi>700?1:1.1;if(pick){v=Math.min(H/2750,W/(tall?2050:3400));tx=0}
  const k=Math.min(1,dt*(cine?12:phase==='fight'&&!scene_&&hi<200?7:13));cam.v+=(v*z-cam.v)*k;cam.x+=(tx-cam.x)*k;const V=cam.v,lim=Math.max(0,ARENA+520-W/2/V);cam.x=cl(cam.x,-lim,lim);
  const gy=H*(pick?(tall?.56:.62):tall?.68:.87)+(cine?H*.10:0)+hi*V*.07,sx=Math.sin(t*71)*shk*q*.8,sy=Math.cos(t*83)*shk*q*.8,view=[V,0,W/2-cam.x*V+sx,0,V,gy-F0*V+sy],par=-cam.x*V;
  CLIP=[2/W,0,-1,0,-2/H,1];gl.useProgram(pr);gl.uniform1f(U.t,t%3000);gl.uniform1f(U.wind,wind);gl.uniform1f(U.gust,0);gl.uniform1f(U.N,1);if(!far){far=null;backdrop(W,H)}gl.viewport(0,0,W,H);
  if(inkT<.99){draw(far.t,[1.06,0,-W*.03+par*.03,0,-1.03,H*1.015],W,H,0,{far:.001});
   const ms=Math.max(W*1.25,H*1.5)/1536;draw(X.mountains,[ms,0,W/2-768*ms+par*.10,0,ms,gy-680*ms],1536,1024,0,{far:.9});draw(X.sky,[1,0,-W*.3+par*.2,0,1,gy-170*q],W*1.6,200*q,5,{al:.55,far:.6});
   const ts=Math.max(W,H*1.25)/1536;draw(X.tree,[ts,0,W-1240*ts+par*.3,0,ts,-300*ts],1536,1024,1,{m:P.tree})}
  if(dim>.01&&inkT<.99)draw(X.dark,[W/4,0,0,0,H/4,0],4,4,0,{al:dim,far:.001});
  if(inkT>.01){gl.uniform1f(U.N,0);draw(X.paper,[W/1024,0,0,0,H/640,0],1024,640,0,{al:inkT,far:.001});const r=Math.min(H*.36,W*.4);draw(X.sun,[r/256,0,W/2-r+par*.04,0,r/256,H*(tall?.33:.42)-r],512,512,0,{al:inkT,far:.001});gl.uniform1f(U.N,1)}
  const gw=976,gs=Math.max(1.35*q,(H-gy)/132),k0=Math.floor((-W/2-par)/(gw*gs))-1;if(inkT<.99)for(let i=k0;i<k0+Math.ceil(W/(gw*gs))+4;i++){const x=W/2+par+(i-.42)*gw*gs+sx,o=((i%2)+2)%2;draw(X.ground,[o?-gs:gs,0,o?x+gw*gs:x,0,gs,gy-88*gs+sy],990,235,2,{m:P.ground,al:1-Math.max(inkT,dim*.55)})}
  if(inkT>.01)draw(X.dark,[W/4,0,0,0,H/4,gy+6*q+sy],4,4,0,{al:inkT,far:.001});
  // shadows, then the two of them
  if(inkT<.5)for(const p of[me,him])if(p.on){const h=cl(1+p.y/1900),w=620*p.c.size*(.6+.4*h);draw(X.shade,mul(view,[w/128,0,p.x-w/2,0,.5,F0-34]),128,128,0,{al:.62*h,far:.001})}
  nT=mix(.36,0,Math.max(inkT,0));const order=me.st==='move'||scene_&&scene_.p===me?[him,me]:[me,him];
  for(const p of order){const S1_=p.c.size,Mf=[-p.f*S1_,0,p.x+p.f*555*S1_,0,S1_,F0*(1-S1_)+p.y],o=p.body;setBones(o,p.b);simBody(o,p.b,t,Math.max(1e-4,d),wind,(p.x-(p.px===undefined?p.x:p.px))*p.f/S1_,(p.y-(p.py||0))/S1_);p.px=p.x;p.py=p.y;skinBody(o);
   if(p.gT>0&&d){const g=p.pool&&p.pool.length?p.pool.pop():new Float32Array(o.out.length);g.set(o.out);const l=p.ghosts[p.ghosts.length-1];if(!l||clk-l.t>.022)p.ghosts.push({g,M:Mf,fl:o.flip.slice?o.flip.slice():o.flip,t:clk});else(p.pool=p.pool||[]).push(g)}
   while(p.ghosts.length&&clk-p.ghosts[0].t>.2)(p.pool=p.pool||[]).push(p.ghosts.shift().g);
   const rgb=p.c.glow.split(',').map(n=>n/255),fl=o.flip;for(const g of p.ghosts){o.flip=g.fl;drawBody(o,mul(view,g.M),g.g,.34*(1-(clk-g.t)/.2),inkT>.5?[.78,.07,.17,1]:[...rgb,.7])}o.flip=fl;
   if(p.on){const f=p.flash||0;drawBody(o,mul(view,Mf),o.out,1,inkT>.05?[.045,.03,.06,inkT]:f>.02?[1,.94,.96,f*.75]:p.inv>0&&p.st==='rise'?[1,1,1,.18+.12*Math.sin(t*40)]:cine&&cine.p===p?[...rgb,.12]:[0,0,0,0])}}
  nT=1;over(t,dt,W,H,view,q)};
 // over them: trails, waves, sparks, petals
 const over=(t,dt,W,H,view,q)=>{const e=ov.width/W;o2.setTransform(1,0,0,1,0,0);o2.clearRect(0,0,ov.width,ov.height);const on=()=>o2.setTransform(view[0]*e,0,0,view[4]*e,view[2]*e,view[5]*e);on();
  for(const p of[me,him]){const T=p.trail,I=inkT>.5,c=[[.06,I?'200,16,40':p.c.glow,.22],[.36,I?'200,16,40':p.c.glow,.34],[.66,I?'220,60,70':p.c.core,.4],[.88,'255,255,255',.85]];for(const [k0,cc,z] of c)for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i];if(!a||!b||!b.j)continue;const ag=(clk-b.t)/.15,al=cl((b.sp-2400)/5000)*Math.pow(1-ag,1.4);if(al<.02)continue;const k=lerp(k0,1,ag*.8),r=1-k;o2.fillStyle=`rgba(${cc},${(al*z).toFixed(3)})`;o2.beginPath();o2.moveTo(a.a[0]*r+a.p[0]*k,a.a[1]*r+a.p[1]*k);o2.lineTo(a.p[0],a.p[1]);o2.lineTo(b.p[0],b.p[1]);o2.lineTo(b.a[0]*r+b.p[0]*k,b.a[1]*r+b.p[1]*k);o2.fill()}
   if(p.mv&&p.mv.counter&&p.s>p.mv.counter[0]&&p.s<p.mv.counter[1]||p.st==='parry'&&p.stT<(p.held?99:11)){o2.strokeStyle=`rgba(${p.c.glow},.75)`;o2.lineWidth=9;o2.beginPath();o2.arc(p.x+p.f*70,F0-780,560+16*Math.sin(t*22),p.f>0?-.95:Math.PI-.95,p.f>0?.95:Math.PI+.95);o2.stroke()}}
  for(const s of shots)if(s.t<9){const c=s.own.c.glow,k=Math.min(1,s.t*9);if(s.kind==='wave'){o2.save();o2.translate(s.x,F0-740);o2.scale(s.f*(.92+.06*Math.sin(t*40)),1);for(const [w,cc,x] of[[250,`rgba(${c},.26)`,-70],[180,`rgba(${c},.55)`,-26],[88,'rgba(255,255,255,.96)',0]]){o2.fillStyle=cc;o2.beginPath();o2.moveTo(x-150,-430*k);o2.quadraticCurveTo(x+w+90,0,x-150,430*k);o2.quadraticCurveTo(x+90-w*.35,0,x-150,-430*k);o2.fill()}o2.restore();if(Math.random()<dt*40)spk(s.x-s.f*90,F0-740+rnd(-300,300),1,300,'petal',60,200)}
   else{for(let i=0;i<6;i++){const x=s.x-s.f*i*72,h=(330-i*42)*(.75+.25*Math.sin(t*37+i*2))*k;o2.fillStyle=i%2?`rgba(${c},.7)`:'rgba(255,214,150,.9)';o2.beginPath();o2.moveTo(x-46,F0+8);o2.lineTo(x+s.f*36,F0-h);o2.lineTo(x+40,F0+8);o2.fill()}}}
  for(const s of traps){const c=s.own.c.glow,g=s.t<.72,k=g?s.t/.72:1-(s.t-.72)/.38;o2.strokeStyle=`rgba(${c},${g?.4+.5*k:k})`;o2.lineWidth=g?7:16;o2.beginPath();o2.ellipse(s.x,F0,g?330-60*k:340,g?52:60,0,0,TAU);o2.stroke();for(let i=0;i<(g?9:26);i++){const a=t*(g?5:13)+i*TAU/(g?9:26)*3,h=g?60+40*Math.sin(a*2+i):i/26*1700,r=g?300-60*k:110+h*.17;o2.globalAlpha=g?.9:cl(k*1.5);const x=s.x+Math.cos(a)*r,y=F0-h+Math.sin(a)*r*.16,z=g?26:40;o2.drawImage(PET[i%4],x-z,y-z*.75,z*2,z*1.5)}o2.globalAlpha=1}
  for(const s of fx){const k=1-s.a/s.l;
   if(s.c==='line'){const L_=1150*s.k*(1-Math.pow(1-cl(s.a/.07),3)),w=30*Math.min(2.2,s.k)*k*k;o2.save();o2.translate(s.x,s.y);o2.rotate(s.an);for(const [m,cc] of[[2.4,`rgba(${s.rgb},${.42*k})`],[1,s.rgb==='211,18,43'?`rgba(211,18,43,${Math.min(1,k*2)})`:`rgba(255,255,255,${k})`]]){o2.fillStyle=cc;o2.beginPath();o2.moveTo(-L_/2,0);o2.quadraticCurveTo(0,-w*m,L_/2,0);o2.quadraticCurveTo(0,w*m,-L_/2,0);o2.fill()}o2.restore();continue}
   if(s.c==='ring'){const r=s.r*(1-Math.pow(k,3));o2.strokeStyle=`rgba(${s.rgb},${k*.9})`;o2.lineWidth=2+34*k*k;o2.beginPath();o2.ellipse(s.x,s.y,r,r*s.flat,0,0,TAU);o2.stroke();continue}
   if(s.c==='crack'){o2.strokeStyle=`rgba(${s.rgb},${k})`;o2.lineWidth=16*k;const L_=s.k*(1-Math.pow(1-cl(s.a/.12),3));o2.beginPath();o2.moveTo(s.x,s.y);o2.lineTo(s.x+Math.cos(s.an)*L_*.5+30,s.y+Math.sin(s.an)*L_*.12);o2.lineTo(s.x+Math.cos(s.an)*L_,s.y+Math.sin(s.an)*L_*.2);o2.stroke();continue}
   if(s.c==='moon'){const r=760*(1-Math.pow(k,4)*.4);o2.save();o2.translate(s.x-s.f*160,s.y+190);o2.scale(s.f,1);for(const [i,cc] of[[1,`rgba(${s.rgb},${.4*k})`],[.55,`rgba(255,255,255,${.9*k})`]]){o2.fillStyle=cc;o2.beginPath();o2.arc(0,0,r,-1.65,1.15);o2.arc(-170*i,30*i,r-60*i*k,1.05,-1.6,true);o2.fill()}o2.restore();continue}
   const h=hs>0||cine?dt*.12:dt;s.vy+=s.g*h;s.vx*=Math.exp(-h*2.4);s.vy*=Math.exp(-h*1.4);s.x+=s.vx*h;s.y+=s.vy*h;if(s.y>F0&&s.c!=='dust'){s.y=F0;s.vy*=-.3}
   if(s.c==='hot'){o2.strokeStyle=`rgba(255,${200+40*k|0},${120+120*k|0},${k})`;o2.lineWidth=s.w*1.2;o2.beginPath();o2.moveTo(s.x,s.y);o2.lineTo(s.x-s.vx*.03,s.y-s.vy*.03);o2.stroke()}
   else if(s.c==='petal'){const z=s.w*4.4;o2.globalAlpha=Math.min(1,k*1.6);const a=s.a*9+s.w,co=Math.cos(a),si=Math.sin(a);o2.setTransform(view[0]*e*co,view[4]*e*si,-view[0]*e*si,view[4]*e*co,(view[2]+s.x*view[0])*e,(view[5]+s.y*view[4])*e);o2.drawImage(PET[s.w%4|0],-z,-z*.75,2*z,1.5*z);on();o2.globalAlpha=1}
   else if(s.c==='ink'){o2.fillStyle=`rgba(200,16,40,${k})`;o2.beginPath();o2.arc(s.x,s.y,s.w*2.2*k+2,0,TAU);o2.fill()}
   else{const r=s.w*(10+28*(1-k));o2.globalAlpha=.36*k;o2.drawImage(PUFF,s.x-r,s.y-r*.7,2*r,1.4*r);o2.globalAlpha=1}}
  const w2=ov.width,h2=ov.height,n=innerWidth<760?22:40;for(let i=0;i<n;i++){const s=petals[i];s.x-=dt*(.03+s.v*.03)*s.z*1.6*H/W;s.y+=dt*(.03+s.v*.03)*s.z;if(s.x<-.03||s.y>1.03){s.y=s.y>1.03?-.03:Math.random()*.7;s.x=s.x<-.03?1.03:Math.random()*1.2}const z=(5+s.z*6)*h2/810*.85,a=t*(.6+s.v)+s.p,f=.3+.7*Math.abs(Math.sin(t*1.5+s.p)),c=Math.cos(a),n_=Math.sin(a);o2.setTransform(c,n_,-n_*f,c*f,s.x*w2,s.y*h2);o2.globalAlpha=1-dim*.6;o2.drawImage(PET[s.c],-z,-z*.75,z*2,z*1.5)}
  o2.globalAlpha=1;o2.setTransform(1,0,0,1,0,0);if(wash_>.012){o2.fillStyle=`rgba(${washRGB},${wash_})`;o2.fillRect(0,0,w2,h2)}
  if(cine){const k=Math.min(1,cine.t*9)*Math.min(1,(.8-cine.t)*8),c=cine.p.c.glow;o2.save();o2.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const y=((i*.137+cine.t*(1.2+i%5*.3))%1)*h2;o2.fillStyle=`rgba(${c},${.05+.10*(i%3)/2*k})`;o2.fillRect(0,y,w2,h2*(.002+.006*(i%4)))}o2.restore()}};
 // ── loading: the fighters' pictures, one after the other ──
 const IMGS={};let ready=null;const prep=()=>ready||(ready=(async()=>{
  for(const id of IDS){const i=new Image;i.src=SKINS[id];await i.decode();IMGS[id]=i;const C=CH[id],W=WEAPONS[C.weapon];looks[id]=makeLook({places:SHEET_P,image:i,meta:PMETA,blade:{...W.blade,x:W.blade.x-8},hat:C.hat,mane:C.mane,saya:C.saya,noHilt:C.noHilt,weapon:W.draw});buildFighter(id);await new Promise(r=>setTimeout(r,8))}
  const c0=[cv.width,cv.height];gl.uniform4fv(U.B,boughs.flatMap(q=>q.B));gl.uniform1fv(U.Ba,boughs.map(()=>0));
  const N=640,s=N/2/78;cv.width=cv.height=N;gl.viewport(0,0,N,N);CLIP=[2/N,0,-1,0,-2/N,1];gl.useProgram(pr);gl.uniform1f(U.N,1);gl.uniform1f(U.t,20);draw(X.sky,[s,0,N/2-190*s,0,s,N/2-300*s],1536,1024,4);const c=mk(N,N),g=c.getContext('2d');g.beginPath();g.arc(N/2,N/2,N/2*74/78,0,TAU);g.clip();g.drawImage(cv,0,0);X.moon=tex(c);[cv.width,cv.height]=c0;
  const rad=(n,a,b)=>{const c=mk(n,n),g=c.getContext('2d'),q=g.createRadialGradient(n/2,n/2,n*.16,n/2,n/2,n/2);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,n,n);return tex(c)};X.halo=rad(256,'rgba(255,170,205,.6)','rgba(255,150,195,0)');X.shade=rad(128,'rgba(8,3,14,.9)','rgba(8,3,14,0)');X.dark=solid('#0d0714');X.paper=paper();X.sun=sun()})());
 return{k:'決',title:'Le duel de profil',short:'Le jeu de combat : quatre combattants, combos, techniques et coups finaux.',own:true,
 enter(){night=1;nT=1;document.body.className='side fighting';root.hidden=false;opened=true;Qk=1;hud.hidden=pad.hidden=fin.hidden=panel.hidden=tips.hidden=true;pickE.hidden=false;pickE.innerHTML='<h2>Loading…</h2>';return prep().then(()=>{if(!opened)return;fit();toPick()})},
 leave(){opened=false;paused=false;phase='off';root.hidden=true;for(const k in held)held[k]=false;dispatchEvent(new Event('resize'))},
 playing:()=>phase!=='pick'&&phase!=='over'&&!paused,
 esc(){if(phase==='pick'){if(turn){turn=0;showPick();return true}return false}if(phase==='off'||phase==='over'&&typeof tell==='function')return false;pause();return true},
 key(c,d){const a=KEYS[c];if(c==='KeyP'&&d)return pause();if(!a)return;if(phase==='pick'&&d){if(a==='left'||a==='right'){const i=(IDS.indexOf(turn?foe:mine)+(a==='left'?3:1))%4;if(turn)foe=IDS[i];else mine=IDS[i];pose2(turn);showPick()}return}onKey(a,d)},
 state:()=>me&&({phase,round,me:me.hp,him:him.hp,ki:me.ki,ki2:him.ki,mx:me.x,hx:him.x,my:me.y,hy:him.y,a:me.st+':'+(me.mv?me.mv.key:me.po),b:him.st+':'+(him.mv?him.mv.key:him.po),combo:me.combo,wins:[me.wins,him.wins],scene:scene_&&scene_.name,Qk}),
 api:{start(a,b,l=1,m='vs'){mine=a;foe=b;level=l;mode=m;begin4()},get me(){return me},get him(){return him},set phase(v){phase=v},startScene,get cam(){return cam},shotPose(p,k,s){p.po='';p.st='x';p.mv=null;p.anim=p.c.po[k]||p.c.mv[k].anim;p.s=s;p.bt=99;p.lastRx=0;p.f_=1},get fx(){return fx},draw:t=>GAMES.profil.scene(t,1/60),tick:t=>update(1/60,t),tickAt:(d,t)=>update(d,t)},
 scene(t,dt){if(phase==='off'||!me||!looks[me.id]){gl.clearColor(.05,.03,.08,1);gl.clear(gl.COLOR_BUFFER_BIT);return}if(paused&&still_&&!window.HOLD)return;still_=paused;wind=.7+.2*Math.sin(t*.4);const go=!paused&&!document.hidden&&!window.HOLD,d=go?update(dt,t):0;if(!me.b||!him.b){stepF(me,1e-4,t);stepF(him,1e-4,t)}if(window.HOLD){for(const p of[me,him]){posed(p,t,p.q);p.b=fkSam(p.q,t)}}picture(t,go?dt:0,d);if(phase!=='pick')bars(dt);showTips();keepUp(tickRaw)},
 frame(){}}})();

}

const G=GAMES.profil;let lastN=0;
const tick=n=>{requestAnimationFrame(tick);const t=n/1000,dt=Math.min(.04,t-lastN||.016);tickRaw=t-lastN;lastN=t;if(!document.hidden)G.scene(t,dt)};
document.getElementById('back').onclick=()=>{if(!(G.playing()&&G.esc()))tell('leave')};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Escape'){if(!G.esc())tell('leave');return}
 if(/^(Arrow|Space)/.test(e.code)&&!(e.code==='Space'&&e.target.tagName==='BUTTON'&&!G.playing()))e.preventDefault();audio();if(!e.repeat)G.key(e.code,true)});
addEventListener('keyup',e=>G.key(e.code,false));addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('pointerdown',audio);
cv.addEventListener('webglcontextlost',()=>tell('fail'));
window.FIGHT=G.api;window.DUEL=()=>G.state();
(async()=>{const I={};await Promise.all(Object.keys(IMG).map(async k=>{const i=new Image();i.src=IMG[k];await i.decode();I[k]=i;X[k]=tex(i)}));
 const pk=(r,g,b)=>cl((r-g-40)/70)*cl((b-g+10)/40),gr=(r,g,b)=>cl((g-b-12)/40)*cl((g-r+34)/30);
 P.tree=mask(I.tree,pk);P.ground=mask(I.ground,gr);await G.enter();requestAnimationFrame(tick);up=true;tell('ready')})().catch(e=>{console.error(e);tell('fail')});
})();
