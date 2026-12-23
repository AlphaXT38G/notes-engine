#define NL 3
#define GAIN 2.2
Li light(int i){if(i<2)return Li(vec3(i==0?-2.95:2.95,2.2,.42),vec3(2.6,1.35,.45),.05,vec3(0),-2.);return Li(vec3(0,3.8,2.6),vec3(6,3.2,1.5),.3,vec3(0),-2.);}
vec2 map(vec3 p){R=vec2(9,0);float ax=abs(p.x);
 U(p.z,40.);U(p.y,12.);
 // fluted gilded columns, their fan lamps
 {float a=ax-2.95;U((box(vec3(a,p.y-1.7,p.z),vec3(.26,1.8,.14),.01)+.008*cos(a*140.))*.7,2.);vec3 q=vec3(a,p.y-2.0,p.z-.16);float r=length(q.xy),an=atan(q.y,q.x);U(max(max(r-.36-.018*cos(an*14.),abs(q.z-r*.22)-.014),-q.y)*.7,24.);float k=(floor(an/.3927)+.5)*.3927;if(q.y>-.02)U(cap(q,vec3(0,0,.02),vec3(cos(k)*.36,sin(k)*.36,.1),.007),2.);U(cone(q+vec3(0,.05,-.03),.06,.02,.1),2.);}
 // the bar: black marble, gold ribs, bottles, stools
 U(box(p-vec3(0,1.03,.95),vec3(5,.03,.34),.01),12.);U(box(p-vec3(0,.5,.9),vec3(5,.5,.27),.0),15.);{float k=(floor(p.x/.16)+.5)*.16;U(cap(p,vec3(k,.1,1.18),vec3(k,.96,1.18),.012),2.);}U(cap(p,vec3(-5,.99,1.22),vec3(5,.99,1.22),.016),2.);
 bottles(vec3(ax-2.72,p.y-1.06,p.z-.78),.56,p.x>0.?3.:4.);
 stool(vec3(abs(ax-1.83)-.25,p.y,p.z-1.75),.76,6.);
 coupe(vec3(ax-(p.x<0.?2.0:p.x>2.0?2.1:1.9),p.y-1.06,p.z-1.1),p.x<0.?52.:p.x>2.0?55.:54.);
 return R;}
vec3 sky(vec3 d){return room(d);}
M mat(vec3 p,vec3 n,float id){if(id==40.){vec2 s=vec2(.62,.31),q=p.xy/s;float best=9.;for(int k=ZERO;k<3;k++){float row=floor(q.y)-float(k);vec2 c=vec2(floor(q.x+.5*mod(row,2.))+.5-.5*mod(row,2.),row);vec2 e=(q-c)*s;float r=length(e);if(e.y>=0.&&r<.31){float a=atan(e.x,e.y);best=min(abs(r-.305),abs(r-.27));best=min(best,abs(sin(a*4.5))*r/4.5);if(r<.05)best=0.;break;}}if(best<.0045)return M(vec3(.98,.66,.28),.25,1.,1.,vec3(0));return mat0(p,n,11.);}return mat0(p,n,id);}
