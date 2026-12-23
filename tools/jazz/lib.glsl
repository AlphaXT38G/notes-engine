// what the bars share: bottles, lamps, the armchair, tables, and one table of materials
#define BULB(i) (i==16.)
float frm(vec3 p,vec2 b,float t,float z){vec2 q=abs(p.xy)-b;float d=length(max(q,0.))+min(max(q.x,q.y),0.);return max(abs(d)-t,abs(p.z)-z);}
float gB=0.;vec3 gQ=vec3(0);
vec3 pol(vec3 t,float n){float w=6.28318/n,a=(floor(atan(t.z,t.x)/w)+.5)*w;t.xz=rot(a)*t.xz;return t;}
// a row of bottles: p.y = 0 on the shelf, x within +-hw
void bottles(vec3 p,float hw,float seed){if(noG)return;float bb=box(p-vec3(0,.16,0),vec3(hw,.18,.09),0.);if(bb>.1){U(bb+.02,0.);return;}float w=.112,i=clamp(floor(p.x/w),-floor(hw/w),floor(hw/w)-1.),c=i+seed*17.;vec3 b=vec3(p.x-(i+.5)*w,p.yz);float r0=h1(c),r1=h1(c+31.),r2=h1(c+57.);b.x+=(h1(c+9.)-.5)*.01;float H=.14+.085*r0,ra=.034+.017*r1,ne=.055+.05*r2;
 float bd=r1>.62?box(b-vec3(0,H*.5+.004,0),vec3(ra,H*.5,ra*.8),.012):cyl(b-vec3(0,H*.5+.004,0),ra,H*.5,.01);bd=smin(bd,cyl(b-vec3(0,H+ne*.5,0),.0115,ne*.5+.012,.003),.05);if(bd<R.x){gB=c;gQ=b;}U(bd,50.);U(cyl(b-vec3(0,H+ne+.012,0),r0>.6?.017:.0145,.017,.003),r0>.6?2.:4.);float lb=max(max(abs(b.x)-ra*.8,abs(b.y-H*.46)-H*.2),max(abs(bd)-.0011,-b.z));if(lb<R.x)gQ=b;U(lb,20.+r2*3.);float f=fract(p.x/w);float e=min(f,1.-f)*w+.012;if(abs(p.x)<hw)U(e,0.);}
void tumbler(vec3 g){if(!noG)U(max(cone(g-vec3(0,.06,0),.06,.043,.05),-cyl(g-vec3(0,.135,0),.044,.06,.004)),52.);}
void coupe(vec3 g,float id){if(noG)return;float d=cyl(g-vec3(0,.005,0),.046,.004,.002);d=smin(d,cap(g,vec3(0,.005,0),vec3(0,.13,0),.0042),.022);d=smin(d,max(length(g*vec3(1,1.6,1)-vec3(0,.30,0))-.068,g.y-.186),.01);U(d*.8,id);}
void candle(vec3 g){if(!noG){float o=length(g-vec3(0,.04,0))-.045;o=max(max(o,-g.y),g.y-.075);U(max(o,-(length(g-vec3(0,.046,0))-.039)),53.);}U(length((g-vec3(0,.085,0))*vec3(1,.45,1))*.5-.0045,16.);U(cyl(g-vec3(0,.03,0),.02,.026,.003),14.);}
void rtable(vec3 q,float h,float r,float id){float bb=cyl(q-vec3(0,h*.5,0),r+.02,h*.5+.02,0.);if(bb>.1){U(bb+.02,0.);return;}U(cyl(q-vec3(0,h-.012,0),r,.012,.005),id);U(length(vec2(length(q.xz)-r,q.y-h+.012))-.012,2.);U(cap(q,vec3(0),vec3(0,h,0),.02),2.);U(cone(q-vec3(0,.02,0),.02,r*.62,.05),2.);}
void tlamp(vec3 q,float k,float id){q/=k;float bb=cyl(q-vec3(0,.2,0),.14,.22,0.);if(bb>.1){U((bb+.02)*k,0.);return;}U(cone(q-vec3(0,.012,0),.012,.07,.05)*k,2.);U(cap(q,vec3(0),vec3(0,.3,0),.008)*k,2.);if(!noG)U(max(abs(cone(q-vec3(0,.31,0),.075,.125,.07))-.002,abs(q.y-.31)-.073)*.8*k,id);U((length(q-vec3(0,.3,0))-.026)*k,16.);}
void stool(vec3 q,float h,float id){float bb=cyl(q-vec3(0,h*.5,0),.21,h*.5+.02,0.);if(bb>.1){U(bb+.02,0.);return;}U(cyl(q-vec3(0,h-.05,0),.18,.05,.035),id);U(length(vec2(length(q.xz)-.182,q.y-h+.085))-.01,2.);U(cap(q,vec3(0),vec3(0,h-.1,0),.021),2.);U(length(vec2(length(q.xz)-.13,q.y-.28))-.009,2.);U(cone(q-vec3(0,.015,0),.015,.2,.06),2.);}
float tuft(vec2 q,float k){q*=k;vec2 a=vec2(q.x+q.y,q.x-q.y)*.5,f=abs(fract(a)-.5);float d=length(vec2(.5)-f);return -.02*exp(-d*d*42.)-.009*exp(-min(.5-f.x,.5-f.y)*17.);}
void chair(vec3 q,float id){float bb=box(q-vec3(0,.5,-.02),vec3(.58,.6,.54),0.);if(bb>.12){U(bb+.02,0.);return;}U(box(q-vec3(0,.2,.02),vec3(.47,.1,.4),.03),id);U(box(q-vec3(0,.38,.07),vec3(.315,.075,.36),.05)-.012*smoothstep(.36,0.,length(q.xz-vec2(0,.07))),id);float w=abs(q.x),ro=max(length(vec2(w-.445,q.y-.64))-.082,abs(q.z-.02)-.41);U(smin(box(vec3(w-.42,q.y-.42,q.z-.02),vec3(.085,.2,.4),.03),ro,.03)*.9,id);vec3 b=q-vec3(0,.72,-.33-(q.y-.5)*.16);float bk=box(b,vec3(.43,.31,.075),.06);if(b.z>0.)bk-=tuft(b.xy,8.2)+.01;U(bk*.6,id);U(max(length(vec2(q.y-1.03,q.z+.44))-.08,w-.45)*.9,id);U(cyl(vec3(w-.38,q.y-.05,abs(q.z)-.32),.025,.05,.008),4.);vec2 e=vec2(w-.445,q.y-.64);float a=atan(e.y,e.x),k=(floor(a/.3)+.5)*.3;U(length(vec3(e-.07*vec2(cos(k),sin(k)),q.z-.43))-.0065,2.);}
float folds(vec3 p){float x=p.x;return (p.z-sin(x*13.+sin(x*2.3)*1.6+sin(p.y*.7)*.35)*.075-sin(x*29.+sin(x*5.))*.018)*.6;}
vec3 bcol(float k){k=h1(k*7.3);return k<.36?vec3(5,17,52):k<.58?vec3(9,34,85):k<.7?vec3(2,9,26):k<.8?vec3(2,3,5):k<.9?vec3(26,14,44):vec3(24,75,60);}
vec3 absb(vec3 p,float id){if(id==50.)return bcol(gB)*(gQ.y>.24?.25:.8);if(id==52.)return vec3(1.2,6.5,22);if(id==53.)return vec3(4,95,120);if(id==54.)return vec3(3,22,14)*1.4;if(id==55.)return vec3(22,8,3);return vec3(.5);}
vec3 wood(vec3 p,vec3 a,vec3 b){float g=fbm(p*vec3(2.2,22,22)+fbm(p*vec3(1.5,3,3))*3.);return mix(a,b,smoothstep(.1,.9,fract(g*5.))*.6+vn(p*vec3(9,260,260))*.35);}
float vein(vec3 p){return abs(fbm(p*vec3(2.2,1.4,2.2)+fbm(p*4.)*2.2)-.5);}
M vel(vec3 a,vec3 p,vec3 n){return M(a*(.45+1.5*pow(1.-abs(n.z),2.))*(.8+.4*vn(p*vec3(80,9,80))),1.,0.,0.,vec3(0));}
M mat0(vec3 p,vec3 n,float id){vec3 z=vec3(0);
 if(id==1.)return M(wood(p.yxz,vec3(.05,.018,.009),vec3(.16,.062,.028)),.35,0.,.04,z);
 if(id==2.)return M(vec3(.98,.66,.28),.24,1.,1.,z);
 if(id==3.)return M(wood(p,vec3(.07,.017,.008),vec3(.26,.075,.03)),.12+.1*vn(p*vec3(6,1,30)),0.,.06,z);
 if(id==4.)return M(vec3(.018),.4,0.,.05,z);
 if(id==5.)return vel(vec3(.23,.012,.022),p,n);if(id==6.)return vel(vec3(.012,.12,.07),p,n);if(id==34.)return vel(vec3(.022,.04,.115),p,n);
 if(id==7.)return M(mix(vec3(.12,.026,.012),vec3(.3,.075,.03),fbm(p*30.)),.3+.18*vn(p*160.),0.,.055,z);
 if(id==8.){vec2 q=vec2(p.x+p.z,p.y)/vec2(.23,.078);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);float m=step(f.x,.47)*step(f.y,.42),h=h2(floor(q));return M(mix(vec3(.13,.11,.1),mix(vec3(.26,.075,.045),vec3(.13,.05,.04),h)*(.55+.7*h2(floor(q)+3.)),m)*(.6+.7*fbm(p*34.)),.8,0.,.03,z);}
 if(id==9.){float k=floor(p.x/.13);float g=fbm(vec3(p.x*34.,p.z*2.+h1(k)*30.,k));vec3 c=mix(vec3(.06,.022,.01),vec3(.2,.08,.034),smoothstep(.2,.8,fract(g*3.)))*(.7+.5*h1(k+3.));return M(c*(smoothstep(.0,.012,.5-abs(fract(p.x/.13)-.5))*.8+.2),.2+.12*vn(p*5.),0.,.05,z);}
 if(id==10.)return M(vec3(.86,.84,.82),.14,1.,1.,z);
 if(id==11.){float v=vein(p);return M(mix(vec3(.035,.11,.07),vec3(.008,.048,.032),smoothstep(0.,.05,v)),.1,0.,.05,z);}
 if(id==12.){float v=vein(p*1.6);return M(mix(vec3(.5,.42,.32),vec3(.018,.016,.016),smoothstep(0.,.03,v)),.08,0.,.05,z);}
 if(id==13.)return M(vec3(.09,.035,.025)*(.8+.4*fbm(p*6.)),.8,0.,.03,z);if(id==14.)return M(vec3(.78,.68,.5),.5,0.,.04,z);if(id==15.)return M(vec3(.008),.05,0.,.055,z);
 if(id==16.)return M(z,1.,0.,0.,vec3(9,4.4,1.4));if(id==17.)return M(z,1.,0.,0.,vec3(.95,.12,.05)*(.7+.8*vn(vec3(p.y*9.))));if(id==24.)return M(z,1.,0.,0.,vec3(1.7,.8,.27));
 if(id==18.)return M(z,1.,0.,0.,vec3(6,.55,1.5));if(id==19.)return M(z,1.,0.,0.,vec3(6,2.2,.35));if(id==33.)return M(z,1.,0.,0.,vec3(.35,3.6,3.4));
 if(id>=20.&&id<23.){float k=id-20.;vec3 c=k<1.2?vec3(.78,.68,.48):k<1.9?vec3(.05,.045,.05):k<2.5?vec3(.42,.07,.05):vec3(.08,.16,.12);float s=step(.5,fract(gQ.y*95.))*step(abs(gQ.x),.018)*step(.45,h2(floor(gQ.xy*vec2(420,95))));return M(mix(c,k<1.2?vec3(.12,.05,.03):vec3(.85,.62,.3),s*.8),.6,0.,.03,z);}
 if(id==25.){float k=floor(p.x/.0065),h=h1(k+floor(p.y/.36)*91.);vec3 c=h<.25?vec3(.5,.42,.3):h<.45?vec3(.03):h<.6?vec3(.35,.05,.03):h<.75?vec3(.04,.1,.2):h<.87?vec3(.45,.2,.03):vec3(.05,.17,.12);return M(c*(.6+.5*h1(k+7.))*(.35+.65*smoothstep(.0,.25,.5-abs(fract(p.x/.0065)-.5))),.45,0.,.04,z);}
 if(id==26.)return M(vec3(.025,.022,.02),.7,0.,.03,z);if(id==27.)return M(z,1.,0.,0.,vec3(5,1.5,.25));
 if(id==28.){float y=(p.y-.3)/.45;return M(z,1.,0.,0.,mix(vec3(9,3.6,.7),vec3(4,.6,.05),clamp(y,0.,1.))*(.5+fbm(p*vec3(14,7,14))));}
 if(id==29.)return M(vec3(.05,.025,.015)+vec3(.0),.9,0.,.03,step(.62,fbm(p*22.))*vec3(2.2,.4,.05));
 if(id==30.){float x=p.x,k=floor(x/.034+.35*sin(floor(p.y/.36)*3.)),h=h1(k+floor(p.y/.36)*51.);vec3 c=h<.3?vec3(.2,.03,.025):h<.5?vec3(.03,.08,.06):h<.7?vec3(.16,.08,.03):h<.85?vec3(.03,.04,.1):vec3(.35,.27,.17);float y=fract(p.y/.36);float g=step(abs(abs(y-.4)-.17),.008)+step(abs(y-.4),.03)*step(.5,fract(p.x*140.));M m=M(c,.5,0.,.04,z);if(g>.5&&h<.85)m=M(vec3(.9,.6,.24),.3,.7,.5,z);return m;}
 if(id==31.){vec3 c=wood(p.zyx*vec3(1,1,1),vec3(.12,.05,.02),vec3(.34,.16,.07));return M(c,.5,0.,.04,z);}
 if(id==32.)return M(z,1.,0.,0.,vec3(1.1,.42,.1)*.75);
 return M(vec3(.1),.5,0.,.04,z);}
vec3 city(vec3 d){vec2 q=d.xy/-d.z*30.;q.y+=2.;vec3 c=mix(vec3(.12,.05,.11),vec3(.010,.016,.05),smoothstep(-2.,14.,q.y));for(int k=ZERO;k<3;k++){float w=2.6-float(k)*.5,o=float(k)*17.3,i=floor((q.x+o)/w),hh=(4.+9.*h1(i+o))*(1.-.25*float(k))-1.;if(k==2)hh-=2.;vec2 l=vec2(q.x+o-(i+.5)*w,q.y);if(q.y<hh&&abs(l.x)<w*.46){c=mix(vec3(.02,.022,.05),vec3(.006,.007,.018),float(k)*.5);vec2 g=vec2(.3,.44),j=floor(vec2(l.x+9.,q.y+40.)/g),f=fract(vec2(l.x+9.,q.y+40.)/g);float r=h2(j+i*3.1+o);if(r>.8&&f.x>.25&&f.x<.8&&f.y>.25&&f.y<.75)c=mix(vec3(1.7,.85,.3),r>.97?vec3(.5,.9,1.8):vec3(1.9,1.3,.7),h2(j+7.))*(.35+1.1*h2(j+3.));}}return c;}
#define CAM vec3(0,1.45,4.6)
#define TGT vec3(0,1.38,0)
#define FOC 2.1
#define FOCUS 3.5
#define APER .009
#define STEP .85
