exec(open('p1.py').read().split("sub('e_main.js'")[0])
sub('a_lib.js',[("e=.8+.2*vn(Math.cos(an)*2.1+s,Math.sin(an)*2.1+s)+.03*vn(an*9+20,s)","e=(()=>{const K=7,q=(an/TAU+.5)*K,i0=q|0,f=q-i0,A=.74+.26*NT[(i0+seed*31)&65535],B=.74+.26*NT[((i0+1)%K+seed*31)&65535];return A*B*Math.sin(TAU/K)/(A*Math.sin(f*TAU/K)+B*Math.sin((1-f)*TAU/K))})()+.05*(vn(an*9+20,s)-.5)"),
("fq=2.3/","fq=1.9/"),("n1*.42+(","n1*.55+("),("(rid(x*.05+s,y*.09,4)-.6)*.28","(rid(x*.045+y*.03+s,y*.05-x*.02,5)-.6)*.62")])
sub('b_far.js',[("dk=mc([16,36,52]","dk=mc([24,48,62]"),("md=mc([30,66,72]","md=mc([44,84,88]"),("lt=mc([74,118,96]","lt=mc([104,146,116]")])
s=open('c_near.js',encoding='utf8').read()
def r(a,b):
    global s
    assert a in s,a[:60]; s=s.replace(a,b)
# ground: short grass, shade below, big flat flowers lying on it
r("h=(6+r()*13)*(.7+z*1.5)","h=(4+r()*7+(y-tx[x|0]<14?7:0))*(.7+z*.95)")
r("-sm(0,440,e)*.22","-sm(40,400,e)*.34"); r("*1.25-.12+(r()-.5)*.5)","*1.25-.14+(r()-.5)*.5-sm(60,420,y-tx[x|0])*.24)")
r("(3.2+r()*3.4)*(.8+z*2.1)*(big&&x>1180?1+z*1.1:1)","(2.6+Math.pow(r(),3)*6.5)*(.9+z*2)*(big&&x>1100?1+z*.9:1)")
r("g.scale(1,.66);flower(g,0,0,s*1.25,r()*(lit?3:3.6)|0,r)","g.scale(1,.6);flower(g,0,0,s*1.3,.8+r()*2.7|0,r)")
r("['#ff8dbb','#f4649f','#ffc0d8','#d83f80'][r()*4|0])}}","['#ff6fa8','#ee4a8c','#ff9cc4','#cc2f70'][r()*4|0])}}")
r("i<(lit?2600:1100)","i<(lit?2300:1300)")
r("k[1]+k[3]*.72,2,k","k[1]+k[3]*.45,2,k"); r("x[1]+x[3]*.74,x[2]*1.03,x[3]*.3","x[1]+x[3]*.5,x[2]*1.03,x[3]*.36")
# bark: gnarled, deep cracks, a warm edge
r("k=u*7.5+Math.sin(v*5.5+1)*.55+w*1.7","k=u*8.5+Math.sin(v*7+1)*.6+w*2.6+Math.exp(-Math.pow((v-.52)/.07,2)-Math.pow((u-.3)/.2,2))*1.6")
r("fbm(k*5,v*46,3)*.24","fbm(k*5,v*46,3)*.36+rid(u*26+w*4,v*30,3)*.4")
r("dx*1.9+dy*.8+(z-.95)*.36+sm(.05,0,u)*.3","dx*2.1+dy*1.25+(z-1.45)*.62+sm(.16,0,u)*.3")
# blossom: bigger flowers, deeper pinks, branches seen between them
r("const q=o.len*.31","const q=o.len*.27"); r("fl(1,6)","fl(1,4)"); r("fl(0,6)","fl(0,4)")
r("(back?8:7.5)+r()*5.5","(back?9.5:9.5)+r()*7"); r("cl((back?1.5:0)+s*2.9+(o.tone-1.5),0,3)","cl((back?1.7:0)+s*2.7+(o.tone-1.0),0,3)")
r("w:[92,8]","w:[112,10]"); r("limb(g,q,5,1.4","limb(g,q,7,1.8")
r("[260,","[260,") if "[260," in s else None
open('c_near.js','w',encoding='utf8',newline='\n').write(s)
sub('e_main.js',[("L.pag.c,552,208,360,440","L.pag.c,566,262,324,396"),("cx.fillRect(552+x,208+y,w,h)","cx.fillRect(566+x*.9,262+y*.9,w*.9,h*.9)"),
("[420,590],[520,700]],.42","[420,590],[520,700]],.5"),("[760,960]],.12","[760,960]],.26"),("[1540,680]],.14","[1540,680]],.26"),
("cx.drawImage(L.m2,150+Math","cx.drawImage(L.m1,-120+Math.sin(t*.05)*70,740,1100,300);cx.drawImage(L.m2,150+Math"),
("i<420;i++){const x=250","i<190;i++){const x=250"),
("SAM.x+150*SAM.s,SAM.y+470*SAM.s","SAM.x+300*SAM.s,SAM.y+500*SAM.s"),("[[150,34,.35],[152,18,.7],[153,7,1]]","[[112,26,.35],[114,13,.7],[115,5,1]]"),
("sc2.height=1500*z}const g=","sc2.height=1640*z;sc2.n=0}LOD=sc2.z<.5?4:0;const g="),
("g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,sc2.width,sc2.height);g.setTransform(sc2.z,0,0,sc2.z,240*sc2.z*(1),0);Samurai(g,t,wind);","if(iai>=0||bow>=0||window.FREEZE||!(sc2.n++%2)){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,sc2.width,sc2.height);g.setTransform(sc2.z,0,0,sc2.z,240*sc2.z,140*sc2.z);Samurai(g,t,wind)}"),
("SAM.y,1240*SAM.s,1500*SAM.s","SAM.y-140*SAM.s,1240*SAM.s,1640*SAM.s"),("const sc2=","let LOD=0;const sc2=")])
sub('d_sam.js',[("spline(P,9,1)","spline(P,LOD||9,1)"),("spline(k,8),o.f)","spline(k,LOD||8),o.f)"),("brush(g,s,w*2.1,'rgba(18,13,42,.32)');","LOD||brush(g,s,w*2.1,'rgba(18,13,42,.32)');"),("brush(g,s,w*2,'rgba(104,88,158,.22)');","LOD||brush(g,s,w*2,'rgba(104,88,158,.22)');")])
