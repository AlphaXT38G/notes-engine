#define IOR 1.46
#define BULB(i) (i==4.)
#define STEP .92
#define CAM vec3(0,1.52,3.65)
#define TGT vec3(0,1.56,0)
#define FOC 2.05
#define FOCUS 3.4
#define APER .0022
#define NL 4
Li light(int i){if(i<2){float s=i==0?-1.:1.;return Li(vec3(s*1.6,2.115,1.15),vec3(4.6,2.6,1.0),.04,vec3(0),-2.);}if(i==2)return Li(vec3(0,3.6,2.4),vec3(3.2,1.7,.8),.25,vec3(0),-2.);return Li(vec3(1.2,1.03,1.95),vec3(.10,.038,.01),.012,vec3(0),-2.);}
#define REMAP
#define SH .52
uniform sampler2D LB;
// one bottle a cell: x = kind (0 bourbon,1 square whisky,2 wine,3 champagne,4 cognac,5 gin,6 crystal decanter,7 amaro), y = variant, z = chance
vec3 cellOf(vec3 p,out vec3 q){float sd=p.x>0.?1.:0.,x=abs(p.x)-2.16,sh=clamp(floor((p.y-1.043)/SH),0.,2.),w=.15,i=clamp(floor(x/w),-4.,3.);float c=i+sh*13.+sd*100.;float t=mod((i+4.)*(sh==1.?5.:3.)+sh*2.+sd*5.+1.,8.);float r=h1(c+9.);q=vec3(x-(i+.5)*w+(r-.5)*.012,p.y-1.0425-sh*SH,p.z-.175-(h1(c+57.)-.5)*.05);return vec3(t,mod(sh+sd+floor(i*.5+2.),3.),r);}
// ra, H, shoulder, neck radius | neck length, softness, fill, square
void kind(float t,out vec4 a,out vec4 b){int k=int(t+.5);
 if(k==0){a=vec4(.053,.175,.04,.0175);b=vec4(.058,.05,.205,0);}else if(k==1){a=vec4(.046,.198,.035,.017);b=vec4(.064,.03,.215,1);}
 else if(k==2){a=vec4(.043,.215,.045,.0155);b=vec4(.095,.045,.29,0);}else if(k==3){a=vec4(.050,.150,.13,.016);b=vec4(.075,.06,.30,0);}
 else if(k==4){a=vec4(.060,.095,.075,.016);b=vec4(.095,.07,.150,0);}else if(k==5){a=vec4(.045,.205,.028,.019);b=vec4(.045,.035,.238,0);}
 else if(k==6){a=vec4(.050,.15,.027,.021);b=vec4(.040,.022,.125,1);}else{a=vec4(.044,.180,.075,.0155);b=vec4(.07,.05,.235,0);}}
float shell(vec3 b,vec4 k,vec4 e){float l=length(b.xz),r=l;if(e.w>.5){float c=.013;vec2 q=abs(b.xz)-k.x+c;r=mix(length(max(q,0.))+min(max(q.x,q.y),0.)-c+k.x,l,smoothstep(k.y-.012,k.y+k.z,b.y));}
 float y=b.y,z0=k.y-.012,z1=k.y+k.z+.012,top=k.y+k.z+e.x,u=clamp((y-z0)/(z1-z0),0.,1.),nr=k.w*.86;
 float w=u*u*(3.-2.*u),R0=mix(k.x,nr,w),m=6.*u*(1.-u)*(k.x-nr)/(z1-z0);
 // a slightly rounded foot
 R0-=.007*pow(clamp(1.-y/.009,0.,1.),2.);
 vec2 d=vec2((r-R0)/sqrt(1.+m*m),abs(y-top*.5)-top*.5)+.002;float o=min(max(d.x,d.y),0.)+length(max(d,0.))-.002;
 return min(o,length(vec2(l-k.w*.86,b.y-top+.012))-.0042);}
vec4 lab(float t){int k=int(t+.5);return k==0?vec4(.093,.050,.055,0):k==1?vec4(.103,.040,.060,1):k==2?vec4(.098,.042,.05,0):k==3?vec4(.085,.046,.04,0):k==4?vec4(.062,.045,.032,0):k==5?vec4(.112,.036,.07,0):k==6?vec4(0):vec4(.098,.04,.055,0);}
vec4 label(vec3 p){vec3 b;vec3 c=cellOf(p,b);vec4 k,e,l=lab(c.x);if(l.y==0.||b.z<0.)return vec4(0);kind(c.x,k,e);float x=l.w>.5?b.x:(atan(b.x,b.z)+.38+(c.z-.5)*.3)*k.x;x*=sign(p.x);vec2 u=vec2(x/l.y,-(b.y-l.x)/l.z)*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);return texture(LB,(vec2(c.x,c.y)+clamp(u,.003,.997))/vec2(8,3));}
float remap(vec3 p,float id){return id==50.&&label(p).a>.5?40.:id;}
vec2 map(vec3 p){R=vec2(9,0);float ax=abs(p.x);
 // the wall of walnut, two arched niches full of bottles
 vec2 q=vec2(ax-2.16,p.y-2.42);float ar=q.y>0.?length(q)-.62:abs(q.x)-.62;ar=max(ar,.98-p.y);
 float wall=p.z-.34;U(max(wall,-ar)*.8,1.);
 {float px=abs(fract(ax/.94+.5)-.5)*.94-.36,py=abs(p.y-2.12)-.86;vec2 e=vec2(px,py);float fr=length(max(e,0.))+min(max(e.x,e.y),0.);if(ax<1.42)U(max(length(vec2(fr,p.z-.341))-.0055,ax-1.4),2.);}
 U(length(vec2(ar,p.z-.345))-.016,2.);U(length(vec2(ar-.055,p.z-.342))-.006,2.);
 U(max(p.z,ar),3.);
 // shelves, brass edge
 {float y=p.y-1.03;float k=clamp(floor(y/SH+.5),0.,2.);y-=k*SH;float d=max(box(vec3(ax-2.16,y,p.z-.16),vec3(.64,.012,.15),.002),ar);U(d,8.);U(max(cap(vec3(ax-2.16,y,p.z),vec3(-.64,0,.315),vec3(.64,0,.315),.0085),ar),2.);}
 {float bb=box(vec3(ax-2.16,p.y-1.85,p.z-.17),vec3(.61,.83,.13),0.);if(!noG){if(bb>.05)U(bb+.02,0.);else{
  vec3 b;vec3 c=cellOf(p,b);vec4 k,e;kind(c.x,k,e);float o=shell(b,k,e),top=k.y+k.z+e.x,l=length(b.xz);
  if(c.x==6.&&b.y<k.y*.62&&b.y>.012){float h=abs(b.x)>abs(b.z)?b.z:b.x;vec2 u=abs(fract(vec2(h+b.y,h-b.y)/.034)-.5);o+=.0042*max(u.x,u.y)*smoothstep(.012,.02,b.y)*smoothstep(k.y*.62,k.y*.57,b.y);}
  float fill=e.z+(c.z-.6)*.03*(c.x==2.||c.x==3.?0.:1.);
  U(max(o,-max(o+.0032,fill-b.y))*.9,50.);
  // stoppers and foils
  if(c.x==2.)U(max(o-.0009,top-.062-b.y),41.+mod(c.y,2.)*2.);
  else if(c.x==3.){U(max(o-.0011-.0012*vn(b*vec3(260,150,260)),top-.095-b.y)*.8,42.);U(length((b-vec3(0,top+.004,0))*vec3(1,.9,1))-.0205,42.);}
  else if(c.x==0.){U(cyl(b-vec3(0,top+.003,0),.0125,.008,.001),45.);U(cyl(b-vec3(0,top+.02,0),.0205,.0115,.003),c.y==1.?46.:44.);}
  else if(c.x==4.){U(cyl(b-vec3(0,top+.004,0),.017,.006,.002),42.);U(length(b-vec3(0,top+.026,0))-.0205,42.);}
  else if(c.x==5.)U(cyl(b-vec3(0,top-.002,0),.0205,.021,.002)+.0005*cos(atan(b.z,b.x)*30.),47.);
  else if(c.x==6.){float g=length(b-vec3(0,top+.028,0))-.0265;vec3 v=abs(b-vec3(0,top+.028,0));g=max(g,(v.x+v.y+v.z)*.5774-.0222);U(smin(g,cyl(b-vec3(0,top+.002,0),.015,.008,.002),.008),51.);}
  else U(max(o-.0009,top-.034-b.y),c.y==0.?43.:44.);
  if(c.x==1.)U(cyl(b-vec3(0,top-.005,0),.0195,.022,.0025)+.0004*cos(atan(b.z,b.x)*34.),44.);
  float w=.15,f=fract((ax-2.16)/w);U(min(f,1.-f)*w+.009,0.);f=fract((p.y-1.043)/SH);U((1.-f)*SH+.004,0.);}}}
 // the counter: varnished mahogany, a brass rail, a padded front
 U(box(p-vec3(0,.915,1.95),vec3(4,.03,.42),.02),5.);U(box(p-vec3(0,.4,1.9),vec3(4,.5,.36),.01),1.);
 // the pendant lamps
 {vec3 l=vec3(ax-1.6,p.y-2.16,p.z-1.15);float o=length(l*vec3(1,1.25,1))-.17;float d=max(max(abs(o)-.0035,-l.y-.0),l.y-.2)*.75;U(d,9.);U(cyl(l-vec3(0,.15,0),.03,.03,.005),2.);U(cap(l,vec3(0,.17,0),vec3(0,2,0),.004),12.);U(length(l+vec3(0,.045,0))-.04,4.);}
 // on the counter: a whisky, a martini, a candle in red glass
 {vec3 p0=p;float K=1.38;vec3 g=(p-vec3(1.0,.945,1.84))/K;if(!noG){float o=cone(g-vec3(0,.05,0),.05,.036,.042),in_=cyl(g-vec3(0,.112,0),.0365,.05,.004);U((max(o,-in_)-.0006)*K,52.);}
  g=(p-vec3(1.2,.945,1.7))/K;if(!noG){float d=cyl(g-vec3(0,.004,0),.036,.0035,.002);d=smin(d,cap(g,vec3(0,.004,0),vec3(0,.1,0),.0032),.018);float bw=max(abs(cone(g-vec3(0,.137,0),.037,.004,.056))-.0011,g.y-.168);d=smin(d,bw,.006);float lq=max(cone(g-vec3(0,.133,0),.031,.004,.0475),g.y-.158);U(min(d,lq)*K,53.);}U((length(g-vec3(.008,.146,.006))-.0095)*K,23.);U(cap(g,vec3(-.03,.13,0),vec3(.055,.187,.012),.0011)*K,2.);
  g=p-vec3(1.2,.945,1.95);if(!noG){float o=length(g-vec3(0,.04,0))-.045;o=max(o,-g.y);o=max(o,g.y-.075);o=max(o,-(length(g-vec3(0,.046,0))-.039));U(o,54.);}{vec3 v=g-vec3(0,.083,0);v.xz*=1.+max(v.y,0.)*42.;U((length(v*vec3(1,.42,1))-.0085)*.42,4.);};U(cyl(g-vec3(0,.03,0),.02,.026,.003),24.);}
 return R;}
vec3 absb(vec3 p,float id){if(id==50.){vec3 q;vec3 c=cellOf(p,q);vec4 k,e;kind(c.x,k,e);if(c.x==2.)return c.y==1.?vec3(48,44,70):vec3(38,27,75);if(c.x==3.)return c.y==1.?vec3(24,15,52):vec3(34,23,66);
  if(q.y<.008||q.y>e.z+.012)return vec3(1.4,.9,1.3);
  if(c.x==0.)return c.y==1.?vec3(4.5,17,44):vec3(3,12,36);if(c.x==1.)return c.y==1.?vec3(1.4,6.5,21):vec3(3,13,38);if(c.x==4.)return vec3(4,16,42);if(c.x==5.)return c.y==2.?vec3(9,2.4,3.4):c.y==0.?vec3(8,2.6,1.2):vec3(1.1,.6,.7);if(c.x==6.)return vec3(2.4,10,30);
  return c.y==0.?vec3(6,52,56):c.y==1.?vec3(1.5,15,42):vec3(16,26,44);}if(id==51.)return vec3(1);if(id==52.){return p.y>.962&&p.y<1.03?vec3(1.2,6.5,22):vec3(.2,.3,.4);}if(id==53.)return p.y>1.09?vec3(1.,.9,4):vec3(.4);return vec3(4,95,120);}
// what the glass reflects: two tall soft lights of the room, the classic streaks along a bottle
vec3 streak(vec3 d){if(d.z<.02)return vec3(0);vec2 q=d.xy/d.z;float v=smoothstep(-1.1,-.8,q.y)*smoothstep(1.7,1.2,q.y);return vec3(1.,.8,.56)*v*(20.*smoothstep(.19,.10,abs(q.x+1.))+9.*smoothstep(.09,.04,abs(q.x-1.35))+.9*smoothstep(1.5,.2,abs(q.x-.4)));}
vec3 sky(vec3 d){return room(d)+(gR?streak(d):vec3(0));}
vec3 wood(vec3 p,vec3 a,vec3 b){float g=fbm(p*vec3(2.2,22,22)+fbm(p*vec3(1.5,3,3))*3.);float k=fract(g*5.);return mix(a,b,smoothstep(.1,.9,k)*.6+vn(p*vec3(9,260,260))*.35);}
M mat(vec3 p,vec3 n,float id){vec3 z=vec3(0);
 if(id==1.)return M(wood(p.yxz,vec3(.05,.018,.009),vec3(.16,.062,.028)),.42,0.,.04,z);
 if(id==2.)return M(vec3(.98,.66,.28),.28,1.,1.,z);
 if(id==3.){float y=(p.y-1.03)/SH,x=abs(abs(p.x)-2.16)/.62;y-=min(floor(y),2.);float e=(.22+1.9*exp(-y*4.2)+(p.y<2.07?.75*exp(-(1.-y)*7.):0.))*(1.-.5*x*x);return M(z,1.,0.,0.,vec3(1.75,.86,.31)*e*.34);}
 if(id==40.)return M(pow(label(p).rgb,vec3(2.2))*.9,.55,0.,.045,z);
 if(id==41.)return M(vec3(.20,.015,.02),.3,.45,.3,z);if(id==42.)return M(vec3(.95,.66,.27),.3,1.,1.,z);if(id==43.)return M(vec3(.32,.02,.02),.28,.3,.2,z);if(id==44.)return M(vec3(.016),.28,0.,.06,z);if(id==45.)return M(vec3(.45,.27,.13)*(.7+.5*vn(p*700.)),.8,0.,.03,z);if(id==46.)return M(vec3(.26,.12,.05)*(.7+.5*vn(p*vec3(90,900,90))),.4,0.,.05,z);if(id==47.)return M(vec3(.82,.81,.79),.25,1.,1.,z);
 if(id==4.)return M(z,1.,0.,0.,p.y<1.3?mix(vec3(3.4,2.,.75),vec3(2.6,.95,.16),smoothstep(1.02,1.05,p.y)):vec3(9,4.6,1.5));
 if(id==5.)return M(wood(p,vec3(.07,.017,.008),vec3(.26,.075,.03)),.1+.1*vn(p*vec3(6,1,30)),0.,.06,z);
 if(id==7.)return M(vec3(.03,.02,.02),.4,0.,.05,z);if(id==8.)return M(vec3(.05,.02,.012),.2,0.,.06,z);
 if(id==9.&&dot(n,vec3(p.x-sign(p.x)*1.6,p.y-2.14,p.z-1.15))<0.)return M(vec3(.55,.36,.16),.5,.3,.3,z);if(id==9.)return M(vec3(.95,.6,.25),.22,1.,1.,z);
 if(id==12.)return M(vec3(.02),.5,0.,.04,z);
 if(id==23.)return M(vec3(.25,.33,.05),.3,0.,.05,z);if(id==24.)return M(vec3(.9,.7,.5),.6,0.,.03,z);
 return M(vec3(.1),.5,0.,.04,z);}
