#define NL 4
#define GAIN 2.6
Li light(int i){if(i==0)return Li(vec3(2.55+(rnd()-.5)*.3,.42+rnd()*.15,.42),vec3(6.5,2.1,.45),.08,vec3(0),-2.);if(i==1)return Li(vec3(-2.35,1.82,.7),vec3(3.6,1.8,.62),.05,vec3(0),-2.);if(i==2)return Li(vec3(2.55,2.55,.35),vec3(1.3,.62,.2),.04,vec3(0),-2.);return Li(vec3(0,3.6,3.),vec3(5,2.4,1.),.3,vec3(0),-2.);}
vec2 map(vec3 p){R=vec2(9,0);U(p.y,9.);
 {vec3 q=p-vec3(2.55,0,0);float hole=max(abs(q.x)-.42,abs(q.y-.4)-.42);float ar=max(hole,-.35-q.z);U(max(p.z,-ar)*.9,1.);U(max(-max(max(abs(q.x)-.415,abs(q.y-.4)-.415),-.33-q.z),max(max(abs(q.x)-.5,abs(q.y-.4)-.5),abs(q.z+.18)-.19)),8.);
  // the mantelpiece of dark marble
  U(box(vec3(abs(q.x)-.54,q.y-.45,q.z-.1),vec3(.11,.45,.12),.012),12.);U(box(q-vec3(0,.98,.1),vec3(.66,.1,.13),.012),12.);U(box(q-vec3(0,1.11,.14),vec3(.74,.03,.2),.01),12.);U(frm(vec3(q.x,q.y-.4,q.z-.23),vec2(.42,.43),.009,.008),2.);
  // logs, flames, the andirons
  U(cap(q,vec3(-.28,.12,.1),vec3(.28,.14,.02),.055),29.);U(cap(q,vec3(-.24,.13,-.08),vec3(.3,.1,-.12),.05),29.);U(cap(q,vec3(-.2,.2,-.05),vec3(.22,.24,.05),.048),29.);
  {float y=q.y-.2,k=clamp(floor(q.x/.1+.5),-2.,2.),h=.24+.2*h1(k+4.)-.035*k*k;vec2 f=vec2(q.x-k*.1+.028*sin(q.y*17.+k*2.3)*smoothstep(0.,.2,y),q.z+.0+.03*sin(k*4.));float t=clamp(y/h,0.,1.);float d=max(length(f)-.052*(1.-t)*(.55+1.5*t*(1.-t)+.45*(1.-t)),-y);d=max(d,y-h);U(d*.6,28.);}
  // the gilt mirror, candlesticks
  {vec3 m=q-vec3(0,1.95,.03);U(frm(m,vec2(.47,.63),.035,.035),2.);U(box(m,vec3(.45,.61,.006),.0),43.);}
  for(int i=ZERO;i<2;i++){vec3 c=q-vec3(i==0?-.52:.52,1.14,.2);U(cone(c-vec3(0,.012,0),.012,.06,.03),2.);U(cap(c,vec3(0),vec3(0,.2,0),.011),2.);U(cyl(c-vec3(0,.29,0),.014,.08,.003),14.);U(length((c-vec3(0,.395,0))*vec3(1,.45,1))*.5-.0045,16.);}}
 // the library
 {vec3 q=p-vec3(-2.7,0,.17);float bb=box(q-vec3(0,1.62,0),vec3(1.12,1.64,.2),0.);if(bb<.1){float j=clamp(floor(q.y/.36),0.,8.),y=q.y-(j+.5)*.36;U(box(vec3(q.x,q.y-floor(q.y/.36+.5)*.36,q.z),vec3(1.1,.014,.17),.002),3.);float cx=clamp(floor(q.x/.72+.5),-2.,2.)*.72;U(box(vec3(q.x-cx,q.y-1.6,q.z),vec3(.02,1.62,.175),.002),3.);float k=floor(p.x/.034+.35*sin(j*3.)),h=h1(k+j*51.),f=fract(p.x/.034+.35*sin(j*3.));U(box(vec3(q.x,y+.035+.02*h,q.z+.03+.03*h),vec3(1.09,.125-.02*h,.12),.0)*.7+.002*step(.46,abs(f-.5)),30.);}else U(bb+.02,0.);}
 {vec3 q=p-vec3(-2.02,0,1.3);q.xz=rot(-.55)*q.xz;chair(q,7.);}
 {vec3 q=p-vec3(-2.35,0,.7);U(cyl(q-vec3(0,.015,0),.14,.015,.01),2.);U(cap(q,vec3(0),vec3(0,1.85,0),.011),2.);if(!noG)U(max(abs(cone(q-vec3(0,1.84,0),.13,.22,.14))-.003,abs(q.y-1.84)-.128)*.8,24.);U(length(q-vec3(0,1.84,0))-.05,16.);}
 return R;}
vec3 sky(vec3 d){return room(d)*.7;}
M mat(vec3 p,vec3 n,float id){if(id==43.){vec2 q=(p.xy-vec2(2.55,1.95))/vec2(.45,.61);float m=length((q-vec2(.18,.42))*vec2(.74,1.));vec3 c=mix(vec3(.16,.15,.1),vec3(.03,.075,.1),smoothstep(-.1,.9,q.y))+vec3(.12,.09,.04)*exp(-m*3.);c*=.8+.5*fbm(vec3(q*vec2(3,9),1.));if(m<.13)c=vec3(.8,.66,.38);if(q.y<-.1)c=mix(vec3(.02,.05,.06),vec3(.55,.42,.2),smoothstep(.62,.7,vn(vec3(q.x*7.,q.y*42.,2.)))*exp(-abs(q.x-.18)*5.));float hl=-.1+.12*fbm(vec3(q.x*2.5,3.,3.));if(q.y>-.1&&q.y<hl)c=vec3(.018,.03,.03);return M(c*(.85+.3*vn(p*300.)),.35,0.,.045,vec3(0));}return mat0(p,n,id);}
