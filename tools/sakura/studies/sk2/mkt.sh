H='<!doctype html><meta charset=utf-8><body style="margin:0"><canvas id=sc></canvas><script>'
{ echo "$H"; echo "window.RES=2;" ; cat a_lib.js a_paint.js c_near.js t_near.tail; echo '</script>'; } | sed 's/cv.width=1536;cv.height=1024;/cv.width=3072;cv.height=2048;x.scale(2,2);/' > t_near.html
{ echo "$H"; echo "window.RES=2;"; cat a_lib.js a_paint.js b_far.js t_far.html.tail; echo '</script>'; } | sed 's/cv.width=1536;cv.height=1024;cv.style.cssText=[^;]*;/cv.width=3072;cv.height=2048;x.scale(2,2);/;s/;height:1024px.;/;/' > t_far.html
