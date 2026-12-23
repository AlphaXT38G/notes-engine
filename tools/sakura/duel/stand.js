// ── 1. The stand-off: wait for the sign, then draw first ──
GAMES.faceaface=(()=>{const TIMES=[.60,.48,.39,.32,.27];let st='',t=0,wait=0,round=0,lives=3,shown=0,fakes=[],best=9;
 const next=()=>{st='wait';t=0;wait=rnd(2.2,5.6);fakes=[];if(round>0)for(let i=0;i<Math.min(2,round);i++)if(Math.random()<.75)fakes.push([rnd(1.1,wait-.7),pick(['wind','kanji','drum'])]);play(null);A=null;say(round?`Manche ${round+1} / 5`:'Attends…',1500);SND.wind();gust=.5};
 const cutHim=ms=>{st='won';round++;best=Math.min(best,ms);SND.swish();SND.steel();SND.flesh();stop=.22;shake=20;wash('255,255,255',.9);slashT=.5;slashC='255,255,255';play('reelR');say(`${ms} ms, lui ${TIMES[round-1]*1000|0} ms`,2600);if(round>=5){later(()=>play('bow'),1700);finish(true,`Cinq manches. Ton meilleur temps : ${best} ms. Il s'incline.`,4600)}else later(next,2900)};
 const cutUs=why=>{st='lost';lives--;play('iai',.6);later(()=>{SND.steel();SND.flesh();wash('190,0,24',.75);slashT=.7;slashC='255,40,60';shake=24},why==='early'?160:60);say(why==='early'?'Trop tôt !':'Trop lent !',2200);if(lives<1)finish(false,`Tu tombes à la manche ${round+1} sur 5.`,2400);else later(next,3500)};
 let slashT=0,slashC='255,255,255';
 addAct('reelR',1.7,[[.07,'x',{rx:120,tA:.22,hA:.16,Lx:20,Rx:190,ry:80}],[.8,'l',{}],[1.6,'s',{...REST}]],[],REST);
 const act=()=>{if(st==='wait'&&t>.35)cutUs('early');else if(st==='go'){const ms=Math.round(performance.now()-shown);cutHim(ms)}};
 return{k:'斬',title:'Le face-à-face',short:'Attends le signe rouge, puis tranche avant lui.',how:'Ne bouge pas. Quand <b>斬</b> apparaît en rouge, clique, touche l\'écran ou appuie sur Espace avant lui. Trop tôt, il te tranche. Méfie-toi des feintes : seul le grand signe rouge compte. Cinq manches, de plus en plus rapides.',
 enter(){zoom=1;night=0;document.body.className='ink';round=0;lives=3;best=9999;st=''},start(){next()},
 down:act,key(c,d){if(d&&(c==='Space'||c==='Enter'))act()},
 state:()=>({st,round,lives}),
 frame(dt){t+=dt;if(st==='wait'){for(const f of fakes)if(!f[2]&&t>f[0]){f[2]=1;if(f[1]==='wind'){gust=1.6;SND.wind()}else if(f[1]==='drum')SND.drum(.8);else{kanji(pick(['待','風','静']),'#e9e4ea',260);SND.drum(.4)}}
   if(t>wait){st='go';kanji('斬','#d3122b',900);SND.drum(1.2);shown=performance.now()}}
  else if(st==='go'&&performance.now()-shown>TIMES[round]*1000)cutUs('late');
  if(slashT>0){slashT-=dt;const k=cl(slashT/.5),W=vw(),H=vh();crescent(W*.08,H*.82,W*.94,H*.14,-H*.06,16*ks()*k,`rgba(${slashC},1)`,`rgba(${slashC},.35)`,k)}
  life(lives,3);label(`${Math.min(round,5)} / 5`,vw()-30,vh()-28,'right',20)}}})();
