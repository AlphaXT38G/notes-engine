"""Take the painted samurai apart for a skeleton: every part on its own, what it hid painted back."""
import json,sys
from pathlib import Path
import numpy as np, cv2
from PIL import Image
SRC=Path(sys.argv[1]);OUT=Path(sys.argv[2]);OUT.mkdir(exist_ok=True,parents=True)
rgb=np.array(Image.open(SRC/'samurai.webp').convert('RGB')).astype(np.uint8);H,W=rgb.shape[:2]
# ── his outline: flood from the border, then the light rim made see-through (colour to alpha)
BG=247.;dist=np.abs(rgb.astype(float)-BG).max(2)
ff=np.zeros((H+2,W+2),np.uint8);im=rgb.copy()
for p in [(0,0),(W-1,0),(0,H-1),(W-1,H-1),(W//2,H-1),(560,1450)]:cv2.floodFill(im,ff,p,(0,0,0),(9,)*3,(9,)*3,4|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8))
bg=ff[1:-1,1:-1]>0
grey=(rgb.max(2).astype(int)-rgb.min(2)<=6)&(rgb.min(2)>=238);bg|=cv2.morphologyEx(grey.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))>0
near=cv2.dilate(bg.astype(np.uint8),np.ones((5,5)))>0
a=np.where(bg,0,np.where(near,np.clip((dist-14)/150,0,1),1.))
fg=rgb.astype(float);A3=np.maximum(a,.08)[...,None];un=np.clip((fg-BG*(1-A3))/A3,0,255);col=np.where((near&~bg)[...,None],un,fg)
# colour bled outwards, so the edges never go grey
solid=a>.85;col=cv2.inpaint(col.astype(np.uint8),((~solid)&(cv2.dilate(solid.astype(np.uint8),np.ones((9,9)))>0)).astype(np.uint8),3,cv2.INPAINT_TELEA)
P={
'hatF':[[(268,170),(278,154),(330,116),(400,76),(484,18),(560,50),(640,84),(712,112),(708,128),(696,122),(660,112),(600,110),(560,112),(520,116),(480,121),(440,127),(420,134),(380,142),(340,150),(300,160),(284,166)]],
'head':[[(421,130),(440,122),(470,117),(500,113),(540,109),(580,107),(588,130),(588,148),(580,158),(572,163),(556,170),(562,196),(563,207),(545,202),(520,199),(500,208),(480,222),(468,237),(460,238),(456,222),(448,210),(445,200),(430,203),(430,192),(438,186),(430,182),(424,176),(412,173),(411,158),(419,145)]],
'pony':[[(553,170),(556,162),(575,160),(600,160),(660,165),(690,205),(670,260),(615,255),(600,236),(584,222),(580,209),(566,201),(560,186)]],
'hatU':[[(268,160),(420,120),(600,100),(712,112),(700,136),(600,172),(572,176),(440,190),(350,192),(270,178)]],
'hilt':[[(230,590),(238,568),(256,558),(270,566),(308,590),(338,605),(350,612),(350,624),(349,645),(342,668),(328,673),(318,660),(319,640),(300,630),(260,608),(238,598)]],
'handN':[[(347,646),(390,664),(384,690),(379,712),(378,745),(376,768),(374,784),(386,800),(380,816),(345,820),(326,806),(320,768),(334,742),(339,704),(345,670)]],
'saya':[[(258,684),(264,664),(276,660),(290,666),(328,687),(341,684),(345,704),(376,712),(392,712),(410,727),(424,734),(482,777),(514,792),(600,849),(676,901),(694,914),(690,934),(677,946),(660,938),(600,893),(500,822),(430,778),(415,768),(390,760),(374,748),(340,742),(328,738),(314,732),(317,716),(300,708),(270,692)]],
'sleeveN':[[(380,258),(404,271),(425,280),(440,296),(456,322),(470,355),(478,385),(474,420),(470,445),(467,462),(472,490),(475,520),(479,545),(479,580),(478,640),(476,690),(474,714),(438,733),(434,722),(442,704),(430,690),(400,672),(350,646),(349,690),(335,690),(300,690),(280,600),(330,430)]],
'obi':[[(474,499),(530,502),(600,507),(627,518),(629,536),(616,546),(618,570),(627,600),(629,618),(616,627),(600,612),(540,606),(530,615),(476,618)]],
'sleeveR':[[(655,292),(668,345),(660,395),(650,430),(643,470),(638,503),(628,517),(630,536),(617,546),(619,570),(628,600),(630,618),(618,626),(640,643),(700,673),(738,714),(800,700),(830,680),(720,410),(690,290),(665,284)]],
'legL':[[(403,1284),(440,1277),(482,1286),(484,1312),(482,1335),(481,1400),(500,1455),(510,1512),(295,1512),(300,1465),(405,1425),(419,1400),(411,1335),(403,1300)]],
'legR':[[(637,1343),(661,1321),(693,1309),(696,1330),(695,1390),(704,1430),(716,1456),(730,1470),(730,1502),(585,1502),(585,1465),(638,1430),(640,1390),(635,1355)]],
'skirtIn':[[(262,1264),(306,1246),(321,1240),(321,1288),(300,1290)],[(365,1288),(403,1284),(405,1300),(413,1340),(380,1338),(330,1328),(312,1317),(365,1311)],[(482,1288),(520,1296),(548,1299),(622,1291),(600,1306),(585,1318),(588,1340),(512,1344),(480,1334)],[(692,1310),(717,1313),(708,1278),(792,1262),(775,1290),(734,1302),(730,1312),(700,1330)]],
'torso':[[(380,180),(720,180),(720,520),(640,520),(626,560),(626,622),(474,618),(470,400),(380,290)]],
'skirt':[[(200,560),(1023,560),(1023,1400),(200,1400)]],
}
ORDER=['hatF','head','pony','hatU','hilt','handN','saya','sleeveN','obi','sleeveR','legL','legR','skirtIn','torso','skirt']
S=4
def poly(ps):
    m=np.zeros((H,W),np.float32)
    for p in ps:
        t=np.zeros((H,W),np.uint8);cv2.fillPoly(t,[(np.array(p,np.float32)*16).round().astype(np.int32)],255,cv2.LINE_AA,4);m=np.maximum(m,t/255.)
    return m
left=np.ones((H,W),np.float32);own={}
for n in ORDER:
    m=poly(P[n])*left;own[n]=m;left=left-m
# ── what each part hides: the region to paint back (its shape), under the parts in front of it
HID={
'torso':[[(404,272),(478,300),(480,616),(430,640),(418,560),(410,470),(402,380),(396,300)],[(470,490),(640,490),(640,640),(470,640)],[(620,300),(672,310),(690,360),(690,430),(676,520),(650,600),(620,620)],[(466,232),(560,206),(600,240),(560,250),(470,245)]],
'skirt':[[(400,640),(470,604),(640,604),(660,660),(500,900),(420,1000),(372,860),(372,770),(380,700)],[(370,700),(420,720),(520,780),(700,900),(710,960),(600,920),(480,830),(380,780)],[(630,600),(700,640),(745,716),(690,720),(620,660)]],
'sleeveN':[[(300,585),(352,606),(352,700),(330,700),(306,670)]],
'handN':[[(345,560),(410,560),(400,670),(344,660)]],
'saya':[[(330,686),(395,712),(395,762),(330,740)]],
'hilt':[],
'head':[[(418,146),(432,90),(470,66),(520,62),(560,80),(588,120),(560,140)],[(465,205),(560,190),(560,262),(480,262)]],
'hatU':[[(404,126),(600,105),(600,166),(560,172),(480,182),(404,184)]],
'legL':[[(404,1130),(484,1130),(484,1300),(404,1300)]],'legR':[[(634,1150),(696,1150),(698,1330),(634,1350)]],
'skirtIn':[[(300,1180),(790,1180),(780,1262),(716,1300),(690,1330),(600,1330),(480,1330),(400,1334),(330,1322),(290,1270)]],
'sleeveR':[[(600,300),(665,290),(690,340),(650,480),(640,640),(610,600)]],
'obi':[],'pony':[],'hatF':[],
}
# where the cloth painted back is taken from: slid from (x+dx, y+dy), tried in this order
DON={'torso':[(75,0),(-75,0),(110,-40),(0,-130),(0,-190),(150,-60),(-120,-60)],'skirt':[(28,105),(36,130),(120,90),(90,170),(-60,120),(-20,150),(40,200)],
'sleeveN':[(60,-90),(70,-40),(90,-120)],'sleeveR':[(75,20),(100,60),(60,120),(120,150)],'handN':[(0,52),(0,40),(0,70)],'saya':[(62,38),(90,54),(-40,-22)],'hilt':[(-20,-10),(-34,-18)],
'hatU':[(-150,18),(110,-8),(150,-15),(-60,10)],'head':[(-20,-30),(-30,-20)],'legL':[(0,78)],'legR':[(0,78)],'skirtIn':[(60,-200),(-60,-220),(0,-260)]}
def blur(v,w,s):
    """a blur of the known pixels only"""
    f=max(1,int(s/3));g=lambda m:cv2.resize(cv2.GaussianBlur(cv2.resize(m,(W//f,H//f),interpolation=cv2.INTER_AREA) if f>1 else m,(0,0),s/f),(W,H),interpolation=cv2.INTER_LINEAR)
    k=g(w);return g(v*w[...,None])/np.maximum(k,1e-6)[...,None],k
def slide(m,dx,dy):
    o=np.zeros_like(m);h,w=m.shape[:2];ys,yd=(slice(max(0,dy),min(h,h+dy)),slice(max(0,-dy),min(h,h-dy)));xs,xd=(slice(max(0,dx),min(w,w+dx)),slice(max(0,-dx),min(w,w-dx)));o[yd,xd]=m[ys,xs];return o
def fill(n,img,known,want,src=None):
    """want painted back: the light of the edges carried in, under the detail (weave, folds) of the cloth next to it"""
    v=img.astype(np.float32);k=known.astype(np.float32);base=np.zeros_like(v);got=np.zeros((H,W),np.float32)
    for s_ in (6,14,30,60,120,260):
        b,w=blur(v,k,s_);t=np.clip(w*6,0,1)*(1-got);base+=b*t[...,None];got+=t
    base/=np.maximum(got,1e-6)[...,None]
    dv,dk=(v,known) if src is None else src
    lo,_=blur(dv,dk.astype(np.float32),22);det=dv-lo;ok=cv2.erode(dk.astype(np.uint8),np.ones((5,5)))>0
    o=v.copy();done=known.copy();acc=np.zeros_like(v);aw=np.zeros((H,W),np.float32)
    rest=want.copy()
    for _ in range(3):
        for dx,dy in DON[n]:
            t=slide(ok,dx,dy)&rest
            if not t.any():continue
            acc[t]=slide(det,dx,dy)[t];rest&=~t
        if not rest.any():break
        # what is painted now can be slid again
        ok=ok|(want&~rest);det=np.where((want&~rest)[...,None],acc,det)
    # the seams between two slides melt
    sm_=cv2.GaussianBlur(acc,(0,0),2.2);e=cv2.morphologyEx(rest.astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((3,3)))
    o[want]=np.clip(base+acc,0,255)[want];return o.astype(np.uint8)
meta={}
def save(n,c,al):
    nb,lb,st,_=cv2.connectedComponentsWithStats((al>.3).astype(np.uint8),connectivity=8)
    small=np.where(st[:,4]<(900 if n!='pony' else 60))[0]
    if len(small):al=np.where(cv2.dilate((np.isin(lb,small)&(lb>0)).astype(np.uint8),np.ones((7,7)))>0,0,al)
    ys,xs=np.where(al>.004);x0,x1,y0,y1=max(0,xs.min()-2),min(W,xs.max()+3),max(0,ys.min()-2),min(H,ys.max()+3)
    c=np.where((cv2.dilate((al>.004).astype(np.uint8),np.ones((5,5)))>0)[...,None],c,0).astype(np.uint8)
    im=np.dstack([c,(al*255).round().astype(np.uint8)])[y0:y1,x0:x1];Image.fromarray(im,'RGBA').save(OUT/f'{n}.png');meta[n]=[int(x0),int(y0),int(x1-x0),int(y1-y0)];print(n,meta[n])
for n in ORDER:
    m=own[n]*a.astype(np.float32);c=col.copy();known=(own[n]>.98)&(a>.98)
    if n=='pony':  # thin hair over the light: only what is dark is hair
        k=np.clip((dist-40)/110,0,1);m=own[n]*np.minimum(a,k).astype(np.float32);c=np.where((k<1)[...,None],np.minimum(c,(46,38,54)),c).astype(np.uint8)
    if HID[n]:
        hid=(poly(HID[n])>.5)&~known&(own[n]<.98)
        front=np.zeros((H,W),bool)
        for q in ORDER[:ORDER.index(n)]:front|=own[q]>.02
        if n in('legL','legR'):
            # the wrappings go on up under the cloth: the shin copied higher
            for dy in (78,156,234,312):
                r=np.roll(col,-dy,0);km=np.roll(known,-dy,0)&hid&~known;c[km]=r[km];known|=km
            hid&=~known|hid
        if n=='head':c[(poly([HID[n][0]])>.5)&~known]=(28,24,38);known|=(poly([HID[n][0]])>.5)
        want=hid&~known
        if n=='skirtIn':
            cl=(own['skirt']>.98)&(a>.98);g=fill(n,c,known,want,(col.astype(np.float32),cl));lo=np.array((38,30,46),np.float32);c[want]=np.clip(lo+(g[want].astype(np.float32)-lo)*.45,0,255).astype(np.uint8)
        elif want.any():c=fill(n,c,known,want)
        soft=cv2.GaussianBlur((hid|known).astype(np.float32),(0,0),1.)
        m=np.maximum(m,np.where(hid,np.minimum(1,soft*1.2),0))
        # the anti-aliased seam between own and hidden is whole
        both=cv2.dilate(hid.astype(np.uint8),np.ones((3,3)))>0;m=np.where(both&(own[n]>.02)&(a>.98),1,m)
    save(n,c,np.clip(m,0,1))
json.dump(meta,open(OUT/'parts.json','w'))
