// ── the gouache: what every painted layer is made with ──
const S=window.RES||1.25, LT=(()=>{const v=[-.55,-.68,.5],l=Math.hypot(...v);return v.map(a=>a/l)})();
const layer=(w=BW,h=BH)=>{const c=mk(w*S|0,h*S|0),g=c.getContext('2d');g.scale(S,S);return[c,g]};
const pix2=(g,x0,y0,w,h,fn,q=1)=>{const k=S*q,W=Math.ceil(w*k),H=Math.ceil(h*k);const c=pix(0,0,W,H,(x,y)=>fn(x0+x/k,y0+y/k));g.imageSmoothingQuality='high';g.drawImage(c,x0,y0,W/k,H/k);return c};
const T_={};const tone=(P,l)=>{const i=Math.round(cl(l)*28);const K=P.k||(P.k=[]);return K[i]||(K[i]=css(ramp(P,i/28)))};
// Kuwahara: turns fine noise into flat dabs of paint, keeping the edges
const gouache=(c,r)=>{const w=c.width,h=c.height,g=c.getContext('2d'),im=g.getImageData(0,0,w,h),d=im.data,W=w+1,n=W*(h+1),A=[0,1,2,3,4].map(()=>new Float64Array(n));
 for(let y=0;y<h;y++){const s=[0,0,0,0,0];for(let x=0;x<w;x++){const k=(y*w+x)*4,a=d[k+3]/255,R_=d[k]*a,G=d[k+1]*a,B=d[k+2]*a,L=R_*.3+G*.59+B*.11;s[0]+=R_;s[1]+=G;s[2]+=B;s[3]+=a;s[4]+=L*L;const p=(y+1)*W+x+1;for(let j=0;j<5;j++)A[j][p]=A[j][p-W]+s[j]}}
 const o=new Uint8ClampedArray(d.length);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(!d[k+3])continue;let bv=1e18,b=null;for(let q=0;q<4;q++){const x0=Math.max(0,q&1?x:x-r),x1=Math.min(w,(q&1?x+r:x)+1),y0=Math.max(0,q&2?y:y-r),y1=Math.min(h,(q&2?y+r:y)+1),m=(x1-x0)*(y1-y0),p=y1*W+x1,p2=y1*W+x0,p3=y0*W+x1,p4=y0*W+x0,f=j=>(A[j][p]-A[j][p2]-A[j][p3]+A[j][p4])/m;const a=f(0),e=f(1),c_=f(2),L=a*.3+e*.59+c_*.11,v=f(4)-L*L;if(v<bv){bv=v;b=[a,e,c_,f(3)]}}const a=b[3]||1;o[k]=b[0]/a;o[k+1]=b[1]/a;o[k+2]=b[2]/a;o[k+3]=d[k+3]}
 im.data.set(o);g.putImageData(im,0,0);return c};
// leaves and blossom seen from afar: round masses, each lit as a ball, made of dabs
const puff=(g,x,y,r,P,o={})=>{const rn=o.r,n=(o.n||1)*r*r*.16/((o.d||1.6)*(o.d||1.6))+10|0,fl=o.flat||.72,D=[];for(let i=0;i<n;i++){const a=rn()*TAU,q=Math.sqrt(rn())*(.92+rn()*.16),X=Math.cos(a)*q,Y=Math.sin(a)*q,Z=Math.sqrt(Math.max(0,1-q*q));D.push([x+X*r,y+Y*r*fl,X*LT[0]+Y*LT[1]+Z*LT[2]])}
 D.sort((a,b)=>a[2]-b[2]);for(const [a,b,l] of D){g.fillStyle=tone(P,.36+l*.5+(rn()-.5)*.16+(o.l||0));const s=(o.d||1.6)*(.7+rn()*.8);g.beginPath();g.ellipse(a,b,s*1.25,s*.85,rn()*3,0,TAU);g.fill()}};
const haze=(c,fn)=>{const g=c.getContext('2d');g.save();g.globalCompositeOperation='source-atop';fn(g);g.restore()};
const vgrad=(g,y0,y1,st)=>{const q=g.createLinearGradient(0,y0,0,y1);st.forEach(([t,c])=>q.addColorStop(t,c));return q};
// a stone: a solid with flat faces (the convex hull of points on an egg), lit from the upper left
const stone=(g,cx,cy,rx,ry,seed,o={})=>{const r=R(seed*97+5),V=[];for(let i=0;i<(o.n||20);i++){const z=r()*2-1,a=r()*TAU,q=Math.sqrt(1-z*z),k=.84+r()*.2,b=v=>Math.sign(v)*Math.pow(Math.abs(v),.72);V.push([b(q*Math.cos(a))*k,b(z)*k*(z>0?.8:1),q*Math.sin(a)*k])}
 const F=[];const n=V.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){const a=V[i],b=V[j],c=V[k],u=b.map((v,q)=>v-a[q]),w=c.map((v,q)=>v-a[q]);let N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...N)||1;N=N.map(v=>v/l);const d=N[0]*a[0]+N[1]*a[1]+N[2]*a[2];let p=0,m=0;for(let q=0;q<n;q++){if(q===i||q===j||q===k)continue;const e=N[0]*V[q][0]+N[1]*V[q][1]+N[2]*V[q][2]-d;e>1e-6?p++:m++}if(p&&m)continue;if(p)N=N.map(v=>-v);if(N[2]>0)F.push([[a,b,c],N])}
 // worked out pixel by pixel: chipped edges, cracks, strata, worn light edges, lichen, moss on what faces the sky
 const P=o.P||RKP,x0=cx-rx*1.12,y0=cy-ry*1.15,sd=seed*7.3,k=26/Math.sqrt(rx*ry),T=F.map(([t,N])=>{const q=t.map(v=>[v[0]*rx,v[1]*ry]),d=(q[1][1]-q[2][1])*(q[0][0]-q[2][0])+(q[2][0]-q[1][0])*(q[0][1]-q[2][1])||1e-6;return{q,d,N,z:N[0]*LT[0]+N[1]*LT[1]+N[2]*LT[2],m:NT[(seed*31+(N[0]*99|0)*7)&65535]}});
 const hit=(x,y)=>{for(const f of T){const q=f.q,a=((q[1][1]-q[2][1])*(x-q[2][0])+(q[2][0]-q[1][0])*(y-q[2][1]))/f.d,b=((q[2][1]-q[0][1])*(x-q[2][0])+(q[0][0]-q[2][0])*(y-q[2][1]))/f.d;if(a>=-.004&&b>=-.004&&a+b<=1.004)return f}return null};
 const H=(x,y)=>rid(x*.05*k+y*.018*k+sd,y*.085*k-x*.02*k,4)*1.1+fbm(x*.17*k,y*.17*k+sd,3)*.2;
 const tmp=mk(rx*2.24*S*1.0|0,ry*2.3*S|0),tg=tmp.getContext('2d');tg.scale(S,S);pix2(tg,0,0,rx*2.24,ry*2.3,(X,Y)=>{const x=X-rx*1.12,y=Y-ry*1.15,wx=(fbm(x*.09*k+sd,y*.09*k,4)-.5)*rx*.17,wy=(fbm(x*.09*k,y*.09*k+sd+5,4)-.5)*ry*.17;const f=hit(x+wx,y+wy);if(!f)return null;
  const h=H(x,y),e=1.3/k;let l=.35+f.z*.44+(f.m-.5)*.07+((H(x+e,y)-h)*.8+(H(x,y+e)-h)*1.0)*.75;
  const up=hit(x+wx+LT[0]*rx*.045,y+wy+LT[1]*ry*.06),dn=hit(x+wx-LT[0]*rx*.04,y+wy-LT[1]*ry*.05);if(!up||f.z>up.z+.12)l+=.13;if(dn&&dn.z>f.z+.2)l-=.05;
  // the cracks
  const c1=Math.abs(fbm(x*.045*k+sd,y*.03*k+x*.012*k+3,4)-.5);l-=sm(.016,0,c1)*.3;l+=sm(.016,.024,c1)*sm(.04,.026,c1)*.1;
  let q=ramp(P,l);q=mc(q,l>.5?[255,226,190]:[62,66,120],.1);q=mc(q,[70,96,58],sm(.35,.95,y/ry)*.3);
  if(o.moss!==0){const li=fbm(x*.13*k+sd+20,y*.13*k,3);q=mc(q,mc([120,124,96],[222,222,186],cl(l*1.2)),sm(.66,.74,li)*.22);const mo=-f.N[1]*.75+(fbm(x*.07*k+sd,y*.1*k+7,4)-.5)*1.7-.2;if(mo>0){const t=(vn(x*.9,y*.9)-.5)*.25+(fbm(x*.2,y*.25,2)-.5)*.3;q=mc(q,ramp(GRP,l*.72+.08+t+sm(.16,0,mo)*.12),sm(0,.07,mo)*.96)}else l-=0}
  return[q[0],q[1],q[2],1]});gouache(tmp,rx>40?2:1);g.save();g.imageSmoothingQuality='high';g.drawImage(tmp,x0,y0,rx*2.24,ry*2.3);g.restore()};
const RKP=rp(['#1d1b2c','#37344c','#5c5a72','#8f8896','#c8baaf','#f6e6cc']),GRP=rp(['#16291f','#28452c','#4a6b33','#7f9340','#bdb85a','#f0e294']),CHP=rp(['#7a2456','#b03a74','#e0608f','#f692b2','#ffc3d2','#fff0ee']),FIP=rp(['#142b33','#1f4144','#35605a','#5a846a','#94ac7c','#d2cf98']);
