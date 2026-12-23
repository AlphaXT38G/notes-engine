import re
def sub(f,L):
    s=open(f,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)>=1,(f,a[:50]); s=s.replace(a,b)
    open(f,'w',encoding='utf8',newline='\n').write(s)
sub('e_main.js',[("BH-(H/2-P)/s","BH-(H/2+P)/s"),("/s+BW/2,y=(e.clientY*d-cv.height+20)/s+BH","/s+BW/2,y=(e.clientY*d-cv.height-20)/s+BH")])
s=open('a_lib.js',encoding='utf8').read()
i=s.index('const rock=');j=s.index('const blade=')
s=s[:i]+'''const rock=(g,cx,cy,rx,ry,seed,moss=.5)=>{const s=seed*13.7,x0=Math.floor(cx-rx*1.15),y0=Math.floor(cy-ry*1.15),fq=2.3/Math.sqrt(rx*ry);
 const c=pix(x0,y0,Math.ceil(rx*2.3),Math.ceil(ry*2.3),(x,y)=>{const X=(x-cx)/rx,Y=(y-cy)/ry,an=Math.atan2(Y,X),e=.8+.2*vn(Math.cos(an)*2.1+s,Math.sin(an)*2.1+s)+.03*vn(an*9+20,s),d=Math.hypot(X,Y*(Y>0?.85:1))/e;if(d>1)return null;
  const wx=(fbm(x*.05+s,y*.05,3)-.5)*.5,u=x*fq*.85+s+wx+y*fq*.3,v=y*fq+s*.7+wx;let a=9,b=9,id=0;const i=Math.floor(u),j=Math.floor(v);for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const n=(i+p&255)|(j+q&255)<<8,dx=i+p+NT[n]-u,dy=j+q+NT[(n+77)&65535]-v,D=dx*dx+dy*dy;if(D<a){b=a;a=D;id=n}else if(D<b)b=D}
  const ed=Math.sqrt(b)-Math.sqrt(a),n1=NT[(id*7+3)&65535]-.5,n2=NT[(id*13+5)&65535]-.5;let l=.4-X*.17-Y*.33+n1*.3+((u-i-.5)*n1+(v-j-.5)*n2)*.3+(rid(x*.05+s,y*.09,4)-.6)*.28+(vn(x*.7,y*.7)-.5)*.06;l-=sm(.09,0,ed)*.2;l+=sm(.1,.14,ed)*sm(.24,.15,ed)*.09;l-=sm(.86,1,d)*sm(-.3,.3,Y)*.16;let q=ramp(RK,l);
  const m=sm(.48,.62,fbm(x*.045+s,y*.06+9)-Y*.22)*moss*sm(.3,-.5,Y);q=mc(q,mc([30,40,20],[158,160,66],cl(l*1.15+(vn(x*.9,y*.9)-.5)*.4)),m);return[q[0],q[1],q[2],sm(1,.97,d)]});g.drawImage(c,x0,y0)};
'''+s[j:]
s=s.replace("['#fff0f5','#ff9cc4','#e84c8c'],['#ffd9e8','#ff7bb0','#d8327a'],['#ffc2da','#f85a9c','#b81f64'],['#ff9cc6','#e23a84','#8e164e']","['#fff0f5','#ff9ac4','#e23f86'],['#ffc4dc','#fb62a2','#c4246c'],['#ff94c2','#ee3c86','#a01858'],['#ee5a98','#c02468','#6e1040']")
open('a_lib.js','w',encoding='utf8',newline='\n').write(s)
sub('b_far.js',[("u=x*.0085+seed,v=y*.015","u=x*.0155+seed,v=y*.0175"),("Math.abs(x-px)<430","Math.abs(x-px)<700"),("c=mc(c,[176,208,244],sm(90,250,e)*.75);out=[c[0],c[1],c[2],sm(t,t+1.6,y)]","c=mc(c,[168,204,244],Math.max(sm(90,250,e)*.75,sm(260,560,Math.abs(x-px))));out=[c[0],c[1],c[2],sm(t,t+1.6,y)*sm(690,480,Math.abs(x-px))]"),
("if(pk>.53)","if(pk>.565)"),("k<34;k++","k<46+s*.9;k++"),("'#8a2c62','#c94a88','#ee7fae','#ffb3d0','#ffe2ec'","'#6e1c50','#b83478','#ec5c9a','#ff9cc4','#ffdce8'"),("s*(.028+r()*.036)","Math.min(2.6,s*(.026+r()*.034))"),
("[[122,150,40,7,80,27,3],[186,176,37,36,94,31,3],[252,202,38,44,110,33,5],[320,232,40,52,130,36,5],[396,268,44,62,176,48,7]]","[[118,150,36,6,84,27,3],[184,176,28,42,98,31,3],[252,202,29,50,114,33,5],[322,232,30,60,134,36,5],[392,268,31,70,176,48,7]]")])
s=open('c_near.js',encoding='utf8').read()
i=s.index('const paintTrunk=');j=s.index('const limb=')
s=s[:i]+'''const paintTrunk=()=>{const Lf=spline([[1000,-64],[1110,8],[1200,104],[1272,205],[1322,300],[1338,392],[1316,470],[1346,545],[1324,610],[1220,676],[1080,742]],14),Rt=spline([[1290,-120],[1370,-40],[1460,70],[1560,190],[1640,320],[1660,420],[1660,500],[1660,600],[1650,690],[1600,760],[1500,800]],14);const HH=860,c=mk(BW,HH),g=c.getContext('2d'),im=g.createImageData(BW,HH),D=im.data;
 const N=900,M=330,W=new Float32Array(N*M);const h=(u,v)=>{const w=fbm(u*2.2+3,v*4.5,3),k=u*7.5+Math.sin(v*5.5+1)*.55+w*1.7;const pl=Math.pow(rid(k,v*2.6+w*.7,2),1.6);const cr=rid(k*2.3+4,v*13,3);return pl*1.5+cr*.42+fbm(k*5,v*46,3)*.24};
 for(let j=0;j<N;j++)for(let i=0;i<M;i++)W[j*M+i]=h(i/M,j/N);const at=(i,j)=>{const a=i|0,b=j|0,f=i-a,e=j-b,k=b*M+a;return mix(mix(W[k],W[k+1],f),mix(W[k+M],W[k+M+1],f),e)};
 const NN=2300,MM=620;for(let j=0;j<NN;j++){const v=j/NN*(Lf.length-1.01),k=v|0,f=v-k,A=[mix(Lf[k][0],Lf[k+1][0],f),mix(Lf[k][1],Lf[k+1][1],f)],B=[mix(Rt[k][0],Rt[k+1][0],f),mix(Rt[k][1],Rt[k+1][1],f)];const J=j/NN*(N-4);
  for(let i=0;i<MM;i++){const u=i/MM,x=mix(A[0],B[0],u)|0,y=mix(A[1],B[1],u)|0;if(x<0||y<0||x>=BW-1||y>=HH-1)continue;const I=u*(M-4),z=at(I,J),dx=at(I+1.6,J)-z,dy=at(I,J+1.6)-z;let l=.2+Math.sin(cl(u*1.05)*Math.PI)*.14+(.5-u)*.2+dx*1.9+dy*.8+(z-.95)*.36+sm(.05,0,u)*.3;const mo=sm(.55,.66,fbm(u*4+3,v*.07,4))*sm(.1,.45,l)*.6;const q=mc(ramp(TR,l),ramp(rp(['#141c0e','#46561e','#a6a042']),l+.05),mo);for(const o of[0,1,BW,BW+1]){const K=(y*BW+x+o)*4;D[K]=q[0];D[K+1]=q[1];D[K+2]=q[2];D[K+3]=255}}}
 g.putImageData(im,0,0);const r=R(8);for(let i=0;i<46;i++){const x=1240+r()*296,y=60+r()*600;if(D[((y|0)*BW+(x|0))*4+3])petal(g,x,y,4+r()*4,r()*6,.6,['#ff8dbb','#f4649f','#ffc0d8'][r()*3|0])}[[1290,150],[1305,168],[1278,166],[1430,120],[1445,136],[1390,420],[1404,436]].forEach(([x,y])=>{for(let i=0;i<4;i++)flower(g,x+r()*20,y+r()*20,9+r()*4,r()*3|0,r)});return c};
'''+s[j:]
i=s.index('const LIMBS=');j=s.index('const paintLimb=')
s=s[:i]+'''const LIMBS=[
 {p:[[1250,60],[1160,24],[1040,4],[900,-10],[760,-20],[600,-20]],w:[46,9],tone:2.2,seed:3,tw:44,len:150},
 {p:[[1440,70],[1470,20],[1520,-10],[1580,-30]],w:[34,10],tone:1.5,seed:5,tw:22,len:130},
 {p:[[1330,-20],[1330,-50],[1330,-90]],w:[50,20],tone:1.4,seed:8,tw:22,len:150},
 {p:[[560,-20],[420,-10],[280,0],[140,10],[0,0]],w:[20,8],tone:2.1,seed:37,tw:44,len:120},
 {p:[[1210,110],[1100,92],[1000,112],[900,148],[810,188],[764,226]],w:[36,5],tone:1.6,seed:11,tw:34,len:92},
 {p:[[1268,205],[1190,196],[1100,216],[1010,248],[930,290]],w:[28,4],tone:1.2,seed:14,tw:24,len:74},
 {p:[[1160,40],[1040,2],[900,-6],[760,4],[620,30],[500,34],[380,20],[230,40],[90,84],[0,104]],w:[92,8],tone:1.3,seed:17,tw:66,len:120},
 {p:[[660,22],[570,72],[480,122],[410,184],[380,230]],w:[28,4],tone:1.5,seed:19,tw:30,len:84},
 {p:[[380,20],[300,84],[236,146],[206,196]],w:[20,4],tone:1.2,seed:23,tw:22,len:80},
 {p:[[200,46],[120,110],[60,150],[24,170]],w:[14,4],tone:1.5,seed:41,tw:16,len:70},
 {p:[[880,-4],[800,60],[710,108],[620,146],[566,178]],w:[26,4],tone:1.3,seed:29,tw:26,len:82}];
'''+s[j:]
s=s.replace("fl(1,5)","fl(1,6)").replace("fl(0,8)","fl(0,6)").replace("const q=o.len*.33","const q=o.len*.31").replace("cl((back?1.6:0)+s*2.3+(o.tone-1.2),0,3)","cl((back?1.5:0)+s*2.9+(o.tone-1.5),0,3)")
s=s.replace("i<(lit?1500:600)","i<(lit?2600:1100)").replace("<.44)continue","<.41)continue")
# paper: straight edges, flatter
s=s.replace("const P=spline([[330,60],[430,95],[560,150],[470,300],[440,390],[330,330],[250,340],[160,270],[30,232],[130,140],[240,100]],8,1);","const P=[[262,66],[330,82],[420,112],[566,156],[520,226],[474,300],[436,392],[372,352],[318,318],[262,322],[214,296],[176,262],[96,252],[28,232],[84,186],[140,136],[208,104]];").replace("*60,l=.72","*60,l=.76").replace("4)*60)*.09","4)*60)*.035")
s=s.replace("rock(g,232,62,74,56,4,.7)","rock(g,236,78,66,50,4,.7)")
open('c_near.js','w',encoding='utf8',newline='\n').write(s)
sub('d_sam.js',[("'#4c3866','#8a546e'","'#46355f','#6a4562'"),(" return{hd,dA}};",''' // the weave and the wear of the cloth, over all he is made of
 g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=.5;g.drawImage(WEAVE,-240,0,1240,1500);g.restore();return{hd,dA}};
const WEAVE=pix(0,0,620,750,(x,y)=>{const a=fbm(x*.03,y*.018,5)-.5,b=vn(x*.8,y*.5)-.5,d=a*1.5+b*.42;return d>0?[232,150,170,cl(d*.55)]:[8,4,30,cl(-d*.95)]});''')])
