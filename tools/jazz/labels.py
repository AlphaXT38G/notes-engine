# the labels of the bottles: invented houses, one column per kind of bottle, three rows of variants
from PIL import Image,ImageDraw,ImageFont
import random
random.seed(4);F='C:/Windows/Fonts/';CW,CH=320,400
def f(n,s):
    try:return ImageFont.truetype(F+n,s)
    except OSError:return ImageFont.truetype(F+'georgiab.ttf',s)
asp=[(.05,.055),(.040,.06),(.042,.05),(.046,.04),(.045,.032),(.036,.07),(.04,.04),(.04,.055)]
cream,ink,gold,black=(226,211,176),(38,26,20),(190,140,62),(20,18,18)
T=[[('OLD HARBOR','Straight Bourbon','12',cream,ink,'r'),('Copper Lane','Kentucky Rye','8',(205,176,126),(70,24,14),'r'),('BELLWOOD','Small Batch','10',black,gold,'r')],
[('No. 27','Sour Mash Whiskey','27',black,(228,222,208),'r'),('STONEFIELD','Single Malt','16',cream,(28,50,42),'r'),('HOLLIS','Blended Scotch','12',(110,24,22),(236,214,160),'r')],
[('Château Lorme','Grand Vin','2009',(236,228,206),ink,'r'),('Clos du Merle','Saint-Aubert','2012',(236,228,206),(100,22,28),'r'),('Domaine Vauclair','Réserve','2005',(222,206,168),ink,'r')],
[('Delaunoy','Brut','Champagne',(214,176,96),ink,'o'),('Marsac','Blanc de Blancs','1998',cream,(30,60,44),'o'),('Delaunoy','Rosé','Champagne',black,gold,'o')],
[('VERNOY','Cognac XO','Extra',(24,20,24),gold,'o'),('Armand Tessier','Fine Cognac','VSOP',cream,(96,30,22),'o'),('VERNOY','Napoléon','Vieille',(92,18,24),(232,196,120),'o')],
[('SAINT ELME','London Dry Gin','No. 4',(232,232,226),(24,48,84),'a'),('NORDLYS','Vodka','40',(214,222,226),(40,44,52),'a'),('Juniper Row','Distilled Gin','47',(38,72,66),(232,220,184),'a')],
[('','','',cream,ink,'n')]*3,
[('AMARO','Vecchia Riva','1884',(168,28,24),(244,226,184),'a'),('Rosalba','Aperitivo','Bitter',cream,(168,28,24),'a'),('Fernetto','Erbe Alpine','1902',(28,58,42),(230,204,140),'a')]]
A=Image.new('RGBA',(CW*8,CH*3),(0,0,0,0))
for t,col in enumerate(T):
    for v,(a,b,c,bg,fg,sh) in enumerate(col):
        if sh=='n':continue
        w=640;h=int(640*asp[t][1]/asp[t][0]);I=Image.new('RGBA',(w,h),bg+(255,));d=ImageDraw.Draw(I)
        def tx(y,s,n,z,col=fg,mw=.8):
            g=f(n,z)
            while d.textlength(s,font=g)>w*mw:z-=2;g=f(n,z)
            d.text((w/2,y*h),s,font=g,fill=col,anchor='mm')
        M=Image.new('L',(w,h),0);m=ImageDraw.Draw(M)
        ac=gold if sum(bg)>200 or bg==black else fg
        if sh=='o':
            m.ellipse((0,0,w-1,h-1),fill=255)
            for k,q in((16,7),(34,3)):d.ellipse((k,k,w-k,h-k),outline=ac,width=q)
            tx(.27,c,'georgiai.ttf',50);tx(.5,a,'BOD_B.TTF' if a.isupper() else 'georgiab.ttf',120,mw=.78);tx(.72,b,'georgiai.ttf',58,mw=.6)
        else:
            if sh=='a':m.rectangle((0,w*.32,w,h),fill=255);m.ellipse((0,0,w-1,w*.64),fill=255)
            else:m.rounded_rectangle((0,0,w-1,h-1),14,fill=255)
            if sh=='r':
                for k,q in((20,7),(36,3)):d.rectangle((k,k,w-k,h-k),outline=ac,width=q)
            else:
                d.line((26,h-26,w-26,h-26),fill=ac,width=8);d.arc((22,22,w-22,w*.64+20),180,360,fill=ac,width=8);d.line((24,w*.33,24,h-26),fill=ac,width=8);d.line((w-24,w*.33,w-24,h-26),fill=ac,width=8)
            y=.19 if sh=='r' else .23
            r=50;d.ellipse((w/2-r,y*h-r,w/2+r,y*h+r),outline=ac,width=6)
            for k in range(8):
                import math;x=math.cos(k*math.pi/4)*36;z=math.sin(k*math.pi/4)*36;d.line((w/2,y*h,w/2+x,y*h+z),fill=ac,width=5)
            tx(.43,a,'BOD_B.TTF' if a.isupper() else 'georgiab.ttf',118,mw=.82)
            d.line((w*.18,.535*h,w*.82,.535*h),fill=ac,width=5);tx(.61,b,'georgiai.ttf',62,mw=.76);tx(.75,c,'georgiab.ttf',72);tx(.88,'70 cl   40% vol.','georgia.ttf',30)
        # paper: a slight grain
        px=I.load()
        for _ in range(9000):
            x,y=random.randrange(w),random.randrange(h);k=random.uniform(.9,1.06);p=px[x,y];px[x,y]=tuple(min(255,int(q*k)) for q in p[:3])+(255,)
        I.putalpha(M);A.paste(I.resize((CW,CH),3),(t*CW,v*CH))
A.save('labels.png')
