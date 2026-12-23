import re
def sub(f,L):
    s=open(f,encoding='utf8').read()
    for a,b in L:
        assert a in s,(f,a[:60]); s=s.replace(a,b)
    open(f,'w',encoding='utf8',newline='\n').write(s)
sub('a_paint.js',[("+fbm(x*.17*k,y*.17*k+sd,4)*.75","+fbm(x*.17*k,y*.17*k+sd,4)*.38")])
sub('b_far.js',[("g.fillRect(x-h*.012,y-h*.2,h*.024,h*.22);","g.fillRect(x-h*.012,y-h*.2,h*.024,h*.22);g.fillStyle=tone(FIP,.3);g.beginPath();g.moveTo(x,y-h*1.04);g.lineTo(x+w*.42,y-h*.1);g.lineTo(x-w*.42,y-h*.1);g.fill();")])
s=open('c_near.js',encoding='utf8').read()
def r(a,b):
    global s
    assert a in s,a[:60]; s=s.replace(a,b)
r("vv=v*.55+","vv=v*.3+"); r("(fbm(u*5+sd,v*.9,3)-.5)*1.1","(fbm(u*4+sd,v*.45,3)-.5)*1.3"); r("(rid(uu*1.6,vv*3.2,3)-.5)*.42","(rid(uu*2.4,vv*2.6,4)-.5)*.6")
r("str*1.5+sm(0,.3,e)*.62","str*1.9+sm(0,.26,e)*.5"); r("let L=.36+u*N*.33","let L=.4+u*N*.36+sm(.8,.97,u*Math.sign(N))*.14")
r("sm(.1,0,h[1])*.17","sm(.085,0,h[1])*.15")
# roots behind the trunk's foot
i=s.index(" bark(g,TRUNK.P");j=s.index("bark(g,[[1475,560]");k=s.index("return c};",j)
s=s[:i]+" "+s[j:k]+s[i:j].strip().rstrip(';')+";"+s[k:]
r("W:[430,335,282,256","W:[470,352,286,256")
# blossom: flowers lit from above, deep in the shade below
r("o.t+.85-l*1.55+(r()-.5)*.9","o.t+1.35-l*2.0+(r()-.5)*.8"); r("7.6+r()*r()*6.5","8.2+r()*r()*7.5"); r("n=5+q*.27","n=4+q*.2")
r("b=L[Math.min(L.length-1,t*L.length|0)],sd_=i%2?1:-1;grow(b,Math.PI*(1-.27*sd_)+(sd_>0?-.0:0)-(sd_>0?.42:-.25)+(r()-.5)*.7","ix=Math.min(L.length-2,t*L.length|0),b=L[ix],sd_=r()<.6?-1:1;grow(b,Math.atan2(L[ix+1][1]-b[1],L[ix+1][0]-b[0])+sd_*(.45+r()*.75)")
r("*(1.12-t*.3),4.6,1)","*(1.15-t*.3)*(.7+r()*.6),4.6,1)")
open('c_near.js','w',encoding='utf8',newline='\n').write(s)
# the samurai: muted, painted colours, thinner lines
s=open('d_sam.js',encoding='utf8').read()
for a,b in {'#40366c':'#4a4766','#342c5a':'#3a3856','#2b2450':'#2d2b47','#3a2c56':'#3d3550','#4a4078':'#565372','#383060':'#413f5e','#2a234e':'#302e4b','#33285a':'#38344f','#4e3660':'#54455e','#30285a':'#35324f','#3c2e60':'#433c58','#6a3c6c':'#6e4862','#4e4480':'#5a5777','#3a3164':'#423f60','#2c2550':'#302e4a','#372e5e':'#3d3a58','#46355f':'#4a4158','#6a4562':'#6e5061','#463c74':'#56536f','#3c3368':'#474462','#332b5a':'#393652','#4a3868':'#504660','#544a86':'#625f7e','#453b74':'#4d4a69','#352d5e':'#3b3857','#2a234c':'#2f2d49','#564b88':'#64617f','#443a72':'#4d4a68','#5a4474':'#5f5470','#d8587a':'#d2697c','#ff9a8c':'#f5ab98','#e8708a':'#dd7f8c','#ff9a80':'#f2ab92'}.items(): s=s.replace(a,b)
s=s.replace("rgba(12,7,26,.85)';g.lineWidth=2.4","rgba(28,20,38,.8)';g.lineWidth=1.9").replace("rgba(255,176,140,.6)","rgba(255,196,150,.7)").replace("rgba(255,232,198,.92)","rgba(255,240,208,.95)").replace("(n||1)*6+(x|0)%6]","0]").replace("FLW[0]","FL2[n||1][(x|0)%7]")
open('d_sam.js','w',encoding='utf8',newline='\n').write(s)
s=open('e_main.js',encoding='utf8').read()
s=s.replace("const SAM={x:1062,y:328,s:.228}","const SAM={x:1076,y:336,s:.222}")
i=s.index("const steps=");j=s.index("const load=")
gr=open('t_near.tail').read(); gr=gr[gr.index("const NEAR="):gr.index("const N_=")]
s=s[:i]+gr+'''const steps=[['le ciel',()=>({sky:paintSky(),cl1:cumulus(620,300,5),cl2:cumulus(420,200,8,{n:5}),cl3:cumulus(360,150,21,{n:5})})],['le volcan',()=>({vol:paintVolcano(),rng:paintRanges()})],
['la vallée',()=>({h0:paintHill([[900,590],[1040,550],[1180,520],[1320,470],[1540,400]],{seed:4,size:30,deep:150,a:.42,m0:560,m1:700}),h1:paintHill([[-20,330],[90,372],[200,436],[300,500],[420,610],[520,720]],{seed:2,size:46,deep:260,a:.2,m0:520,m1:700}),h3:paintHill([[-20,610],[120,670],[260,760],[420,870],[560,960]],{seed:9,size:74,deep:300,a:.04,m0:800,m1:1000}),h4:paintHill([[930,850],[1040,770],[1140,700],[1300,640],[1540,590]],{seed:12,size:52,deep:240,a:.16,m0:720,m1:880})})],
['la pagode',()=>({spur:paintSpur(),pag:paintPagoda()})],['la brume',()=>({m1:mist(1100,320,1),m2:mist(1000,260,8)})],['la colline',NEAR],['le cerisier',()=>({tr:paintTrunk(),lb:BGH.map(paintBough),pap:paintPaper()})]];
'''+s[j:]
s=s.replace("o.gb=[];for(let i=0;i<190;i++){const x=250+r()*1286;const y=o.kn.tx[x|0];if(y<1024)o.gb.push([x,y+3+r()*8,10+r()*20,r()*6,ramp(rp(['#3d5a1e','#8fa038','#e8d680']),r())])}","o.gb=[];for(let i=0;i<150;i++){const x=520+r()*1000,y=o.kn.tx[x|0];if(y<1024)o.gb.push([x,y+4+r()*5,8+r()*r()*20,r()*6,.5+r()*.45])}")
i=s.index(" pl(1,()=>{cx.drawImage(L.sky");j=s.index(" const f2=")
s=s[:i]+''' const im=(c,x,y,w,h)=>{if(night_<.995)cx.drawImage(c,x,y,w,h);if(night_>.005){const a=cx.globalAlpha;cx.globalAlpha=a*night_;cx.drawImage(NV(c),x,y,w,h);cx.globalAlpha=a}};
 pl(1,()=>{im(L.sky,-30,-30,BW+60,BH+60);if(night_>.01){const r=R(31);cx.fillStyle='#fff2fa';for(let i=0;i<170;i++){const x=r()*BW,y=Math.pow(r(),1.3)*430,z=.6+r()*1.4;cx.globalAlpha=night_*(.55+.45*Math.sin(t*1.5+i));cx.fillRect(x,y,z,z)}cx.globalAlpha=night_;const m=cx.createRadialGradient(200,300,50,200,300,300);m.addColorStop(0,'rgba(255,160,205,.55)');m.addColorStop(1,'rgba(255,120,190,0)');cx.fillStyle=m;cx.fillRect(-140,0,680,640);const q=cx.createRadialGradient(180,275,10,200,300,72);q.addColorStop(0,'#fff0f3');q.addColorStop(.7,'#fcd0de');q.addColorStop(1,'#e9a3bf');cx.fillStyle=q;cx.beginPath();cx.arc(200,300,70,0,TAU);cx.fill();cx.fillStyle='rgba(214,120,160,.28)';for(const [a,b,c,d] of[[180,280,24,16],[225,310,18,22],[195,336,18,9],[222,266,11,8]]){cx.beginPath();cx.ellipse(a,b,c,d,.4,0,TAU);cx.fill()}cx.globalAlpha=1}
  const dr=(x0,v)=>((x0+700+t*v)%2300)-700;im(L.cl2,dr(-60,1.6),150,420,200);im(L.cl1,dr(790,1.1),262,620,300);im(L.cl3,dr(1330,1.9),190,360,150)});
 pl(3,()=>{im(L.vol,0,300,BW,460);im(L.rng,-20,0,BW+40,800)});pl(5,()=>im(L.h0,-20,0,BW+40,BH));
 pl(6,()=>{im(L.m2,800+Math.sin(t*.05)*60,560,900,240);im(L.h1,-20,0,BW+40,BH)});pl(7,()=>{im(L.m1,-250+Math.sin(t*.06)*60,560,950,270);im(L.h4,-10,0,BW+30,BH);im(L.m2,850-Math.sin(t*.07)*50,690,800,230);im(L.spur,0,0,BW,BH);im(L.pag.c,546,206,380,450);
  if(night_>.01){cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=night_;const q=cx.createRadialGradient(736,500,20,736,500,260);q.addColorStop(0,'rgba(255,150,70,.42)');q.addColorStop(1,'rgba(255,120,60,0)');cx.fillStyle=q;cx.fillRect(470,240,540,520);cx.globalCompositeOperation='source-over';cx.translate(546,206);cx.fillStyle='rgba(255,196,104,.9)';for(const l of L.pag.lit){cx.save();cx.transform(l[0],l[1],l[2],l[3],l[4],l[5]);cx.fillRect(l[6],l[7],l[8],l[9]);cx.fillStyle='rgba(120,40,30,.6)';for(let k=1;k<4;k++)cx.fillRect(l[6]+k*l[8]/4-.3,l[7],.6,l[9]);cx.restore()}cx.restore()}});
 pl(8,()=>im(L.m1,150+Math.sin(t*.045+1)*80,740,1000,280));pl(9,()=>{im(L.h3,-20,0,BW+40,BH);im(L.m1,-120+Math.sin(t*.05)*70,810,1200,290)});
 const sway=L=>{cx.save();cx.translate(L.px,L.py);cx.rotate(Math.sin(t*.9+L.ph)*.005*(1+gust*2.4)+Math.sin(t*2.1+L.ph*2)*.002*(1+gust*2));im(L.c,L.x0-L.px,L.y0-L.py,L.w,L.h);cx.restore()};
 pl(12,()=>im(L.sl.c,-20,0,BW,BH));pl(15,()=>{L.lb.forEach(b=>b.b&&sway(b));im(L.tr,0,0,BW,BH)});pl(17,()=>im(L.kn.c,20,0,BW,BH));pl(15,()=>L.lb.forEach(b=>b.b||sway(b)));
 pl(17,()=>{const a=cx.createRadialGradient(0,0,2,0,0,1);cx.save();cx.translate(1214,662);cx.rotate(-.16);cx.scale(78,11);const q=cx.createRadialGradient(0,0,.1,0,0,1);q.addColorStop(0,'rgba(16,26,28,.62)');q.addColorStop(1,'rgba(16,26,28,0)');cx.fillStyle=q;cx.fillRect(-1,-1,2,2);cx.restore();im(L.pap,1276,660,280,210)});
'''+s[j:]
i=s.index(" const f2=");j=s.index("if(!sc2.width")
s=s[:i]+" "+s[j:]
s=s.replace("Samurai(g,t,wind)}","Samurai(g,t,wind);if(night_>.01){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(22,18,62,${night_*.56})`;g.fillRect(0,0,sc2.width,sc2.height);g.globalCompositeOperation='source-over'}}")
s=s.replace("cx.filter=f2;","").replace("cx.filter='none';for(const","for(const").replace("if(night_<.5||1)blade(cx,x+20,y,h,h*(.12+wind*.35+Math.sin(t*2.6-x*.02+a*.2)*.2*(wind+.2)),1.2,css(mc(c,[24,30,60],night_*.7),.9))","{cx.globalAlpha=1;blade(cx,x+20,y,h,h*(.12+wind*.35+Math.sin(t*2.6-x*.02+a*.2)*.2*(wind+.2)),1.1,tone(GRP,c));if(night_>.02){cx.globalAlpha=night_*.6;blade(cx,x+20,y,h,h*(.12+wind*.35+Math.sin(t*2.6-x*.02+a*.2)*.2*(wind+.2)),1.1,'#16143c');cx.globalAlpha=1}}")
s=s.replace("const sc2=document","const NV=c=>{if(!c.nv){const n=c.nv=mk(c.width,c.height),g=n.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='multiply';g.fillStyle='#4a4596';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(c,0,0)}return c.nv};\nconst sc2=document")
k=s.index("const sway=(L,t,i)");s=s[:k]+s[s.index("let fr=0"):]
open('e_main.js','w',encoding='utf8',newline='\n').write(s)
