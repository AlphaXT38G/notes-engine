import sys
from PIL import Image,ImageDraw,ImageFont
T=dict(bar2='1. Le bar, bouteilles réalistes',bar='1. Le bar',scene='2. La scène de concert',salon='3. Le salon la nuit',deco='4. Art déco émeraude',cave='5. La cave au néon',piano='6. Le piano à queue',banquette='7. Les banquettes',vinyles='8. Le bar à vinyles',toit='9. Le toit-terrasse',feu='10. Le coin du feu')
f=ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf',34)
for n in sys.argv[1:]:
    W=Image.new('RGB',(1440,1868),(16,10,9));W.paste(Image.open('big/'+n+'.jpg').resize((1440,900),3),(0,58));W.paste(Image.open('big/'+n+'-notes.jpg'),(0,968));ImageDraw.Draw(W).text((18,5),T[n]+' : sans, puis avec les notes',fill='#ffd9a0',font=f);W.save('duo-'+n+'.jpg',quality=90)
