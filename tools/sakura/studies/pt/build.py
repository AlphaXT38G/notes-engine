import base64,io,re
from PIL import Image
from PIL import ImageChops,ImageStat
E='C:/Users/PC/Desktop/projects/notes/notes-engine/';D=E+'notes_engine/site/img/sakura/'
b=lambda d:'data:image/webp;base64,'+base64.b64encode(d).decode()
im={k:b(open(D+f+'.webp','rb').read()) for k,f in dict(sky='sky',mountains='mountains',valley='valley',lights='pagoda-lights',slope='slope',tree='tree',veins='tree-veins',knoll='knoll',paper='paper').items()}
s=Image.open(D+'samurai.webp').convert('RGBA').resize((1024,1536),Image.LANCZOS)
src=Image.open(E+'tools/sakura/src/samurai.webp').convert('RGB');A=s.getchannel('A');rgb=s.convert('RGB')
print('align',ImageStat.Stat(ImageChops.difference(rgb,src),A.point(lambda v:255 if v>250 else 0)).mean)
rgb=Image.composite(src,rgb,A.point(lambda v:max(0,min(255,int((v-235)*12.75)))));rgb.putalpha(A)
o=io.BytesIO();rgb.save(o,'WEBP',quality=88);im['samurai']=b(o.getvalue())
import json
h=re.search(r'<!doctype.*?(?=<script>)',open('../sk/build.sh',encoding='utf8').read(),re.S).group(0).replace('<canvas id="sc"></canvas><div id="ld"></div>','<canvas id="sc"></canvas><canvas id="ov"></canvas>').replace('canvas#sc{','canvas{')
open('sakura-peinture.html','w',encoding='utf8').write(h+'<script>const IMG='+json.dumps(im)+';\n'+open('a_lib.js',encoding='utf8').read()+open('scene.js',encoding='utf8').read()+'</script></body></html>')
