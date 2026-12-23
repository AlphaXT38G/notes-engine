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
