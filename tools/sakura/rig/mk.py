import re,json,base64,io
from PIL import Image
s=open('../studies/pt/scene.js',encoding='utf8').read()
def sub(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:80];s=s.replace(a,b)
# the shader: the great tree's boughs, each on its own pivot
sub('uniform vec4 pose,pose2;','uniform vec4 pose,pose2;uniform vec4 B[4];uniform float Ba[4];\nvec2 bgh(vec2 p){vec2 o=vec2(0);for(int i=0;i<4;i++){vec2 a=B[i].xy,d=B[i].zw-a;float L=length(d);d/=L;vec2 q=p-a;float u=dot(q,d)/L,e=abs(q.x*d.y-q.y*d.x)/(L*.2+95.);float w=clamp(u,0.,1.15);w=w*w*(1.6-.6*w)*exp(-e*e);float g=-Ba[i]*w;o+=vec2(q.x*cos(g)-q.y*sin(g),q.x*sin(g)+q.y*cos(g))-q;}return p+o;}')
sub('else if(mode<1.5){float m=','else if(mode<1.5){u=bgh(v)/sz;float m=')
i=s.index('// ── the samurai taken apart ──');j=s.index('const mul=(A,B)');s=s[:i]+s[j:]
sub("'pose','pose2']","'pose','pose2','B','Ba']")
i=s.index("const scene=(t,dt)=>{");s=s[:i]+"/*SAM*/\n"+open('play.js',encoding='utf8').read()
s=s.replace('let X={},P={}','let sam_={},X={},P={}')
s=s.replace('/*SAM*/',lambda m:open('sam.js',encoding='utf8').read()) if False else s.replace('/*SAM*/',open('sam.js',encoding='utf8').read())
D='../../../notes_engine/site/img/sakura/'
u=lambda b,m='webp':f'data:image/{m};base64,'+base64.b64encode(b).decode()
im={k:u(open(('decor/' if f=='valley' else D)+f+'.webp','rb').read()) for k,f in dict(sky='sky',mountains='mountains',valley='valley',lights='pagoda-lights',slope='slope',tree='tree',veins='tree-veins',knoll='knoll').items()}
for n in ['v_back','v_peak','v_front','p_base','p_top','p_sheet']:im[{'p_sheet':'p_sheet_'}.get(n,n)]=u(open(f'decor/{n}.webp','rb').read())
M=json.load(open('parts/parts.json'));tot=0
for n in M:
    I=Image.open(f'parts/{n}.png');o=io.BytesIO();I.save(o,'WEBP',quality=88,method=4);tot+=len(o.getvalue());im['p_'+n]=u(o.getvalue())
print('parts',tot//1024,'KB')
open('sakura-decoupe.html','w',encoding='utf8').write(open('page.html',encoding='utf8').read().replace('/*JS*/','const IMG='+json.dumps(im)+',META='+json.dumps(M)+';\n'+open('../studies/pt/a_lib.js',encoding='utf8').read()+s))
open('all.js','w',encoding='utf8').write(open('../studies/pt/a_lib.js',encoding='utf8').read()+s)
