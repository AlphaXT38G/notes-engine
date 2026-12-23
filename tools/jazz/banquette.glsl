#define NL 4
#define GAIN 3.
Li light(int i){float s=i==0||i==2?-1.:1.;if(i<2)return Li(vec3(s*2.02,1.06,1.55),vec3(1.5,.62,.2),.03,vec3(0),-2.);return Li(vec3(s*2.75,2.28,.22),vec3(1.9,.95,.32),.05,vec3(0),-2.);}
vec2 map(vec3 p){R=vec2(9,0);float ax=abs(p.x);U(p.z,1.);U(p.y,9.);
 {vec3 q=p-vec3(0,.98,.2);float d=box(q,vec3(5,.52,.13),.06);if(q.z>0.)d-=tuft(vec2(p.x,p.y+.06),5.4)*1.5+.012;U(d*.55,5.);U(cap(p,vec3(-5,1.53,.2),vec3(5,1.53,.2),.022),2.);U(box(p-vec3(0,.38,.55),vec3(5,.1,.38),.07)*.95,5.);U(box(p-vec3(0,.14,.5),vec3(5,.14,.33),.01),1.);}
 // round mirrors, sconces
 {vec3 q=vec3(ax-2.75,p.y-2.28,p.z);U(length(vec2(length(q.xy)-.42,q.z-.03))-.022,2.);U(length(vec2(length(q.xy)-.37,q.z-.03))-.006,2.);U(max(length(q.xy)-.41,abs(q.z-.015)-.01),43.);U(length(q-vec3(0,0,.22))-.075,24.);U(cap(q,vec3(0,0,.02),vec3(0,0,.16),.014),2.);}
 for(int i=ZERO;i<2;i++){vec3 c=vec3(i==0?-2.02:2.02,0,1.55);rtable(p-c,.74,.33,12.);tlamp(p-c-vec3(0,.74,0),1.08,17.);coupe(p-c-vec3(.17,.74,.12),i==0?52.:55.);tumbler(p-c-vec3(-.2,.74,.05));}
 return R;}
vec3 sky(vec3 d){return room(d)*.8;}
M mat(vec3 p,vec3 n,float id){if(id==43.)return M(vec3(.8,.5,.2)*(.6+.4*fbm(p*20.)),.75,1.,1.,vec3(0));return mat0(p,n,id);}
