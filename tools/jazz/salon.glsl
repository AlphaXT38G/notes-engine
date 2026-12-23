#define BULB(i) (i==10.)
#define STEP .85
#define CAM vec3(0,1.18,4.75)
#define TGT vec3(0,1.12,0)
#define FOC 2.1
#define FOCUS 3.4
#define APER .02
#define NL 3
Li light(int i){if(i==0)return Li(vec3(-2.12,1.72,1.1),vec3(5.5,2.9,1.05),.06,vec3(0),-2.);if(i==1)return Li(vec3(2.6,3.3,3.0),vec3(26,14,6.),.06,normalize(vec3(1.95,.5,1.3)-vec3(2.6,3.3,3.0)),.93);return Li(vec3(0,2.4,-1.2),vec3(.5,.8,2.)*3.,.4,vec3(0),-2.);}
vec3 ch(vec3 p){p-=vec3(1.98,0,1.35);p.xz=rot(.5)*p.xz;return p;}
float tuft(vec2 q){q*=vec2(8.2,8.2);vec2 a=vec2(q.x+q.y,q.x-q.y)*.5;vec2 f=abs(fract(a)-.5);float d=length(vec2(.5)-f);return -.02*exp(-d*d*42.)-.009*exp(-min(.5-f.x,.5-f.y)*17.);}
vec2 map(vec3 p){R=vec2(9,0);
 U(p.y,1.);
 // steel window, brick piers
 {float x=abs(p.x);U(box(vec3(x-3.55,p.y-1.6,p.z),vec3(.42,1.7,.16),.01),2.);U(box(vec3(p.x,p.y-.16,p.z),vec3(3.3,.17,.12),.01),3.);U(box(vec3(p.x,p.y-3.22,p.z),vec3(3.3,.3,.14),.01),3.);float k=clamp(floor(p.x/.76+.5),-4.,4.);U(box(vec3(p.x-k*.76,p.y-1.6,p.z),vec3(.016,1.5,.03),.004),3.);float j=clamp(floor((p.y-.33)/.62+.5),0.,4.);U(box(vec3(p.x,p.y-.33-j*.62,p.z),vec3(3.2,.014,.028),.004),3.);}
 // the velvet drapes on both sides
 {float x=abs(p.x);float f=sin(x*31.+sin(p.y*1.3)*.8)*.045;U(max(abs(p.z-.24-f)-.02,abs(x-2.95+.05*sin(p.y))-.4)*.55,4.);}
 // the armchair, buttoned leather
 {vec3 q=ch(p);float bb=box(q-vec3(0,.5,-.02),vec3(.58,.56,.52),0.);if(bb<.12){float d=box(q-vec3(0,.2,.02),vec3(.47,.1,.4),.03);
  U(d,5.);float c=box(q-vec3(0,.38,.07),vec3(.315,.075,.36),.05);c-=.012*smoothstep(.36,0.,length(q.xz-vec2(0,.07)));U(c,5.);
  float w=abs(q.x);float ar=box(vec3(w-.42,q.y-.42,q.z-.02),vec3(.085,.2,.4),.03);ar=smin(ar,length(vec2(w-.445,q.y-.64))-.082>0.?max(length(vec2(w-.445,q.y-.64))-.082,abs(q.z-.02)-.41):max(length(vec2(w-.445,q.y-.64))-.082,abs(q.z-.02)-.41),.03);U(ar*.9,5.);
  vec3 b=q-vec3(0,.72,-.33-(q.y-.5)*.16);float bk=box(b,vec3(.43,.31,.075),.06);if(b.z>0.)bk-=tuft(b.xy)+.01;U(bk*.6,5.);U(max(length(vec2(q.y-1.03,q.z+.44))-.08,w-.45)*.9,5.);U(cyl(vec3(w-.38,q.y-.05,abs(q.z)-.32),.025,.05,.008),7.);
  // brass nails along the arms' fronts
  {vec2 e=vec2(w-.445,q.y-.64);float a=atan(e.y,e.x),k=(floor(a/.3)+.5)*.3;U(length(vec3(e-.07*vec2(cos(k),sin(k)),q.z-.43))-.0065,8.);}}else U(bb+.02,0.);}
 // the floor lamp: brass, a pleated shade
 {vec3 q=p-vec3(-2.12,0,1.1);U(cyl(q-vec3(0,.015,0),.15,.015,.01),8.);U(cap(q,vec3(0),vec3(0,1.75,0),.011),8.);float c=cone(q-vec3(0,1.72,0),.14,.24,.15);if(!noG)U(max(abs(c)-.003,abs(q.y-1.72)-.138)*.8,9.);U(length(vec2(length(q.xz)-.24,q.y-1.582))-.006,8.);U(length(q-vec3(0,1.72,0))-.06,10.);U(cap(q,vec3(.1,1.4,.0),vec3(.1,1.6,0),.0015),8.);U(length(q-vec3(.1,1.39,0))-.009,8.);}
 // a round table: a decanter, two glasses
 {vec3 q=p-vec3(-1.86,0,1.62);U(cyl(q-vec3(0,.6,0),.27,.012,.006),11.);U(length(vec2(length(q.xz)-.272,q.y-.6))-.012,8.);U(cap(q,vec3(0),vec3(0,.6,0),.018),8.);U(cone(q-vec3(0,.02,0),.02,.17,.05),8.);
  if(!noG){vec3 d=q-vec3(-.03,.612,-.05);float a=atan(d.z,d.x);float b=cyl(d-vec3(0,.075,0),.062+.002*cos(a*12.),.075,.02);b=smin(b,cyl(d-vec3(0,.19,0),.017,.05,.004),.05);U(b,50.);U(length(d-vec3(0,.265,0))-.027,51.);vec3 g=q-vec3(.13,.612,.05);float t=max(cone(g-vec3(0,.046,0),.046,.033,.038),-cyl(g-vec3(0,.1,0),.034,.05,.004));U(t,52.);g=q-vec3(.07,.612,.17);t=max(cone(g-vec3(0,.046,0),.046,.033,.038),-cyl(g-vec3(0,.095,0),.034,.05,.004));U(t,52.);}}
 return R;}
vec3 absb(vec3 p,float id){if(id==50.)return p.y<.73?vec3(3,14,46):vec3(.6);if(id==52.)return p.y<.654&&p.y>.622?vec3(4,20,66):vec3(.6);return vec3(.5);}
// the city, far behind the window
vec3 sky(vec3 d){if(d.z>-.02)return room(d);vec2 q=d.xy/-d.z*30.;q.y+=2.;vec3 c=mix(vec3(.10,.055,.13),vec3(.012,.02,.06),smoothstep(-2.,14.,q.y));for(int k=ZERO;k<3;k++){float w=2.6-float(k)*.5,o=float(k)*17.3,i=floor((q.x+o)/w),hh=(4.+9.*h1(i+o))*(1.-.25*float(k))-1.;if(k==2)hh-=2.;vec2 l=vec2(q.x+o-(i+.5)*w,q.y);if(q.y<hh&&abs(l.x)<w*.46){c=mix(vec3(.02,.022,.05),vec3(.006,.007,.018),float(k)*.5);vec2 g=vec2(.3,.44),j=floor(vec2(l.x+9.,q.y+40.)/g),f=fract(vec2(l.x+9.,q.y+40.)/g);float r=h2(j+i*3.1+o);if(r>.8&&f.x>.25&&f.x<.8&&f.y>.25&&f.y<.75)c=mix(vec3(1.7,.85,.3),r>.97?vec3(.5,.9,1.8):vec3(1.9,1.3,.7),h2(j+7.))*(.35+1.1*h2(j+3.));}}
 if(q.y<-.2){vec2 j=floor(q*vec2(1.1,1.8));float r=h2(j);c*=.5;if(r>.86)c+=(r>.95?vec3(2.6,.3,.25):vec3(2.4,1.3,.45))*smoothstep(.3,.1,length(fract(q*vec2(1.1,1.8))-.5));}return c;}
M mat(vec3 p,vec3 n,float id){vec3 z=vec3(0);
 if(id==1.){vec2 q=p.xz*mat2(.707,-.707,.707,.707);float s=step(.5,fract(q.y/.24*.5+floor(q.x/.6)*.5));float k=floor(q.y/.09)+floor(q.x/.6)*7.;float g=fbm(vec3(q.x*3.,q.y*40.,k));return M(mix(vec3(.06,.024,.012),vec3(.19,.08,.036),fract(g*3.))*(.6+.6*h1(k)),.2+.1*vn(p*6.),0.,.05,z);}
 if(id==2.){vec2 q=vec2(p.x+p.z,p.y)/vec2(.22,.075);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);float m=step(f.x,.475)*step(f.y,.43);return M(mix(vec3(.12,.1,.09),vec3(.24,.075,.045)*(.5+.8*h2(floor(q))),m)*(.7+.6*vn(p*50.)),.8,0.,.03,z);}
 if(id==3.)return M(vec3(.018),.4,0.,.05,z);
 if(id==4.)return M(vec3(.15,.009,.02)*(.45+1.4*pow(1.-abs(n.z),2.))*(.8+.4*vn(p*vec3(80,9,80))),1.,0.,0.,z);
 if(id==5.){float g=fbm(p*30.);return M(mix(vec3(.12,.026,.012),vec3(.3,.075,.03),g),.3+.18*vn(p*160.),0.,.055,z);}
 if(id==7.)return M(vec3(.06,.025,.012),.3,0.,.05,z);if(id==8.)return M(vec3(.98,.67,.28),.2,1.,1.,z);
 if(id==9.){float a=atan(p.z-1.1,p.x+2.12);float y=(p.y-1.58)/.28;return M(z,1.,0.,0.,vec3(2.3,1.05,.33)*(.55+.9*exp(-pow((y-.45)*2.2,2.)))*(.85+.15*cos(a*70.)));}
 if(id==10.)return M(z,1.,0.,0.,vec3(12,7,2.6));
 if(id==11.){float v=abs(fbm(p*vec3(7,1,7)+fbm(p*9.)*2.)-.5);return M(mix(vec3(.3,.25,.2),vec3(.02,.025,.022),smoothstep(0.,.05,v)),.1,0.,.05,z);}
 return M(vec3(.1),.5,0.,.04,z);}
