#define NL 3
#define GAIN 2.
Li light(int i){if(i==0)return Li(vec3(.6,4.4,3.0),vec3(74,56,40),.05,normalize(vec3(1.9,.8,1.2)-vec3(.6,4.4,3.0)),.945);if(i==1)return Li(vec3(-3.6,3.6,2.2),vec3(5,9,30),.2,vec3(0),-2.);return Li(vec3(-2.08,1.02,1.5),vec3(1.1,.45,.14),.03,vec3(0),-2.);}
float grand(vec2 q){float d=box(vec3(q.x,0,q.y-.2),vec3(.74,1,.42),.03);float t=max(length((q-vec2(-.31,-.55))*vec2(1,.62))-.43,q.y-.0);float l=box(vec3(q.x+.5,0,q.y+.45),vec3(.24,1,.6),.04);return smin(smin(d,t,.2),l,.1);}
vec2 map(vec3 p){R=vec2(9,0);U(folds(p-vec3(0,0,-.7)),34.);U(p.y,9.);
 {vec3 q=p-vec3(1.72,0,1.15);q.xz=rot(-.62)*q.xz;float bb=length(q-vec3(0,.9,-.1))-1.75;if(bb<.1){float g=grand(q.xz);float rim=max(abs(q.y-.8)-.16,max(g,-max(g+.03,-(q.y-.78))));U(rim*.8,15.);U(max(abs(q.y-.8)-.006,g+.02)*.8,2.);{float s=.022,k=(floor(q.x/s)+.5)*s;U(max(length(vec2(q.x-k,q.y-.83))-.0012,g+.05),10.);}
  // its lid, held open by the prop
  {vec3 l=q-vec3(-.74,.965,0);l.xy=rot(.62)*l.xy;float gl=grand(vec2(l.x-.74,l.z))+.0;U(max(abs(l.y)-.009,max(gl,l.z-.3))*.7,15.);}U(cap(q,vec3(.62,.93,-.12),vec3(.38,1.72,-.12),.008),2.);
  // the keyboard and the music stand
  U(box(q-vec3(0,.76,.7),vec3(.72,.045,.14),.012),15.);U(box(q-vec3(0,.812,.7),vec3(.64,.012,.09),.003),41.);{float k=floor(q.x/.0236+.5);float m=mod(k,7.);if(m!=2.&&m!=6.&&abs(q.x)<.62)U(box(q-vec3(k*.0236,.832,.665),vec3(.0068,.012,.052),.003),15.);}U(box(q-vec3(0,1.09,.4),vec3(.34,.12,.008),.004),15.);U(box(q-vec3(.0,1.09,.413),vec3(.19,.105,.003),.001),42.);
  vec3 e=vec3(abs(q.x)-.6,q.y,q.z-.42);U(cone(e-vec3(0,.33,0),.33,.035,.07),15.);U(length(e-vec3(0,.03,0))-.035,2.);U(cone(q-vec3(-.45,.33,-.75),.33,.035,.07),15.);U(length(q-vec3(-.45,.03,-.75))-.035,2.);U(box(q-vec3(0,.3,.25),vec3(.05,.32,.02),.01),15.);U(box(q-vec3(0,.05,.33),vec3(.08,.012,.1),.005),2.);
  }else U(bb+.02,0.);}
 rtable(p-vec3(-2.08,0,1.5),.72,.29,12.);tlamp(p-vec3(-2.08,.72,1.5),1.0,17.);coupe(p-vec3(-1.9,.72,1.62),55.);tumbler(p-vec3(-2.27,.72,1.6));
 U(cyl(p-vec3(-1.62,.012,.75),.15,.012,.008),4.);U(cap(p,vec3(-1.62,0,.75),vec3(-1.62,1.45,.75),.009),10.);U(box(p-vec3(-1.62,1.51,.76),vec3(.036,.058,.032),.03),10.);
 return R;}
vec3 sky(vec3 d){return room(d)*.8;}
M mat(vec3 p,vec3 n,float id){if(id==41.){vec3 q=p-vec3(1.72,0,1.15);q.xz=rot(-.62)*q.xz;return M(vec3(.82,.76,.64)*step(.04,abs(fract(q.x/.0236)-.5)*1.-.0+.0>.47?0.:1.),.15,0.,.05,vec3(0));}if(id==42.){return M(vec3(.8,.74,.6)*(fract(p.y*90.)<.12?.35:1.),.7,0.,.03,vec3(0));}return mat0(p,n,id);}
