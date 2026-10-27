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
const sky=[[-10,-10],[1034,-10],[1034,HZ+40],[-10,HZ+40]];
const water=[[-10,HZ+2],[1034,HZ+2],[1034,778],[-10,778]];
const shore=[...pts(t=>{const x=-10+1044*t;return [x,HZ-8-12*Math.sin(x/90)-9*Math.sin(x/37+1)-(x<320?30*(1-x/320):0)-(x>780?14*((x-780)/254):0)];},60),[1034,HZ+14],[-10,HZ+14]];
// the boat: a rowboat in side view, gunwale dipping in the middle, bow to the right
const gun=t=>[520+190*t,492+14*Math.sin(Math.PI*t)-10*t*t-(t<0.08?0:0)];
const keel=t=>[710-190*t,486+38*Math.sin(Math.PI*Math.pow(t,0.9))*(0.6+0.4*Math.sin(Math.PI*t))];
const hull=[...pts(gun,20),...pts(keel,20)];
const WL=526;                                                       // the boat's waterline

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
  load([['French Ultramarine',1],['Transparent Yellow Oxide',1],['Quinacridone Rose',0.4]],0.1,70,0.45,'mop');
  await S.wash(water,{kind:'graded',fadeTo:1.9,paper:'moist'});
  await dry([[200,600],[800,700]]);
  await S.look('03-water');

  log('the hull: one dark, flat, crisp');
  load([['French Ultramarine',2],['Perylene Maroon',1],['Raw Umber',1.5]],0.8,12,0.35,'mop');
  await S.wash(hull,{kind:'flat',paper:'moist'});
  await dry([[610,505]]);
  await S.look('04-hull');

  log('reflection: a damp patch below the hull, vertical strokes of the hull colour from the waterline down, fading');
  await S.dampen(M.maskOf(pts(t=>{const a=t*2*Math.PI;return[615+120*Math.cos(a),WL+62+70*Math.sin(a)];},60)),0.7,0.015,25);
  load([['French Ultramarine',2],['Perylene Maroon',0.6],['Raw Umber',1]],0.28,14,0.3,'mop');
  for(const [x,len] of [[540,60],[570,95],[600,120],[630,110],[660,90],[690,55]]){
    await S.path(pts(t=>[x+6*Math.sin(t*5+x),WL-2+len*t,0.9-0.8*t],10),3);
  }
  await dry([[615,WL+40]]);

  log('mooring line to a small red buoy, and the gunwale lit');
  load([['Raw Umber',1],['French Ultramarine',1]],0.6,2,0.3,'rigger');
  await S.path(pts(t=>[708+110*t,488+60*t+14*Math.sin(Math.PI*t),0.3+0.4*Math.sin(Math.PI*t)],12),3);
  load([['Pyrrole Scarlet',1],['Perylene Maroon',0.3]],0.85,7,0.3,'round');
  await S.path([[820,548,0.8],[820,548,0.8]],2);
  load([['Titanium Buff',1],['Bismuth Vanadate Yellow',0.3]],0.8,2,0.15,'rigger');
  await S.path(pts(t=>{const p=gun(0.12+0.7*t);return [p[0],p[1]+3,0.2+0.5*Math.sin(Math.PI*t)];},12),3);
  await dry([[615,WL]]);
  await S.look('finished');
  log('done');
})();
