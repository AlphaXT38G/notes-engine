#define BULB(i) (i==5.)
#define STEP .8
#define CAM vec3(0,1.4,5.05)
#define TGT vec3(0,1.27,0)
#define FOC 2.15
#define FOCUS 4.3
#define APER .01
#define NL 3
float cs(float a){return cos(a);}
Li light(int i){if(i==0)return Li(vec3(-1.2,4.1,3.4),vec3(66,40,17),.05,normalize(vec3(-2.38,.95,1.1)-vec3(-1.2,4.1,3.4)),.962);if(i==1)return Li(vec3(1.0,4.1,3.5),vec3(66,34,20),.05,normalize(vec3(2.25,.6,1.05)-vec3(1.0,4.1,3.5)),.955);float k=floor(rnd()*9.)-4.;return Li(vec3(k*.75,.07,2.16),vec3(1.3,.55,.17)*13.,.02,vec3(0),-2.);}
vec3 bassP(vec3 p){p-=vec3(-2.4,.16,1.05);p.xz=rot(-.35)*p.xz;p.xy=rot(.1)*p.xy;return p;}
float body2(vec2 q){q.x=abs(q.x);float d=smin(length((q-vec2(0,.36))*vec2(1,1.05))-.325,length(q-vec2(0,.93))-.245,.16);d=min(d,max(q.x-.2,abs(q.y-.65)-.3));return -smin(-d,length(q-vec2(.365,.675))-.165,.05);}
void cym(vec3 p,vec3 c,float r,vec2 t){p-=c;p.xy=rot(t.x)*p.xy;p.yz=rot(t.y)*p.yz;float l=length(p.xz),y=p.y+l*.13;U(min(max(abs(y)-.0018,l-r),max(abs(length(p+vec3(0,.012,0))-.036)-.0015,-p.y))*.7,10.);}
void drum(vec3 p,float r,float h){U(cyl(p,r,h,.006),11.);U(min(cyl(p-vec3(0,h-.008,0),r+.007,.011,.003),cyl(p+vec3(0,h-.008,0),r+.007,.011,.003)),14.);U(cyl(p,r-.004,h+.003,.002),15.);float a=atan(p.z,p.x),n=8.,b=(floor(a/6.2832*n)+.5)/n*6.2832;vec3 q=p;q.xz=rot(b)*q.xz;q.x-=r+.006;if(length(p.xz)<r+.1)U(cap(q,vec3(0,-h*.8,0),vec3(0,h*.8,0),.004),14.);}
vec2 map(vec3 p){R=vec2(9,0);
 // velvet: the great curtain, the swag above it and its gold fringe
 float x=p.x,f=sin(x*13.+sin(x*2.3)*1.6+sin(p.y*.7)*.35)*.075+sin(x*29.+sin(x*5.))*.018;U((p.z-f)*.6,1.);
 {float s=abs(fract(x/1.5)-.5)*2.,e=2.62+.3*s*s+.05*s;float g=.34+.05*sin((p.y-e)*30.*(1.-.35*s)+s*4.)*(1.-s*s*.6)+.05*(1.-s);U(max(abs(p.z-g)-.012,e-p.y)*.55,2.);U(max(abs(p.z-g-.012)-.012,abs(p.y-e+.045)-.05)*.6,3.);U(length(vec2(p.y-e,p.z-g-.02))*.8-.014,10.);}
 U(p.y,4.);
 // footlights
 {float k=clamp(floor(p.x/.75+.5),-4.,4.);vec3 q=p-vec3(k*.75,.07,2.16);U(length(q)-.02,5.);U(max(max(abs(length(q-vec3(0,-.01,0))-.075)-.003,-q.z+.02),-.07-q.y)*.8,10.);}
 // the double bass
 {vec3 q=bassP(p);float bb=box(q-vec3(0,.8,0),vec3(.36,1.02,.2),0.);if(bb<.12){float d2=body2(q.xy);float th=.085+.028*smoothstep(0.,-.16,d2);vec2 w=vec2(d2,abs(q.z)-th);U((min(max(w.x,w.y),0.)+length(max(w,0.))-.008)*.8,16.);U(max(abs(d2)-.012,abs(abs(q.z)-.088)-.008),17.);
  U(box(q-vec3(0,1.3,.055),vec3(.026-.004*(q.y-1.3),.3,.022),.01),17.);U(box(q-vec3(0,1.12,.13+(q.y-1.12)*-.06),vec3(.034-.012*(q.y-1.1),.47,.009),.008)*.9,18.);U(box(q-vec3(0,1.66,.03),vec3(.03,.1,.03),.014),17.);U(length((q-vec3(0,1.78,.02))*vec3(1,1,.9))-.045,17.);
  {float k=q.y>1.665?1.:0.;vec3 t=q-vec3(0,1.62+k*.075,.03);U(cap(vec3(abs(t.x),t.yz),vec3(.02,0,0),vec3(.085,0,0),.006),10.);U(length((t-vec3(sign(t.x)*.095,0,0))*vec3(1,1,2.))*.7-.013,10.);}
  U(box(q-vec3(0,.52,.15),vec3(.075-.25*max(0.,q.y-.52),.055,.006),.004)*.8,19.);U(box(q-vec3(0,.26,.135),vec3(.028+.05*(q.y-.26),.13,.012),.008),18.);
  float g=clamp(floor(q.x/.013),-2.,1.)+.5;U(cap(q,vec3(g*.02,.38,.15),vec3(g*.021,.575,.176),.0016),14.);U(cap(q,vec3(g*.021,.575,.176),vec3(g*.0105,1.6,.105),.0016),14.);U(cap(q,vec3(0,.05,0),vec3(0,-.16,0),.007),14.);}else U(bb+.02,0.);}
 // the drums
 {vec3 q=p-vec3(2.25,.7,1.0);float bb=box(q,vec3(.98,.76,.55),0.);if(bb<.12){vec3 a=p-vec3(2.28,.29,1.15);drum(a.xzy,.28,.17);U(length(vec2(length(a.xy)-.275,a.z-.17))-.013,10.);drum(p-vec3(2.76,.42,1.12),.185,.19);{vec3 t=p-vec3(2.12,.74,1.12);t.yz=rot(-.3)*t.yz;drum(t,.145,.09);}{vec3 t=p-vec3(2.46,.74,1.12);t.yz=rot(-.3)*t.yz;drum(t,.13,.085);}drum(p-vec3(1.74,.58,1.2),.165,.062);
  cym(p,vec3(1.5,.93,1.05),.17,vec2(.05,.12));cym(p,vec3(1.5,.955,1.05),.17,vec2(.05,.12));cym(p,vec3(1.93,1.26,.85),.21,vec2(-.18,.32));cym(p,vec3(2.78,1.16,.85),.25,vec2(.2,.32));
  for(int i=ZERO;i<4;i++){vec3 c=i==0?vec3(1.5,1.0,1.05):i==1?vec3(1.93,1.3,.85):i==2?vec3(2.78,1.2,.85):vec3(1.74,.52,1.2);U(cap(p,vec3(c.x,.2,c.z),c,.0075),14.);vec3 t=p-vec3(c.x,0,c.z);float an=(floor(atan(t.z,t.x)/2.0944)+.5)*2.0944;t.xz=rot(an)*t.xz;U(cap(t,vec3(.0,.34,0),vec3(.2,.01,0),.006),14.);}
  {vec3 t=p-vec3(2.76,.3,1.12);float an=(floor(atan(t.z,t.x)/2.0944)+.5)*2.0944;t.xz=rot(an)*t.xz;U(cap(t,vec3(.195,.15,0),vec3(.2,-.29,0),.006),14.);}U(cap(p,vec3(2.29,.5,1.1),vec3(2.29,.76,1.1),.01),14.);
  U(cap(p,vec3(1.6,.655,1.32),vec3(1.86,.66,1.06),.0065),19.);U(cap(p,vec3(1.66,.655,1.36),vec3(1.9,.66,1.14),.0065),19.);}else U(bb+.02,0.);}
 // the singer's microphone
 {vec3 q=p-vec3(-1.62,0,1.5);U(cyl(q-vec3(0,.012,0),.14,.012,.008),9.);U(cap(q,vec3(0),vec3(0,1.42,0),.0085),14.);vec3 m=q-vec3(0,1.5,.02);m.yz=rot(.25)*m.yz;float d=box(m,vec3(.034,.055,.03),.028);d-=.0028*step(.35,abs(fract(m.y*62.)-.5)*2.)*step(abs(m.x),.03);U(d*.8,14.);U(box(m,vec3(.0355,.007,.0315),.006),10.);}
 return R;}
vec3 absb(vec3 p,float id){return vec3(0);}vec3 sky(vec3 d){return room(d);}
vec3 wd(vec3 p,vec3 a,vec3 b,float s){float g=fbm(p*vec3(26,2.2,26)*s+fbm(p*3.)*2.);return mix(a,b,smoothstep(.1,.9,fract(g*4.))*.6+vn(p*vec3(240,9,240)*s)*.35);}
M mat(vec3 p,vec3 n,float id){vec3 z=vec3(0);
 if(id==1.||id==2.){float s=pow(1.-abs(n.z),2.);float w=.8+.4*vn(p*vec3(70,9,70));vec3 a=id==1.?vec3(.23,.012,.02):vec3(.3,.018,.024);return M(a*w*(.45+1.5*s),1.,0.,0.,z);}
 if(id==3.)return M(vec3(.85,.5,.16)*(.35+.65*step(.4,fract(p.x*75.))),.5,.55,.3,z);
 if(id==4.){float k=floor(p.x/.13);vec3 q=vec3(p.x+h1(k)*7.,p.z*.5+h1(k)*9.,k);float g=fbm(vec3(p.x*34.,p.z*2.+h1(k)*30.,k));vec3 c=mix(vec3(.07,.022,.01),vec3(.24,.09,.036),smoothstep(.2,.8,fract(g*3.)))*(.7+.5*h1(k+3.));c*=smoothstep(0.,.012,abs(fract(p.x/.13)-.5)*-1.+.5)*.8+.2;return M(c,.17+.12*vn(p*vec3(5,1,5)),0.,.05,z);}
 if(id==5.)return M(z,1.,0.,0.,vec3(9,4,1.1));
 if(id==9.)return M(vec3(.02),.35,0.,.05,z);if(id==10.)return M(vec3(.98,.66,.26),.2,1.,1.,z);
 if(id==11.){float g=step(.965,h2(floor(p.xy*340.)+floor(p.z*340.)));return M(vec3(.2,.008,.016)+g*vec3(.5,.18,.1),.16,0.,.07,z);}
 if(id==14.)return M(vec3(.86,.84,.82),.14,1.,1.,z);if(id==15.)return M(vec3(.78,.7,.56),.5,0.,.04,z);
 if(id==16.){vec3 q=bassP(p);vec3 c=wd(q,vec3(.27,.085,.018),vec3(.62,.25,.06),1.);float e=body2(q.xy);c*=mix(.38,1.,smoothstep(0.,-.12,e));vec2 f=vec2(abs(q.x)-.115,q.y-.56);f.x+=sin(f.y*19.)*.02;if(q.z>0.&&min(length(vec2(f.x,max(abs(f.y)-.085,0.)))-.0075,min(length(f-vec2(-.028,.09)),length(f-vec2(.028,-.09)))-.013)<0.)c=vec3(.01);return M(c,.14,0.,.06,z);}
 if(id==17.)return M(wd(bassP(p),vec3(.12,.03,.01),vec3(.3,.09,.028),1.),.15,0.,.06,z);if(id==18.)return M(vec3(.018,.012,.01),.25,0.,.05,z);if(id==19.)return M(vec3(.6,.4,.2),.5,0.,.04,z);
 return M(vec3(.1),.5,0.,.04,z);}
