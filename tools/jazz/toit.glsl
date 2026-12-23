#define NL 3
#define GAIN 2.
#undef APER
#define APER .02
float cat(float x,float s){float u=fract(x/1.7+s)-.5;return 2.62-.32*(1.-4.*u*u);}
Li light(int i){if(i==0){float k=floor(rnd()*24.)-12.;float x=(k+.5)*.28;return Li(vec3(x,cat(x,.2)-.05,.9),vec3(.16,.075,.024)*24.,.02,vec3(0),-2.);}if(i==1)return Li(vec3(2.02,1.16,1.5),vec3(.5,.2,.06),.02,vec3(0),-2.);return Li(vec3(-2.0,.35,1.6),vec3(1.4,.55,.17),.04,vec3(0),-2.);}
void lantern(vec3 q,float k){q/=k;float bb=box(q-vec3(0,.23,0),vec3(.14,.24,.14),0.);if(bb>.06){U((bb+.01)*k*.8,0.);return;}vec3 a=abs(q-vec3(0,.2,0));U(max(max(a.x,a.z)-.11,a.y-.2)<.03?min(cap(vec3(a.x,q.y,a.z),vec3(.1,0,.1),vec3(.1,.38,.1),.008),min(box(q-vec3(0,.01,0),vec3(.12,.012,.12),.003),cone(q-vec3(0,.42,0),.035,.13,.03)))*k:(max(max(a.x,a.z)-.13,a.y-.24)+.02)*k,2.);U(cyl(q-vec3(0,.09,0),.04,.07,.004)*k,14.);U((length((q-vec3(0,.2,0))*vec3(1,.5,1))*.6-.012)*k,16.);}
vec2 map(vec3 p){R=vec2(9,0);U(p.y,9.);
 {float x=p.x;float y=cat(x,.2);U((length(vec2(p.y-y,p.z-.9))-.005)*.8,4.);float k=floor(x/.28);float bx=(k+.5)*.28;U(length((p-vec3(bx,cat(bx,.2)-.055,.9))*vec3(1,.8,1))-.026,16.);U(cyl(p-vec3(bx,cat(bx,.2)-.02,.9),.012,.014,.002),4.);}
 {float k=floor(p.x/1.7+.2)*1.7;float b=min(abs(p.x-(floor(p.x/1.7+.2)-.2)*1.7),abs(p.x-(floor(p.x/1.7+.2)+.8)*1.7));U(length(vec2(b,p.z-.9))-.014,4.);}
 // the railing, planters of lavender and box
 U(cap(p,vec3(-6,1.05,.1),vec3(6,1.05,.1),.022),2.);U(cap(p,vec3(-6,.18,.1),vec3(6,.18,.1),.012),2.);{float k=(floor(p.x/.13)+.5)*.13;U(cap(p,vec3(k,.18,.1),vec3(k,1.05,.1),.007),2.);}
 {vec3 q=vec3(p.x-2.75,p.y,p.z-.5);U(box(q-vec3(0,.2,0),vec3(.5,.2,.17),.012),4.);float b=box(q-vec3(0,.62,0),vec3(.42,.2,.12),.12)-.05*fbm(p*17.)+.02;U(b*.5,44.);}
 rtable(p-vec3(2.02,0,1.5),1.02,.29,12.);candle(p-vec3(2.02,1.02,1.5));coupe(vec3(abs(p.x-2.02)-.18,p.y-1.02,p.z-1.59),p.x>2.02?55.:54.);stool(p-vec3(2.5,0,1.35),.74,7.);
 {bool k=p.x<-1.8;lantern(p-(k?vec3(-2.0,0,1.6):vec3(-1.6,0,1.75)),k?1.5:1.);}{vec3 q=p-vec3(-2.3,0,.8);q.xz=rot(-.5)*q.xz;chair(q,7.);}
 return R;}
vec3 sky(vec3 d){if(d.z>-.02)return room(d)*.35+vec3(.004,.006,.015);return city(d);}
M mat(vec3 p,vec3 n,float id){if(id==44.){float g=fbm(p*60.);return M(mix(vec3(.012,.03,.012),vec3(.07,.12,.04),g),.8,0.,.03,vec3(0));}return mat0(p,n,id);}
