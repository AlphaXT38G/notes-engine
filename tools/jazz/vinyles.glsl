#define NL 3
#define GAIN 3.
Li light(int i){if(i==0)return Li(vec3(-2.25,2.55,.95),vec3(6,3.1,1.2),.08,vec3(0),-2.);if(i==1)return Li(vec3(1.75,2.55,.95),vec3(5,2.5,.95),.08,vec3(0),-2.);return Li(vec3(1.95,.72,1.5),vec3(.5,.16,.03),.05,vec3(0),-2.);}
void woof(vec3 q,float r){float l=length(q.xy);U(max(abs(q.z+.5*(r-l)*.7+.0)-.004,l-r)*.8,26.);U(length(vec2(l-r,q.z-.004))-.012,4.);U(length(q+vec3(0,0,r*.36))-r*.3,4.);float a=atan(q.y,q.x),k=(floor(a/.7854)+.5)*.7854;U(length(q-vec3(cos(k)*r*1.0,sin(k)*r*1.0,.014))-.006,2.);}
vec2 map(vec3 p){R=vec2(9,0);U(p.z,1.);U(p.y,9.);
 // the wall of records
 {vec3 q=p-vec3(-2.55,0,.2);float bb=box(q-vec3(0,1.6,0),vec3(1.05,1.62,.2),0.);if(bb<.1){float j=clamp(floor(q.y/.36),0.,8.),y=q.y-(j+.5)*.36;float cx=clamp(floor(q.x/.5+.5),-2.,2.)*.5;U(box(vec3(q.x,q.y-floor(q.y/.36+.5)*.36,q.z),vec3(1.03,.013,.17),.002),3.);U(box(vec3(q.x-cx,q.y-1.6,q.z),vec3(.013,1.6,.17),.002),3.);float k=floor(p.x/.0065);float h=h1(k+j*91.);U(box(vec3(q.x,y+.02,q.z+.02+.012*h),vec3(1.02,.143,.13),.0)*.8,25.);
  }else U(bb+.02,0.);}
 // two great loudspeakers of walnut, their horns; an amplifier with its tubes alight
 {vec3 q=p-vec3(2.38,0,.4);U(max(box(q-vec3(0,.82,0),vec3(.42,.78,.3),.012),-min(length(q.xy-vec2(0,.5))-.27,length(q.xy-vec2(0,1.12))-.19)+max(0.,.12-q.z)*9.),1.);U(frm(q-vec3(0,.82,.302),vec2(.405,.765),.005,.004),2.);U(box(q-vec3(0,.82,.17),vec3(.4,.76,.02),.0),26.);woof(q-vec3(0,.5,.3),.27);woof(q-vec3(0,1.12,.3),.19);
  vec3 h=q-vec3(0,1.82,.16);float s=h.z+.12;vec2 w=vec2(.06+.75*s*s+.4*s,.03+.42*s*s+.18*s);float hh=box(vec3(h.xy,0),vec3(w,1.),0.);hh=max(abs(max(abs(h.x)-w.x,abs(h.y)-w.y))-.008,abs(h.z-.05)-.18);U(hh*.55,2.);U(cyl(h.xzy+vec3(0,.2,0),.08,.08,.01),4.);U(box(q-vec3(0,1.63,.1),vec3(.14,.04,.12),.01),1.);}
 {vec3 q=p-vec3(1.9,0,1.45);U(box(q-vec3(0,.36,0),vec3(.42,.02,.2),.006),3.);U(cap(vec3(abs(q.x),q.y,abs(q.z)),vec3(.36,0,.15),vec3(.36,.36,.15),.014),4.);U(box(q-vec3(0,.44,0),vec3(.24,.055,.15),.012),2.);float k=clamp(floor(q.x/.105+.5),-2.,2.);vec3 t=q-vec3(k*.105,.56,-.02);U(cap(t,vec3(0,-.03,0),vec3(0,.035,0),.011),27.);if(!noG)U(max(abs(cap(t,vec3(0,-.05,0),vec3(0,.05,0),.034))-.002,-t.y-.06),51.);U(cyl(t+vec3(0,.065,0),.036,.012,.003),4.);U(box(q-vec3(0,.53,-.1),vec3(.2,.045,.04),.008),4.);U(cyl((q-vec3(-.12,.44,.155)).xzy,.022,.012,.004),4.);U(cyl((q-vec3(.12,.44,.155)).xzy,.022,.012,.004),4.);tumbler(q-vec3(.33,.38,.08));}
 for(int i=ZERO;i<2;i++){vec3 q=p-vec3(i==0?-2.25:1.75,2.62,.95);U(max(abs(cone(q,.09,.19,.05))-.003,abs(q.y)-.088)*.8,2.);U(length(q+vec3(0,.03,0))-.035,16.);U(cap(q,vec3(0,.08,0),vec3(0,3,0),.004),4.);}
 return R;}
vec3 sky(vec3 d){return room(d)*.8;}
M mat(vec3 p,vec3 n,float id){return mat0(p,n,id);}
