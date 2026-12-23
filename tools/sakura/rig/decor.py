# The scenery in pieces: the valley in three depths, the painter's things in three layers.
# decor.py <site/img/sakura> <out dir> <tools/sakura/src>
import sys,numpy as np,cv2
from PIL import Image
D,O=sys.argv[1:3];SRC=sys.argv[3];K=1536/918
def load(n):
    a=np.array(Image.open(f'{D}/{n}.webp').convert('RGBA')).astype(np.float32);return a
def poly(P,h,w,soft,k=K):
    m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32(np.array(P)*k*w/1536)],255);m=m.astype(np.float32)/255
    return cv2.GaussianBlur(m,(0,0),soft) if soft else m
def out(n,a,al):
    b=a.copy();b[...,3]=a[...,3]*al;Image.fromarray(np.clip(b,0,255).astype(np.uint8)).save(f'{O}/{n}.webp',quality=88,method=4)
v=load('valley');h,w=v.shape[:2]
# the pale walls of the pagoda had gone with the background: small holes shut in the picture get their paint back
S0=np.array(Image.open(f'{SRC}/valley.webp').convert('RGB').resize((w,h),1)).astype(np.float32);v[515:650,:300,:3]=S0[515:650,:300];v[515:650,:300,3]=255  # the mist of the left edge, taken for background by cut.py
n,lb,st,_=cv2.connectedComponentsWithStats((v[...,3]<250).astype(np.uint8),connectivity=4)
ok=np.array([i>0 and st[i,4]<h*w*.0012 and st[i,1]>0 for i in range(n)]);hole=cv2.dilate(ok[lb].astype(np.uint8),np.ones((3,3)))>0;v[hole,:3]=S0[hole]*[.97,.93,.93];v[hole,3]=255
peak=[(405,120),(445,120),(500,200),(530,330),(615,360),(625,400),(720,500),(660,560),(480,545),(300,490),(190,440),(140,410),(150,385),(255,350),(265,300),(275,270),(345,215)]
pm=poly(peak,h,w,7);inner=poly(peak,h,w,0)
# behind the peak: gone where it stands against the sky, kept where the mist takes over
y=np.linspace(0,612,h)[:,None];low=np.clip((y-400)/60,0,1)
front=[(-20,400),(60,392),(140,428),(220,455),(330,508),(420,545),(940,560),(940,640),(-20,640)];fm=poly(front,h,w,9)
hard=np.clip(cv2.GaussianBlur(cv2.dilate(inner,np.ones((9,9))),(0,0),4),0,1)
out('v_back',v,1-hard*(1-low));out('v_peak',v,pm);out('v_front',v,fm)
p=load('paper');h,w=p.shape[:2]
sheet=[(352,102),(400,112),(560,172),(660,200),(744,215),(735,228),(700,232),(690,250),(655,310),(630,330),(622,372),(560,470),(520,522),(470,500),(420,475),(370,445),(320,452),(270,425),(255,395),(200,372),(140,350),(118,362),(90,352),(30,346),(75,285),(135,235),(180,215),(232,185),(250,162),(320,146),(345,130)]
top=[[(200,95),(235,48),(270,40),(330,50),(358,90),(345,128),(310,148),(250,164),(215,152),(197,125)],[(712,222),(780,232),(872,262),(872,300),(790,412),(700,390),(626,362),(626,325),(660,300)],[(538,314),(560,318),(600,350),(640,385),(834,520),(888,555),(884,572),(850,565),(815,540),(610,400),(575,375),(550,345)]]
tm=np.clip(sum(poly(t,h,w,0) for t in top),0,1);tm=cv2.GaussianBlur(tm,(0,0),.8);sm=poly(sheet,h,w,.8)
# the grass below the sheet: the turf around it, slid in from below and darkened by the shadow
rgb=p[...,:3];r_,g_,b_=[rgb[...,i] for i in range(3)];s=w/918
# the true edge of the sheet: pale and hardly coloured; what is drawn on it is a hole to fill
pale=((r_>105)&(r_-g_<62)&(b_>r_*.62)&(b_>g_*.80)&(p[...,3]>200)).astype(np.uint8)
near=(cv2.dilate((sm>.5).astype(np.uint8),np.ones((7,7))));core=cv2.erode((sm>.5).astype(np.uint8),np.ones((int(34*s)|1,)*2))
q=cv2.morphologyEx(((pale&near)|core).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)));q=cv2.morphologyEx(q,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(int(9*s)|1,)*2))
q|=((tm>.02)&(sm>.5)).astype(np.uint8)
C=max(cv2.findContours(q,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea);z=np.zeros((h,w),np.uint8);cv2.drawContours(z,[C],-1,255,-1);sm=cv2.GaussianBlur(z.astype(np.float32)/255,(0,0),.7*s+.3)
# the turf under it: small feathered pieces of the grass around, thrown at random, in the shadow
base=p.copy();lum=rgb.mean(2);green=((g_>b_+8)&(g_>r_-22)&(p[...,3]>250)&(sm<.01)&(tm<.01)).astype(np.float32);R=int(15*s);dens=cv2.blur(green,(2*R+1,)*2)
Y,X=np.where(dens[R:-R,R:-R]>.62);rg=np.random.default_rng(4);yy,xx=np.mgrid[-R:R+1,-R:R+1];f=np.clip(1.25-np.hypot(yy,xx)/R,0,1)[...,None]
T=np.full((h+4*R,w+4*R,3),(40,48,24),np.float32)
for _ in range(int(9*h*w/(R*R*3))):
    i=rg.integers(len(Y));cy,cx=Y[i]+R,X[i]+R;ty,tx=rg.integers(R,h+3*R),rg.integers(R,w+3*R);src=rgb[cy-R:cy+R+1,cx-R:cx+R+1]
    if rg.random()<.5:src=src[:,::-1]
    d=T[ty-R:ty+R+1,tx-R:tx+R+1];d+=(src-d)*f
T=T[2*R:2*R+h,2*R:2*R+w]*.85
turf=poly([(215,70),(350,90),(450,120),(600,165),(740,190),(860,250),(885,330),(840,420),(735,480),(560,500),(480,520),(330,470),(110,440),(90,370),(60,345),(110,240),(130,150)],h,w,2)
m=(cv2.dilate(sm,np.ones((7,7)))>.02)|(cv2.dilate(tm,np.ones((7,7)))>.02);mf=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.2)[...,None];mf=np.maximum(mf,m[...,None]);base[...,:3]=rgb*(1-mf)+T*mf;base[...,3]=np.where(m,255*turf*cv2.erode(np.maximum(sm,poly(top[1],h,w,0)*1.0).astype(np.float32),np.ones((3,3))) if False else np.where(m,255*turf,p[...,3]),p[...,3])
out('p_base',base,1)
S=p.copy();u=tm>.02;S[...,:3]=cv2.inpaint(np.clip(rgb,0,255).astype(np.uint8),(cv2.dilate(tm,np.ones((9,9)))>.02).astype(np.uint8),4,cv2.INPAINT_TELEA).astype(np.float32)*np.where(u,.6,1)[...,None]+np.where(u,.4,0)[...,None]*0+0
S[...,3]=255;out('p_sheet',S,sm);out('p_top',p,tm)
W=np.full((h*2,w*3,3),(96,170,120),np.float32)
for i,n in enumerate(['v_back','v_peak','v_front','p_base','p_sheet','p_top']):
    a=np.array(Image.open(f'{O}/{n}.webp').resize((w,h))).astype(np.float32);q=a[...,3:]/255;r,c=divmod(i,3);W[r*h:r*h+h,c*w:c*w+w]=W[r*h:r*h+h,c*w:c*w+w]*(1-q)+a[...,:3]*q
Image.fromarray(W.astype(np.uint8)).resize((1800,800)).save('o/decor.jpg')
