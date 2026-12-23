s=open('a_paint.js',encoding='utf8').read()
i=s.index(' const P=o.P||RKP;g.save();g.beginPath();for(const [t] of F)');j=s.index('const RKP=')
s=s[:i]+r''' // worked out pixel by pixel: chipped edges, cracks, strata, worn light edges, lichen, moss on what faces the sky
 const P=o.P||RKP,x0=cx-rx*1.12,y0=cy-ry*1.15,sd=seed*7.3,k=26/Math.sqrt(rx*ry),T=F.map(([t,N])=>{const q=t.map(v=>[v[0]*rx,v[1]*ry]),d=(q[1][1]-q[2][1])*(q[0][0]-q[2][0])+(q[2][0]-q[1][0])*(q[0][1]-q[2][1])||1e-6;return{q,d,N,z:N[0]*LT[0]+N[1]*LT[1]+N[2]*LT[2],m:NT[(seed*31+(N[0]*99|0)*7)&65535]}});
 const hit=(x,y)=>{for(const f of T){const q=f.q,a=((q[1][1]-q[2][1])*(x-q[2][0])+(q[2][0]-q[1][0])*(y-q[2][1]))/f.d,b=((q[2][1]-q[0][1])*(x-q[2][0])+(q[0][0]-q[2][0])*(y-q[2][1]))/f.d;if(a>=-.004&&b>=-.004&&a+b<=1.004)return f}return null};
 const H=(x,y)=>rid(x*.05*k+y*.018*k+sd,y*.085*k-x*.02*k,4)*1.1+fbm(x*.17*k,y*.17*k+sd,4)*.75;
 const tmp=mk(rx*2.24*S*1.0|0,ry*2.3*S|0),tg=tmp.getContext('2d');tg.scale(S,S);pix2(tg,0,0,rx*2.24,ry*2.3,(X,Y)=>{const x=X-rx*1.12,y=Y-ry*1.15,wx=(fbm(x*.09*k+sd,y*.09*k,4)-.5)*rx*.17,wy=(fbm(x*.09*k,y*.09*k+sd+5,4)-.5)*ry*.17;const f=hit(x+wx,y+wy);if(!f)return null;
  const h=H(x,y),e=1.3/k;let l=.35+f.z*.44+(f.m-.5)*.07+((H(x+e,y)-h)*.8+(H(x,y+e)-h)*1.0)*.75;
  const up=hit(x+wx+LT[0]*rx*.045,y+wy+LT[1]*ry*.06),dn=hit(x+wx-LT[0]*rx*.04,y+wy-LT[1]*ry*.05);if(!up||f.z>up.z+.12)l+=.13;if(dn&&dn.z>f.z+.2)l-=.05;
  // the cracks
  const c1=Math.abs(fbm(x*.045*k+sd,y*.03*k+x*.012*k+3,4)-.5);l-=sm(.016,0,c1)*.3;l+=sm(.016,.024,c1)*sm(.04,.026,c1)*.1;
  let q=ramp(P,l);q=mc(q,l>.5?[255,226,190]:[62,66,120],.1);q=mc(q,[70,96,58],sm(.35,.95,y/ry)*.3);
  if(o.moss!==0){const li=fbm(x*.13*k+sd+20,y*.13*k,3);q=mc(q,mc([120,124,96],[222,222,186],cl(l*1.2)),sm(.64,.68,li)*.5);const mo=-f.N[1]*.75+(fbm(x*.07*k+sd,y*.1*k+7,4)-.5)*1.7-.2;if(mo>0){const t=(vn(x*.9,y*.9)-.5)*.25+(fbm(x*.2,y*.25,2)-.5)*.3;q=mc(q,ramp(GRP,l*.72+.08+t+sm(.16,0,mo)*.12),sm(0,.07,mo)*.96)}else l-=0}
  return[q[0],q[1],q[2],1]});gouache(tmp,rx>40?2:1);g.save();g.imageSmoothingQuality='high';g.drawImage(tmp,x0,y0,rx*2.24,ry*2.3);g.restore()};
'''+s[j:]
s=s.replace("F.push([[a,b,c],N])","F.push([[a,b,c],N])").replace("const q=Math.sqrt(1-z*z)","const q=Math.sqrt(1-z*z)")
s=s.replace("k=.86+r()*.2;V.push([q*Math.cos(a)*k,z*k*(z>0?.8:1),q*Math.sin(a)*k])","k=.84+r()*.2,b=v=>Math.sign(v)*Math.pow(Math.abs(v),.72);V.push([b(q*Math.cos(a))*k,b(z)*k*(z>0?.8:1),q*Math.sin(a)*k])").replace("o.n||26","o.n||20")
s=s.replace("['#1c1b2b','#34324a','#585770','#8a8494','#c0b3ac','#f0dfc6']","['#1d1b2c','#37344c','#5c5a72','#8f8896','#c8baaf','#f6e6cc']")
open('a_paint.js','w',encoding='utf8',newline='\n').write(s)
s=open('c_near.js',encoding='utf8').read()
i=s.index("// a trunk, a bough or a root");j=s.index("const TRUNK=")
s=s[:i]+r'''// a trunk, a bough or a root along the line P, W wide: strands twisted together, covered with plates of bark
const bark=(g,P,W,seed,o={})=>{const C=spline(P,18),n=C.length,sd=seed*3.7,len=[0];for(let i=1;i<n;i++)len.push(len[i-1]+Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]));const LL=len[n-1],wm=Math.max(...W);
 const wd=t=>{const q=t*(W.length-1),k=Math.min(W.length-2,q|0);return mix(W[k],W[k+1],q-k)/2};let q0=1;const at=s=>{while(q0<n-1&&len[q0]<s)q0++;while(q0>1&&len[q0-1]>s)q0--;const f=cl((s-len[q0-1])/((len[q0]-len[q0-1])||1));return[mix(C[q0-1][0],C[q0][0],f),mix(C[q0-1][1],C[q0][1],f)]};
 const xs=C.map(p=>p[0]),ys=C.map(p=>p[1]),bx=Math.max(-20,Math.min(...xs)-wm*.7)|0,by=Math.max(-20,Math.min(...ys)-wm*.7)|0,ex=Math.min(BW+20,Math.max(...xs)+wm*.7),ey=Math.min(BH+20,Math.max(...ys)+wm*.7),IW=(ex-bx)*S|0,IH=(ey-by)*S|0;if(IW<2||IH<2)return;const c=mk(IW,IH),cg=c.getContext('2d'),im=cg.createImageData(IW,IH),D=im.data;
 const lanes=Math.max(3,(o.lanes||wm/19)),strand=o.str||Math.max(2,Math.min(5.5,wm/42));let sv=0;const st=.45/S;let ps=0;
 const Hf=(u,v)=>{const w=(fbm(u*1.3+sd,v*.16,3)-.5)*2.6;const a=(u*strand*.5+w+(o.tw||.1)*v*.16)*Math.PI,str=1-Math.pow(Math.abs(Math.cos(a)),1.7);
   const uu=u*lanes*.5+w*1.2+(fbm(u*5+sd,v*.9,3)-.5)*1.1,vv=v*.55+(vn(Math.floor(uu)*3.3+sd,1)*9);const I=Math.floor(uu),J=Math.floor(vv);let A=9,B=9,id=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const k=(I+p&255)|(J+q&255)<<8,dx=I+p+.15+NT[k]*.7-uu,dy=J+q+NT[(k+77)&65535]-vv,d=dx*dx+dy*dy;if(d<A){B=A;A=d;id=k}else if(d<B)B=d}const e=Math.sqrt(B)-Math.sqrt(A);return[str*1.5+sm(0,.3,e)*.62+(rid(uu*1.6,vv*3.2,3)-.5)*.42,e,NT[(id*7+3)&65535],str]};
 for(let s=0;s<LL;s+=st){const t=s/LL,w0=wd(t),p=at(s),a=at(Math.max(0,s-14)),b=at(Math.min(LL,s+14)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;sv+=(s-ps)/Math.max(3,w0*2/lanes);ps=s;const w1=w0*(1+(fbm(sv*.35,seed,3)-.5)*.2+(vn(sv*1.5,seed)-.5)*.07),w2=w0*(1+(fbm(sv*.35,seed+9,3)-.5)*.2+(vn(sv*1.5,seed+5)-.5)*.07);const du=.8/S/Math.max(2,w0);
  for(let u=-1;u<=1;u+=du){const o_=u>0?w1:w2,x=p[0]+nx*u*o_,y=p[1]+ny*u*o_,X=(x-bx)*S|0,Y=(y-by)*S|0;if(X<0||Y<0||X>=IW-1||Y>=IH-1)continue;const h=Hf(u,sv),e=.05*8/lanes,hu=(Hf(u+e,sv)[0]-h[0]),hv=(Hf(u,sv+.12)[0]-h[0]);
   const N=nx*LT[0]+ny*LT[1],Tn=-ny*LT[0]+nx*LT[1];let L=.36+u*N*.33+Math.sqrt(1-u*u*.98)*.1-hu*N*.52-hv*Tn*.5+(h[2]-.5)*.1+(h[3]-.6)*.16;L-=sm(.1,0,h[1])*.17;L-=(o.sh?o.sh(x,y):0);let q=ramp(BKP,L);const cool=sm(.42,.15,L);q=mc(q,[54,50,96],cool*.35);
   if(o.moss){const m=u*N*.5+(fbm(x*.017+sd,y*.013,4)-.5)*2.3+(vn(x*.3,y*.3)-.5)*.3-(o.mt===undefined?.22:o.mt);if(m>0)q=mc(q,ramp(GRP,L*.85+.05+(vn(x*.8,y*.8)-.5)*.2),sm(0,.1,m)*.92)}
   for(const k of[0,4,IW*4,IW*4+4]){const K=(Y*IW+X)*4+k;D[K]=q[0];D[K+1]=q[1];D[K+2]=q[2];D[K+3]=255}}}
 cg.putImageData(im,0,0);gouache(c,wm>60?2:1);g.imageSmoothingQuality='high';g.drawImage(c,bx,by,IW/S,IH/S)};
'''+s[j:]
i=s.index("const paintTrunk=");j=s.index("const paintBough=")
s=s[:i]+r'''const paintTrunk=()=>{const[c,g]=layer();const sh=(x,y)=>.12*sm(230,60,y)*sm(900,1300,x);bark(g,[[1440,340],[1476,220],[1506,110],[1540,20],[1580,-70]],[150,116,96,82,70],71,{moss:1,mt:.4});bark(g,[[1330,170],[1272,50],[1226,-60]],[110,72,52],73);
 bark(g,TRUNK.P,TRUNK.W,61,{moss:1,mt:.34,tw:1.1,lanes:12,str:5.2,sh});bark(g,[[1475,560],[1424,650],[1340,692],[1236,716],[1160,734]],[190,130,78,36,9],63,{moss:1,mt:.2});bark(g,[[1520,600],[1470,700],[1392,744],[1300,790]],[190,130,70,14],65,{moss:1,mt:.2});return c};
// the boughs hanging from it: [line, widths, tone, seed, length of its twigs]; b: 1 behind the trunk's great bough, 0 in front
const BGH=[
 {b:1,p:[[1240,90],[1100,-2],[950,-30],[800,-40]],w:[44,26,16,6],t:1.15,s:3,q:78,m:26},{b:1,p:[[800,30],[660,-14],[500,-24],[360,-14]],w:[36,24,14,5],t:1.15,s:5,q:76,m:26},{b:1,p:[[420,96],[260,46],[120,24],[-20,30]],w:[24,16,10,4],t:1.0,s:7,q:72,m:26},{b:1,p:[[1530,150],[1450,20],[1390,-30]],w:[50,26,12],t:1.1,s:9,q:80,m:18},
 {b:1,p:[[1320,150],[1200,122],[1080,146],[960,194],[860,252]],w:[60,34,22,13,3],t:.4,s:11,q:60,m:20},{b:1,p:[[1420,250],[1270,204],[1170,216],[1080,254],[1016,312]],w:[56,28,17,9,2],t:.6,s:13,q:52,m:17},
 {b:1,p:[[1040,14],[900,72],[790,110],[690,158],[624,214]],w:[50,26,17,9,2],t:.35,s:17,q:56,m:19},{b:1,p:[[740,40],[610,108],[520,152],[440,212],[404,276]],w:[36,22,14,8,2],t:.55,s:19,q:54,m:18},{b:1,p:[[480,92],[370,146],[290,184],[226,244]],w:[26,16,9,2],t:.4,s:23,q:52,m:16},{b:1,p:[[280,112],[180,178],[116,216],[58,280]],w:[18,11,7,2],t:.6,s:29,q:48,m:15},
 {b:0,p:[[1130,10],[1000,-14],[860,0],[720,-6]],w:[16,12,8,3],t:.1,s:31,q:58,m:14},{b:0,p:[[640,58],[520,26],[400,30],[290,44]],w:[14,11,8,3],t:.1,s:37,q:56,m:14},{b:0,p:[[230,122],[130,92],[40,96],[-30,112]],w:[12,10,7,3],t:.2,s:41,q:54,m:12},{b:0,p:[[1536,170],[1490,120],[1430,96],[1372,110]],w:[22,14,9,3],t:.3,s:43,q:44,m:9},{b:0,p:[[1550,10],[1490,130],[1494,210],[1520,300]],w:[20,12,7,2],t:.5,s:47,q:42,m:10}];
// a bough: twigs that fork, blossom in sprays at their tips; between the sprays, the sky
'''+r'''const paintBough=o=>{const pd=150,X=o.p.map(a=>a[0]),Y=o.p.map(a=>a[1]),x0=Math.min(...X)-pd,x1=Math.max(...X)+pd,y0=-50,y1=Math.max(...Y)+pd,c=mk((x1-x0)*S|0,(y1-y0)*S|0),g=c.getContext('2d'),r=R(o.s);g.scale(S,S);g.translate(-x0,-y0);const L=spline(o.p,16),tw=[],sp=[];
 const grow=(b,a,l,w,d)=>{const e=[b[0]+Math.cos(a)*l,b[1]+Math.sin(a)*l],q=[mix(b[0],e[0],.5)+(r()-.5)*l*.22,mix(b[1],e[1],.5)+(r()-.7)*l*.2];tw.push([[b,q,e],w]);if(d){const k=2+(r()<.5);for(let i=0;i<k;i++)grow(i?e:q,a+(i-(k-1)/2)*.75+(r()-.5)*.5+.08,l*(.5+r()*.25),w*.6,d-1)}else{sp.push([e[0],e[1],1]);if(r()<.6)sp.push([q[0],q[1],.75])}};
 for(let i=0;i<o.m;i++){const t=.16+.84*(i+r()*.6)/o.m,b=L[Math.min(L.length-1,t*L.length|0)],sd_=i%2?1:-1;grow(b,Math.PI*(1-.27*sd_)+(sd_>0?-.0:0)-(sd_>0?.42:-.25)+(r()-.5)*.7,o.q*(.45+r()*.4)*(1.12-t*.3),4.6,1)}sp.push([L[L.length-1][0],L[L.length-1][1],1.1]);
 // the depths of the bough: loose dabs of deep pink, then the flowers in the shade
 const all=[];for(const [x,y,k] of sp){const q=o.q*.36*k;for(let i=0;i<26;i++){const a=r()*TAU,d=Math.pow(r(),.6)*q*1.12;g.fillStyle=tone(CHP,.1+r()*.26-o.t*.05);g.beginPath();g.ellipse(x+Math.cos(a)*d*1.15+4,y+Math.sin(a)*d*.9+6,2+r()*3.4,1.6+r()*2.2,r()*3,0,TAU);g.fill()}
  for(let i=0;i<5+q*.12;i++){const a=r()*TAU,d=Math.sqrt(r())*q;blossom(g,x+Math.cos(a)*d*1.1+3,y+Math.sin(a)*d*.85+5,7+r()*3.5,2.3+r()*.9+o.t*.3,r,.75+r()*.25)}
  const n=5+q*.27;for(let i=0;i<n;i++){const a=r()*TAU,d=Math.pow(r(),.62),dx=Math.cos(a)*d,dy=Math.sin(a)*d;all.push([x+dx*q*1.2,y+dy*q*.95,dx*LT[0]+dy*LT[1]])}}
 tw.sort((a,b)=>b[1]-a[1]);for(const [t,w] of tw){const s=spline(t,7);brush(g,s,w*1.7,tone(BKP,.06),1);brush(g,s.map(p=>[p[0]-w*.14,p[1]-w*.2]),w*.8,tone(BKP,.52),1)}bark(g,o.p,o.w,o.s,{lanes:4});
 all.sort((a,b)=>a[2]-b[2]);for(const [x,y,l] of all)blossom(g,x,y,7.6+r()*r()*6.5,o.t+.85-l*1.55+(r()-.5)*.9,r,.7+r()*.3);
 for(let i=0;i<sp.length*1.5;i++){const p=sp[r()*sp.length|0],a=r()*TAU,q=o.q*(.36+r()*.2);petal(g,p[0]+Math.cos(a)*q,p[1]+Math.sin(a)*q,2.6+r()*2,r()*6,.6,tone(CHP,.35+r()*.5))}
 return{c,x0,y0,w:c.width/S,h:c.height/S,px:o.p[0][0],py:o.p[0][1],ph:o.s,b:o.b?1:0}};
'''+s[s.index("// ── the sheet of paper"):]
s=s.replace("for(let i=0;i<30;i++){const x=120+i*13+r()*8,y=304+Math.sin(i*.5)*7+r()*14,h=14+r()*18;for(let k=0;k<4;k++)brush(g,[[x-3-k*2,y-h+k*h/4+4],[x,y-h+k*h/4],[x+3+k*2,y-h+k*h/4+4]],3,ink(.55+r()*.3))}","for(let i=0;i<26;i++){const x=130+Math.pow(r(),1.4)*330,y=296+(x-130)*.05+r()*34,h=26+r()*26;for(let k=0;k<7;k++){const w=2+k*h*.045;brush(g,[[x-w,y-h+k*h/7+5],[x,y-h+k*h/7],[x+w,y-h+k*h/7+5]],5,ink(.3+r()*.4))}}")
open('c_near.js','w',encoding='utf8',newline='\n').write(s)
s=open('b_far.js',encoding='utf8').read()
def r(a,b):
    global s
    assert a in s,a[:50]; s=s.replace(a,b)
r("const w=h*.23,","const w=h*(.24+r()*.09),")
r("d:Math.max(1.05,Math.min(2.1,s*.024)),n:1.5","d:Math.max(.9,Math.min(1.55,s*.017)),n:1.7")
r(" g.restore();const T=[];for(let i=0;i<34"," g.restore();haze(c,q=>{pix2(q,290,620,830,404,(x,y)=>{const h=(a,b)=>rid(a*.05+b*.012,b*.022,4)+fbm(a*.12,b*.09,3)*.6,l=(h(x,y)-h(x-2.4,y-2.4))*2.1,c1=Math.abs(fbm(x*.03+4,y*.014+x*.01,4)-.5),k=l-sm(.012,0,c1)*.5;return k>0?[255,232,204,cl(k*.6)]:[22,20,46,cl(-k*.75)]})});const T=[];for(let i=0;i<34")
open('b_far.js','w',encoding='utf8',newline='\n').write(s)
t=open('t_near.tail').read()
t=t.replace("pb(1);D(N_.sl.c);D(T);D(N_.kn.c);pb(0);","D(N_.sl.c);pb(1);D(T);D(N_.kn.c);pb(0);")
open('t_near.tail','w',newline='\n').write(t)
