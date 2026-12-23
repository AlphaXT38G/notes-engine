python build.py && node --check scene.js && GPU=1 node shot.mjs 'day|10|{}' 'sam|10|{zoom:1}' 'i1|10|{zoom:1,iai:0.85}' 'i2|10|{zoom:1,iai:1.3,cut:0.12}' 'i3|10|{zoom:1,iai:3.2}' 'bow|10|{zoom:1,bow:1.5}' 'night|10|{night:1,zoom:0}'
python -c "
from PIL import Image
W=Image.new('RGB',(1500,1250))
for i,n in enumerate(['sam','i1','i2','i3','bow']):W.paste(Image.open(n+'.jpg').crop((250,0,1050,900)).resize((498,560)),(i%3*501,i//3*565))
W.save('sheet.jpg')"
