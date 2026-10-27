// A rowboat at its mooring in morning haze. Full-sheet washes (sky cool above into warm at the horizon,
// running under the horizon so no edge shows through; water graded deeper toward the viewer), a hazy shore
// that fades into the water, one dark hull, its reflection dropped into a dampened patch (the pear's lost-edge
// trick), a mooring line and buoy. Claude (Sonnet).
const S=window.__sim,h=S.headless,V=S.values,M=window.__minds;
window.__paintLog=[];
const log=t=>{window.__paintLog.push(t);console.log('[paint]',t);};
const pts=(f,n=24)=>Array.from({length:n+1},(_,i)=>f(i/n));
const load=(mix,p,r,w,b='round')=>{S.tool('paint');h.setBrushPreset(b);h.setBrush(mix);V.brushPigment=p;V.brushRadius=r;V.dipLoad=w;};
const HZ=440;                                                       // horizon (the waterline of the far shore)
const sky=[[-10,-10],[1034,-10],[1034,HZ+3],[-10,HZ+3]];
const water=[[-10,HZ],[1034,HZ],[1034,778],[-10,778]];
const shore=[...pts(t=>{const x=-10+1044*t;return [x,HZ-8-12*Math.sin(x/90)-9*Math.sin(x/37+1)-(x<320?30*(1-x/320):0)-(x>780?14*((x-780)/254):0)];},60),[1034,HZ+2],[-10,HZ+2]];
// the boat: a rowboat in side view, gunwale dipping in the middle, bow to the right
const gun=t=>[400+320*t,508+12*Math.sin(Math.PI*t)-18*Math.pow(t,3)];
const hull=[...pts(gun,24),[720,490],[712,516],[690,536],[640,549],[540,553],[450,548],[410,535],[400,508]];
const WL=550;                                                       // the boat's waterline

window.__paintDone=(async()=>{
  h.setPaper('coldPress',77);h.setTone('natural');S.clear();
  const dry=async(p)=>{S.act('dry',true);try{await S.skipTo('dry',{points:p});}finally{S.act('dry',false);}};

  log('sky: cool at the top into warm at the horizon, laid wet, running under the horizon');
  load([['French Ultramarine',2],['Quinacridone Rose',1]],0.09,70,0.45,'mop');
  await S.wash(sky,{kind:'variegated',into:[['Transparent Yellow Oxide',2],['Quinacridone Rose',1]],direction:'down',paper:'moist'});
  await dry([[200,100],[800,350]]);
  await S.look('01-sky');

  log('far shore: a violet-grey silhouette fading to nothing at the waterline, so it sits in the haze');
  load([['French Ultramarine',1],['Quinacridone Rose',1],['Raw Umber',0.4]],0.2,45,0.4,'mop');
  await S.wash(shore,{kind:'graded',fadeTo:0.15,paper:'moist'});
  await dry([[200,HZ-15],[800,HZ-15]]);
  await S.look('02-shore');

  log('water: a pale cool-warm wash, deeper toward the viewer');
  load([['Transparent Yellow Oxide',2],['Quinacridone Rose',1]],0.09,70,0.45,'mop');
  await S.wash(water,{kind:'variegated',into:[['French Ultramarine',2],['Quinacridone Rose',0.8],['Raw Umber',0.2]],direction:'down',paper:'moist'});
  await dry([[200,600],[800,700]]);
  await S.look('03-water');

  log('the hull: one dark, flat, crisp');
  load([['French Ultramarine',2],['Perylene Maroon',1],['Raw Umber',1.5]],0.8,12,0.35,'mop');
  await S.wash(hull,{kind:'flat',paper:'moist'});
  await dry([[560,525]]);
  await S.look('04-hull');

  log('reflection: a damp patch below the hull, short rippled horizontal strokes of the hull colour, narrowing and fading downward');
  await S.dampen(M.maskOf(pts(t=>{const a=t*2*Math.PI;return[560+185*Math.cos(a),WL+62+80*Math.sin(a)];},60)),0.7,0.015,25);
  for(let i=0;i<10;i++){
    load([['French Ultramarine',2],['Perylene Maroon',0.6],['Raw Umber',1]],0.34*(1-0.075*i),13,0.3,'mop');
    const y=WL+6+i*13,hw=165*(1-0.05*i)-12*Math.sin(i*2.3),sh=8*Math.sin(i*1.7);
    await S.path(pts(t=>[560+sh-hw+2*hw*t,y+2*Math.sin(t*9+i*2),0.3+0.6*Math.sin(Math.PI*t)],12),3);
  }
  await dry([[560,WL+40]]);

  log('mooring line to a small red buoy, and the gunwale lit');
  load([['Raw Umber',1],['French Ultramarine',1]],0.6,2,0.3,'rigger');
  await S.path(pts(t=>[720+140*t,490+95*t+16*Math.sin(Math.PI*t),0.3+0.4*Math.sin(Math.PI*t)],14),3);
  load([['Pyrrole Scarlet',1],['Perylene Maroon',0.3]],0.85,7,0.3,'round');
  await S.path([[860,586,0.8],[860,586,0.8]],2);
  load([['Titanium Buff',1],['Bismuth Vanadate Yellow',0.3]],0.8,2,0.15,'rigger');
  await S.path(pts(t=>{const p=gun(0.06+0.88*t);return [p[0],p[1]+3,0.2+0.5*Math.sin(Math.PI*t)];},12),3);
  await dry([[560,WL]]);
  await S.look('finished');
  log('done');
})();
