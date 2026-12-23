#define BULB(i) (i==4.)
#define STEP .92
#define CAM vec3(0,1.52,3.65)
#define TGT vec3(0,1.56,0)
#define FOC 2.05
#define FOCUS 3.4
#define APER .008
#define NL 4
Li light(int i){if(i<2){float s=i==0?-1.:1.;return Li(vec3(s*1.6,2.115,1.15),vec3(4.6,2.6,1.0),.04,vec3(0),-2.);}if(i==2)return Li(vec3(0,3.6,2.4),vec3(3.2,1.7,.8),.25,vec3(0),-2.);return Li(vec3(1.2,1.03,1.95),vec3(.10,.038,.01),.012,vec3(0),-2.);}
vec3 bc(float k){k=h1(k*7.3);return k<.36?vec3(5,17,52):k<.58?vec3(9,34,85):k<.7?vec3(2,9,26):k<.8?vec3(2,3,5):k<.9?vec3(26,14,44):vec3(24,75,60);}
float cellOf(vec3 p,out vec3 q){float sx=sign(p.x),x=abs(p.x)-2.16,sh=clamp(floor((p.y-1.045)/.4),0.,3.),w=.112,i=clamp(floor(x/w),-6.,5.);q=vec3(x-(i+.5)*w,p.y-1.045-sh*.4,p.z-.17);return i+sh*13.+(sx>0.?100.:0.);}
vec2 map(vec3 p){R=vec2(9,0);float ax=abs(p.x);
 // the wall of walnut, two arched niches full of bottles
 vec2 q=vec2(ax-2.16,p.y-2.42);float ar=q.y>0.?length(q)-.62:abs(q.x)-.62;ar=max(ar,.98-p.y);
 float fl=ax<1.42?abs(fract(ax/.142)-.5)*.142:0.;float wall=p.z-.34+(ax<1.4&&p.y>1.2?.02*smoothstep(.071,.03,fl)*.5:0.);U(max(wall,-ar)*.8,1.);
 {float px=abs(fract(ax/.94+.5)-.5)*.94-.36,py=abs(p.y-2.12)-.86;vec2 e=vec2(px,py);float fr=length(max(e,0.))+min(max(e.x,e.y),0.);if(ax<1.42)U(max(length(vec2(fr,p.z-.341))-.0055,ax-1.4),2.);}
 U(length(vec2(ar,p.z-.345))-.016,2.);U(length(vec2(ar-.055,p.z-.342))-.006,2.);
 U(max(p.z,ar),3.);
 // shelves, brass edge
 {float y=p.y-1.03;float k=clamp(floor(y/.4+.5),0.,3.);y-=k*.4;float d=max(box(vec3(ax-2.16,y,p.z-.16),vec3(.64,.012,.15),.002),ar);U(d,8.);U(max(cap(vec3(ax-2.16,y,p.z),vec3(-.64,0,.315),vec3(.64,0,.315),.0085),ar),2.);}
 if(!noG){vec3 b;float c=cellOf(p,b);float r0=h1(c),r1=h1(c+31.),r2=h1(c+57.),top=2.42+sqrt(max(0.,.38-pow(ax-2.16,2.)));float H=.14+.085*r0,ra=.034+.017*r1,ne=.055+.05*r2;
  bool ok=h1(c+77.)>.04&&(p.y<2.2||1.045+1.2+H+ne+.06<top||true);b.x+=(h1(c+9.)-.5)*.012;b.z+=(r2-.5)*.09;
  if(ok&&ax>1.5&&p.z<.5){float bd=r1>.62?box(b-vec3(0,H*.5+.004,0),vec3(ra,H*.5,ra*.8),.012):cyl(b-vec3(0,H*.5+.004,0),ra,H*.5,.01);bd=smin(bd,cyl(b-vec3(0,H+ne*.5,0),.0115,ne*.5+.012,.003),.05);bd=max(bd,ar+.02);U(bd,50.);U(max(cyl(b-vec3(0,H+ne+.012,0),r0>.6?.017:.0145,.017,.003),ar+.02),r0>.6?2.:7.);
   U(max(max(abs(b.x)-ra*.8,abs(b.y-H*.46)-H*.2),max(abs(bd)-.0011,-b.z)),20.+r2*3.);}
  {float w=.112,x=ax-2.16,f=fract(x/w);U(min(f,1.-f)*w+.014,0.);if(R.y==0.&&R.x<.0005)R.x=.002;}}
 // the counter: varnished mahogany, a brass rail, a padded front
 U(box(p-vec3(0,.915,1.95),vec3(4,.03,.42),.02),5.);U(box(p-vec3(0,.4,1.9),vec3(4,.5,.36),.01),1.);
 // the pendant lamps
 {vec3 l=vec3(ax-1.6,p.y-2.16,p.z-1.15);float o=length(l*vec3(1,1.25,1))-.17;float d=max(max(abs(o)-.0035,-l.y-.0),l.y-.2)*.75;U(d,9.);U(cyl(l-vec3(0,.15,0),.03,.03,.005),2.);U(cap(l,vec3(0,.17,0),vec3(0,2,0),.004),12.);U(length(l+vec3(0,.045,0))-.04,4.);}
 // on the counter: a whisky, a martini, a candle in red glass
 {vec3 p0=p;float K=1.38;vec3 g=(p-vec3(1.0,.945,1.84))/K;if(!noG){float o=cone(g-vec3(0,.05,0),.05,.036,.042),in_=cyl(g-vec3(0,.112,0),.0365,.05,.004);U((max(o,-in_)-.0006)*K,52.);}
  g=(p-vec3(1.2,.945,1.7))/K;if(!noG){float d=cyl(g-vec3(0,.004,0),.036,.0035,.002);d=smin(d,cap(g,vec3(0,.004,0),vec3(0,.1,0),.0032),.018);float bw=max(abs(cone(g-vec3(0,.137,0),.037,.004,.056))-.0011,g.y-.168);d=smin(d,bw,.006);float lq=max(cone(g-vec3(0,.133,0),.031,.004,.0475),g.y-.158);U(min(d,lq)*K,53.);}U((length(g-vec3(.008,.146,.006))-.0095)*K,23.);U(cap(g,vec3(-.03,.13,0),vec3(.055,.187,.012),.0011)*K,2.);
  g=p-vec3(1.2,.945,1.95);if(!noG){float o=length(g-vec3(0,.04,0))-.045;o=max(o,-g.y);o=max(o,g.y-.075);o=max(o,-(length(g-vec3(0,.046,0))-.039));U(o,54.);}U(length((g-vec3(0,.085,0))*vec3(1,.45,1))*.5-.0045,4.);U(cyl(g-vec3(0,.03,0),.02,.026,.003),24.);}
 return R;}
vec3 absb(vec3 p,float id){if(id==50.){vec3 q;float c=cellOf(p,q);float H=.14+.085*h1(c),ne=.055+.05*h1(c+57.);return bc(c)*(q.y>H+ne*.35?.25:1.)*.8;}if(id==52.){return p.y>.962&&p.y<1.03?vec3(1.2,6.5,22):vec3(.2,.3,.4);}if(id==53.)return p.y>1.09?vec3(1.,.9,4):vec3(.4);return vec3(4,95,120);}
vec3 sky(vec3 d){return room(d);}
vec3 wood(vec3 p,vec3 a,vec3 b){float g=fbm(p*vec3(2.2,22,22)+fbm(p*vec3(1.5,3,3))*3.);float k=fract(g*5.);return mix(a,b,smoothstep(.1,.9,k)*.6+vn(p*vec3(9,260,260))*.35);}
M mat(vec3 p,vec3 n,float id){vec3 z=vec3(0);
 if(id==1.)return M(wood(p.yxz,vec3(.05,.018,.009),vec3(.16,.062,.028)),.42,0.,.04,z);
 if(id==2.)return M(vec3(.98,.66,.28),.28,1.,1.,z);
 if(id==3.){float y=mod(p.y-1.03,.4)/.4,x=abs(abs(p.x)-2.16)/.62;float e=(.35+1.5*exp(-y*3.4)+.6*exp(-(1.-y)*7.))*(1.-.45*x*x);return M(z,1.,0.,0.,vec3(1.9,.72,.17)*e*.36);}
 if(id==4.)return M(z,1.,0.,0.,p.y<1.3?vec3(26,11,3.2):vec3(9,4.6,1.5));
 if(id==5.)return M(wood(p,vec3(.07,.017,.008),vec3(.26,.075,.03)),.1+.1*vn(p*vec3(6,1,30)),0.,.06,z);
 if(id==7.)return M(vec3(.03,.02,.02),.4,0.,.05,z);if(id==8.)return M(vec3(.05,.02,.012),.2,0.,.06,z);
 if(id==9.&&dot(n,vec3(p.x-sign(p.x)*1.6,p.y-2.14,p.z-1.15))<0.)return M(vec3(.55,.36,.16),.5,.3,.3,z);if(id==9.)return M(vec3(.95,.6,.25),.22,1.,1.,z);
 if(id==12.)return M(vec3(.02),.5,0.,.04,z);
 if(id>=20.&&id<23.){float k=id-20.;vec3 c=k<1.2?vec3(.78,.68,.48):k<1.9?vec3(.05,.045,.05):k<2.5?vec3(.42,.07,.05):vec3(.08,.16,.12);vec3 q;cellOf(p,q);float s=step(.5,fract(q.y*95.))*step(abs(q.x),.018)*step(.45,h2(floor(q.xy*vec2(420,95))));c=mix(c,k<1.2?vec3(.12,.05,.03):vec3(.85,.62,.3),s*.8);return M(c,.6,0.,.03,z);}
 if(id==23.)return M(vec3(.25,.33,.05),.3,0.,.05,z);if(id==24.)return M(vec3(.9,.7,.5),.6,0.,.03,z);
 return M(vec3(.1),.5,0.,.04,z);}
