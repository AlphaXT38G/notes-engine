#define NL 5
#define GAIN 3.
Li light(int i){if(i<3)return Li(vec3(i==0?-2.5:i==1?-2.12:-1.82,i==0?2.35:i==1?2.62:2.2,i==1?.7:.95),vec3(1.7,.85,.28),.03,vec3(0),-2.);if(i==3)return Li(vec3(2.55,1.4+rnd()*1.3,.3),vec3(3.6,.5,1.0),.06,vec3(0),-2.);return Li(vec3(2.05,1.03,1.45),vec3(.16,.06,.016),.012,vec3(0),-2.);}
float seg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
void barrel(vec3 q,float s){float r=.36*(1.-.35*q.z*q.z);U(max(length(q.xy)-r,abs(q.z)-.42)*.9,31.);float g=min(min(abs(q.z-.38),abs(q.z-.27)),min(abs(q.z+.27),abs(q.z+.38)));U(max(abs(length(q.xy)-r-.002)-.004,g-.018),4.);U(max(max(abs(length(q.xy)-r+.012)-.012,.405-q.z),q.z-.45),31.);}
vec2 map(vec3 p){R=vec2(9,0);U(p.z-.012*fbm(p*9.),8.);U(p.y,9.);
 for(int i=ZERO;i<3;i++){vec3 c=i==0?vec3(-2.74,.36,.75):i==1?vec3(-2.0,.36,.75):vec3(-2.37,.985,.7);barrel(p-c,float(i));}
 U(box(p-vec3(-2.6,1.62,.16),vec3(.8,.018,.15),.004),3.);U(cap(vec3(abs(p.x+2.6),p.yz),vec3(.6,1.6,.02),vec3(.6,1.6,.3),.01),4.);U(cap(vec3(abs(p.x+2.6),p.yz),vec3(.6,1.42,.02),vec3(.6,1.6,.28),.01),4.);bottles(p-vec3(-2.6,1.64,.17),.67,2.);
 for(int i=ZERO;i<3;i++){vec3 l=light(i).p;vec3 q=p-l;U(length(q*vec3(1,.75,1))-.034,16.);U(cyl(q-vec3(0,.07,0),.018,.03,.004),2.);U(cap(q,vec3(0,.08,0),vec3(0,3,0),.004),4.);}
 // the neon sign, letters one under the other on an iron plate
 U(box(p-vec3(2.55,1.93,.1),vec3(.24,.86,.02),.02),4.);U(frm(p-vec3(2.55,1.93,.15),vec2(.205,.825),.007,.007),19.);
 {vec2 q=p.xy-vec2(2.55,2.53);float d=9.;d=min(d,seg(q,vec2(.05,.15),vec2(.05,-.07)));vec2 h=q-vec2(-.015,-.07);d=min(d,h.y<0.?abs(length(h)-.065):9.);d=min(d,seg(q,vec2(-.03,.15),vec2(.1,.15)));q.y+=.4;d=min(d,min(seg(q,vec2(-.1,-.14),vec2(0,.15)),seg(q,vec2(.1,-.14),vec2(0,.15))));d=min(d,seg(q,vec2(-.06,-.03),vec2(.06,-.03)));for(int k=ZERO;k<2;k++){q.y+=.4;d=min(d,min(seg(q,vec2(-.09,.14),vec2(.09,.14)),min(seg(q,vec2(.09,.14),vec2(-.09,-.14)),seg(q,vec2(-.09,-.14),vec2(.09,-.14)))));}U(length(vec2(d,p.z-.17))-.0125,18.);}
 {vec3 q=p-vec3(2.05,.0,1.45);vec3 b=q-vec3(0,.46,0);float r=.32*(1.-.3*b.y*b.y);U(max(length(b.xz)-r,abs(b.y)-.45)*.9,31.);float g=min(abs(abs(b.y)-.4),abs(abs(b.y)-.2));U(max(abs(length(b.xz)-r-.002)-.004,g-.02),4.);candle(q-vec3(.0,.915,.0));tumbler(vec3(abs(q.x)-.17,q.y-.915,q.z-.07));}
 return R;}
vec3 sky(vec3 d){return room(d)*.7;}
M mat(vec3 p,vec3 n,float id){return mat0(p,n,id);}
