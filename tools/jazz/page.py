# the real page with a bar behind it, for each scene asked: page-<name>.html, and <name>.jpg from the render
import sys
from PIL import Image
D='C:/Users/PC/Desktop/projects/notes/notes_ba5/dist/'
s=open(D+'index.html',encoding='utf8').read()
for n in sys.argv[1:]:
    Image.open('big/'+n+'.png').convert('RGB').save('big/'+n+'.jpg',quality=93)
    css=f"""<style>body.night:not([data-phase=closing]){{--card:rgba(24,12,9,.9)}}
body.night:not([data-phase=closing])::before{{background:linear-gradient(90deg,transparent 12%,rgba(14,7,5,.5) 24% 76%,transparent 88%),linear-gradient(rgba(12,6,4,.35),transparent 30%),url(file:///C:/Users/PC/AppData/Local/Temp/claude/s/045525116468/scratchpad/jazz/big/{n}.jpg) center bottom/cover}}
body.night:not([data-phase=closing]) section{{background:var(--card)}}</style>"""
    t=s.replace('<head>',f'<head><base href="file:///{D}">',1); i=t.rindex('</body>'); t=t[:i]+css+t[i:]
    open('page-'+n+'.html','w',encoding='utf8').write(t)
