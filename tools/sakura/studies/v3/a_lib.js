const BW=1536,BH=1024,TAU=Math.PI*2;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const R=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const mc=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const ramp=(stops,t)=>{t=cl(t)*(stops.length-1);const i=Math.min(stops.length-2,t|0);return mc(stops[i],stops[i+1],t-i)};
const rp=a=>a.map(hx);
const NT=(()=>{const r=R(7),t=new Float32Array(65536);for(let i=0;i<65536;i++)t[i]=r();return t})();
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const a=NT[(i&255)|(j&255)<<8],b=NT[(i+1&255)|(j&255)<<8],c=NT[(i&255)|(j+1&255)<<8],d=NT[(i+1&255)|(j+1&255)<<8];return a+(b-a)*f+(c-a)*g+(a-b-c+d)*f*g};
const fbm=(x,y,o=5)=>{let s=0,a=.5,n=0;for(;o--;){s+=a*vn(x,y);n+=a;x=x*2.03+17.1;y=y*2.03+9.7;a*=.5}return s/n};
const rid=(x,y,o=4)=>{let s=0,a=.5,n=0;for(;o--;){s+=a*(1-Math.abs(2*vn(x,y)-1));n+=a;x=x*2.1+5.3;y=y*2.1+3.1;a*=.5}return s/n};
// a picture worked out pixel by pixel: fn(x,y) gives [r,g,b,a 0..1] or null
const pix=(x0,y0,w,h,fn)=>{const c=mk(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data;let k=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++,k+=4){const p=fn(x+x0,y+y0);if(p){d[k]=p[0];d[k+1]=p[1];d[k+2]=p[2];d[k+3]=p[3]*255}}g.putImageData(im,0,0);return c};
// a curve through points (Catmull-Rom), sampled
const spline=(P,n=8,closed)=>{const o=[],L=P.length,at=i=>closed?P[(i+L)%L]:P[cl(i,0,L-1)];for(let i=0;i<(closed?L:L-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);for(let k=0;k<n;k++){const t=k/n,u=t*t,v=u*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*v)))}}if(!closed)o.push(P[L-1].slice());return o};
const poly=(g,P)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
// a brush stroke: thin at both ends (or only at its end), w wide
const brush=(g,P,w,style,head)=>{const n=P.length,A=[],B=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,t=i/(n-1),q=w*.5*(head?Math.pow(1-t,.7):Math.sin(Math.PI*Math.pow(t,.8)));A.push([P[i][0]-dy/l*q,P[i][1]+dx/l*q]);B.push([P[i][0]+dy/l*q,P[i][1]-dx/l*q])}poly(g,A.concat(B.reverse()));g.fillStyle=style;g.fill()};
// ── flowers ──
const FLW=(()=>{const r=R(5),out=[];const tones=[['#fff0f5','#ff9ac4','#e23f86'],['#ffc4dc','#fb62a2','#c4246c'],['#ff94c2','#ee3c86','#a01858'],['#ee5a98','#c02468','#6e1040']];
 for(const [li,md,dk] of tones)for(let v=0;v<6;v++){const c=mk(64,64),g=c.getContext('2d');g.translate(32,32);g.scale(1,.68+r()*.32);
  for(let i=0;i<5;i++){g.save();g.rotate(i*TAU/5+r()*.16);const L=27+r()*3;g.beginPath();g.moveTo(0,-2);g.bezierCurveTo(-15,-9,-14,-L+2,-4,-L);g.lineTo(0,-L+5);g.lineTo(4,-L);g.bezierCurveTo(14,-L+2,15,-9,0,-2);const q=g.createLinearGradient(0,0,0,-L);q.addColorStop(0,dk);q.addColorStop(.35,md);q.addColorStop(1,li);g.fillStyle=q;g.fill();g.strokeStyle=dk;g.globalAlpha=.55;g.lineWidth=1.3;g.stroke();g.globalAlpha=.3;g.beginPath();g.moveTo(0,-6);g.lineTo(0,-20);g.moveTo(0,-6);g.lineTo(-6,-18);g.moveTo(0,-6);g.lineTo(6,-18);g.stroke();g.restore()}
  g.strokeStyle='#fff2c8';g.lineWidth=1.2;for(let i=0;i<9;i++){const a=r()*TAU,l=6+r()*5;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*l,Math.sin(a)*l);g.stroke();g.fillStyle='#ffd75e';g.fillRect(Math.cos(a)*l-1.2,Math.sin(a)*l-1.2,2.6,2.6)}
  g.fillStyle='#a81850';g.beginPath();g.arc(0,0,2.8,0,TAU);g.fill();out.push(c)}return out})();
const flower=(g,x,y,s,tone,r,a=1)=>{g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(r()*TAU);g.drawImage(FLW[tone*6+(r()*6|0)],-s,-s,s*2,s*2);g.restore()};
const petal=(g,x,y,s,rot,sq,col)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(1,sq);g.beginPath();g.moveTo(-s,0);g.bezierCurveTo(-s*.4,-s*.8,s*.7,-s*.7,s,-s*.14);g.lineTo(s*.8,0);g.lineTo(s,s*.14);g.bezierCurveTo(s*.7,s*.7,-s*.4,s*.8,-s,0);g.fillStyle=col;g.fill();g.restore()};
// ── rocks: facets lit from the upper left ──
const RK=rp(['#14151f','#262a3a','#434a60','#6a7288','#a2a3ac','#d9cdbf']);
const rock=(g,cx,cy,rx,ry,seed,moss=.5)=>{const s=seed*13.7,x0=Math.floor(cx-rx*1.15),y0=Math.floor(cy-ry*1.15),fq=1.9/Math.sqrt(rx*ry);
 const c=pix(x0,y0,Math.ceil(rx*2.3),Math.ceil(ry*2.3),(x,y)=>{const X=(x-cx)/rx,Y=(y-cy)/ry,an=Math.atan2(Y,X),e=(()=>{const K=7,q=(an/TAU+.5)*K,i0=q|0,f=q-i0,A=.74+.26*NT[(i0+seed*31)&65535],B=.74+.26*NT[((i0+1)%K+seed*31)&65535];return A*B*Math.sin(TAU/K)/(A*Math.sin(f*TAU/K)+B*Math.sin((1-f)*TAU/K))})()+.05*(vn(an*9+20,s)-.5),d=Math.hypot(X,Y*(Y>0?.85:1))/e;if(d>1)return null;
  const wx=(fbm(x*.05+s,y*.05,3)-.5)*.5,u=x*fq*.85+s+wx+y*fq*.3,v=y*fq+s*.7+wx;let a=9,b=9,id=0;const i=Math.floor(u),j=Math.floor(v);for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const n=(i+p&255)|(j+q&255)<<8,dx=i+p+NT[n]-u,dy=j+q+NT[(n+77)&65535]-v,D=dx*dx+dy*dy;if(D<a){b=a;a=D;id=n}else if(D<b)b=D}
  const ed=Math.sqrt(b)-Math.sqrt(a),n1=NT[(id*7+3)&65535]-.5,n2=NT[(id*13+5)&65535]-.5;let l=.4-X*.17-Y*.33+n1*.55+((u-i-.5)*n1+(v-j-.5)*n2)*.3+(rid(x*.045+y*.03+s,y*.05-x*.02,5)-.6)*.62+(vn(x*.7,y*.7)-.5)*.06;l-=sm(.07,0,ed)*.08;l+=sm(.1,.14,ed)*sm(.24,.15,ed)*.03;l-=sm(.86,1,d)*sm(-.3,.3,Y)*.16;let q=ramp(RK,l);
  const m=sm(.48,.62,fbm(x*.045+s,y*.06+9)-Y*.22)*moss*sm(.3,-.5,Y);q=mc(q,mc([30,40,20],[158,160,66],cl(l*1.15+(vn(x*.9,y*.9)-.5)*.4)),m);return[q[0],q[1],q[2],sm(1,.97,d)]});g.drawImage(c,x0,y0)};
const blade=(g,x,y,h,b,w,col)=>{g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.4+b*.25,y-h*.6,x+b,y-h);g.quadraticCurveTo(x+w*.7+b*.3,y-h*.55,x+w,y);g.fillStyle=col;g.fill()};
