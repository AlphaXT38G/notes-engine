{ echo '<!doctype html><meta charset=utf-8><body style="margin:0"><canvas id=sc></canvas><script>window.RES=1.5;'; cat a_lib.js a_paint.js c_near.js t_near.tail; echo '</script>'; } > t_near.html
timeout 55 node tshot.mjs t_near.html near2.jpg 2304 1536
python -c "
from PIL import Image
a=Image.open('near2.jpg');a.resize((1536,1024)).save('near.jpg');W=Image.new('RGB',(1536,1300))
W.paste(a.crop((1530,0,2304,1290)).resize((774,1290)),(0,0));W.paste(a.crop((1230,1020,1980,1536)).resize((755,519)),(780,0));W.paste(a.crop((450,0,1200,560)).resize((755,564)),(780,525));W.save('z.jpg',quality=92)"
