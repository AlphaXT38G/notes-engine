#version 300 es
precision highp float;precision highp int;
uniform vec2 res;uniform int frame;uniform int ZERO;uniform vec3 crop;layout(location=0) out vec4 O;layout(location=1) out vec4 G;layout(location=2) out vec4 A;
#define PI 3.14159265
uint S;float rnd(){S=S*747796405u+2891336453u;uint w=((S>>((S>>28u)+4u))^S)*277803737u;return float((w>>22u)^w)/4294967296.;}
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=i.xy+i.z*37.;vec2 b=a+37.;return mix(mix(mix(h2(a),h2(a+vec2(1,0)),f.x),mix(h2(a+vec2(0,1)),h2(a+1.),f.x),f.y),mix(mix(h2(b),h2(b+vec2(1,0)),f.x),mix(h2(b+vec2(0,1)),h2(b+1.),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.;a*=.5;}return s;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cyl(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xz)-r,abs(p.y)-h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.))-r;}
float cone(vec3 p,float h,float r1,float r2){vec2 q=vec2(length(p.xz),p.y);vec2 k1=vec2(r2,h),k2=vec2(r2-r1,2.*h),ca=vec2(q.x-min(q.x,(q.y<0.)?r1:r2),abs(q.y)-h),cb=q-k1+k2*clamp(dot(k1-q,k2)/dot(k2,k2),0.,1.);float s=(cb.x<0.&&ca.y<0.)?-1.:1.;return s*sqrt(min(dot(ca,ca),dot(cb,cb)));}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
bool noG=false,gR=false,pB=false;vec2 R;void U(float d,float id){if(d<R.x)R=vec2(d,id);}
struct M{vec3 a;float ro,me,f0;vec3 e;};
struct Li{vec3 p,c;float r;vec3 d;float k;};
vec3 room(vec3 d){if(d.z<.02)return vec3(.004,.002,.0015);vec2 q=d.xy/d.z;float a=smoothstep(.5,.25,abs(q.x-1.3))*smoothstep(.7,.4,abs(q.y-.9)),b=smoothstep(.45,.2,abs(q.x+1.5))*smoothstep(.8,.4,abs(q.y-.7)),c=smoothstep(.25,.1,abs(q.y-2.2))*smoothstep(4.,1.,abs(q.x));return vec3(1.,.52,.2)*(.035+1.1*a+.9*b+.7*c);}
//SCENE
#ifndef IOR
#define IOR 1.36
#endif
#ifndef GAIN
#define GAIN 1.
#endif
bool isGlass(float i){return i>=50.;}
vec3 nor(vec3 p){vec3 n=vec3(0);for(int i=ZERO;i<4;i++){vec3 e=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.);n+=e*map(p+.0005*e).x;}return normalize(n);}
vec2 march(vec3 ro,vec3 rd,float s,float mx){float t=0.;for(int i=ZERO;i<170;i++){vec2 h=map(ro+rd*t);float d=h.x*s;if(d<.0004*(1.+t*.4))return vec2(t,h.y);t+=d*STEP;if(t>mx)break;}return vec2(-1);}
vec3 sph(){float z=rnd()*2.-1.,a=rnd()*2.*PI;return vec3(sqrt(1.-z*z)*vec2(cos(a),sin(a)),z);}
void main(){S=uint(gl_FragCoord.x)*1973u+uint(gl_FragCoord.y)*9277u+uint(frame)*26699u+1u;rnd();rnd();
 vec2 uv=(gl_FragCoord.xy+vec2(rnd(),rnd())-res*.5)/res.y*2./crop.z+crop.xy;vec3 ro=CAM,f=normalize(TGT-ro),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);vec3 rd=normalize(f*FOC+uv.x*r+uv.y*u);
 {vec3 fp=ro+rd*FOCUS/dot(rd,f);float a=rnd()*2.*PI,q=sqrt(rnd())*APER;ro+=r*cos(a)*q+u*sin(a)*q;rd=normalize(fp-ro);}
 vec3 L=vec3(0),T=vec3(1);G=vec4(0,0,0,9);A=vec4(1,1,1,0);float s=1.;bool dif=false;
 for(int b=ZERO;b<11;b++){vec2 h=march(ro,rd,s,14.);if(h.x<0.){vec3 k=T*sky(rd);L+=b>0?min(k,vec3(3)):k;break;}vec3 p=ro+rd*h.x,n=nor(p)*s;
#ifdef REMAP
  h.y=remap(p,h.y);if(s<0.&&h.y==40.){L+=T*vec3(.05,.03,.015);break;}
#endif
  if(b==0){pB=h.y>40.;G=vec4(n,h.x);A=vec4(1.,1.,1.,isGlass(h.y)?1.:0.);}if(isGlass(h.y)){if(s<0.)T*=exp(-absb(p-rd*h.x*.5,h.y)*h.x);float e=s>0.?1./IOR:IOR,c=clamp(-dot(n,rd),0.,1.),F=.023+.977*pow(1.-c,5.);vec3 q=refract(rd,n,e);
#ifdef REMAP
 if(b==0&&h.y>=50.)L+=F*streak(reflect(rd,n))*(h.y>=52.?.3:1.);
#endif
 if(dot(q,q)<.5||rnd()<F){rd=reflect(rd,n);ro=p+n*.0018;gR=s>0.&&b>0&&pB;}else{rd=q;ro=p-n*.0018;s=-s;}dif=false;if(max(T.x,max(T.y,T.z))<.01)break;continue;}
  M m=mat(p,n,h.y);if(b==0)A.rgb=dot(m.e,m.e)>0.?vec3(1):m.me>.5?vec3(1):m.a+.02;if(dot(m.e,m.e)>0.){if(!(dif&&BULB(h.y)))L+=min(T*m.e,vec3(b==0?30.:2.5))*(b==0?1./GAIN:1.);break;}
  float c=clamp(-dot(n,rd),0.,1.),F=mix(m.f0+(1.-m.f0)*pow(1.-c,5.)*(1.-m.ro),1.,m.me);
  if(rnd()<F){rd=normalize(reflect(rd,n)+sph()*m.ro*m.ro);if(dot(rd,n)<0.)rd=reflect(rd,n);if(m.me>0.)T*=mix(m.a,vec3(1),pow(1.-c,5.));dif=false;gR=h.y>40.&&pB;}
  else{T*=m.a;int i=min(int(rnd()*float(NL)),NL-1);Li l=light(i);vec3 q=l.p+sph()*l.r-p;float d=length(q);q/=d;float co=dot(n,q);float sp=l.k<-1.?1.:smoothstep(l.k,l.k+.06,dot(-q,l.d));if(co*sp>0.){noG=true;float v=march(p+n*.002,q,1.,d-l.r*1.3-.004).x;noG=false;if(v<0.)L+=min(T*l.c*co*sp/(d*d*PI)*float(NL),vec3(3.5));}rd=normalize(n+sph()*.999);dif=true;gR=false;}
  ro=p+n*.0018;s=1.;if(b>3){float q=max(T.x,max(T.y,T.z));if(rnd()>q)break;T/=max(q,.05);}
 }
 if(any(isnan(L))||any(isinf(L)))L=vec3(0);O=vec4(L*GAIN,1);}
