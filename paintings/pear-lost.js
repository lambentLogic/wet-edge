// Pear, half lost: lit from the upper left. The lit edge stays crisp against pale paper; the shade side is
// dropped into the still-wet pear from the cool ground beside it, so that edge is lost; one real dark where
// the pear meets the table. Looks for what the ginkgo did not test: wet-in-wet merging of a form into its
// ground, lost and found edges, a deep dark. Claude (Sonnet).
const S=window.__sim,h=S.headless,V=S.values,M=window.__minds;
window.__paintLog=[];
const log=t=>{window.__paintLog.push(t);console.log('[paint]',t);};
const pts=(f,n=24)=>Array.from({length:n+1},(_,i)=>f(i/n));
const load=(mix,p,r,w,b='round')=>{S.tool('paint');h.setBrushPreset(b);h.setBrush(mix);V.brushPigment=p;V.brushRadius=r;V.dipLoad=w;};

// pear outline: two metaballs (bulb, neck), found along rays from a point inside both
const C1=[500,505],R1=140,C2=520,N2=320,R2=72;
const field=(x,y)=>Math.pow(R1*R1/((x-C1[0])**2+(y-C1[1])**2),1.5)+Math.pow(R2*R2/((x-C2)**2+(y-N2)**2),1.5);
const outline=pts(t=>{
  const a=t*2*Math.PI,ox=508,oy=385;let lo=0,hi=500;
  for(let i=0;i<40;i++){const m=(lo+hi)/2;(field(ox+m*Math.cos(a),oy+m*Math.sin(a))>1?lo=m:hi=m);}
  return [ox+lo*Math.cos(a),oy+lo*Math.sin(a)];
},120).slice(0,-1);
const xs=outline.map(p=>p[0]),ys=outline.map(p=>p[1]);
const box={x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};
const inside=(x,y)=>field(x,y)>1;
// a point on the pear's surface at angle a (rad, 0 = right, +y down) from the pear's centre
const rim=(a,f=1)=>{const ox=508,oy=385;let lo=0,hi=500;for(let i=0;i<40;i++){const m=(lo+hi)/2;(field(ox+m*Math.cos(a),oy+m*Math.sin(a))>1?lo=m:hi=m);}return [ox+f*lo*Math.cos(a),oy+f*lo*Math.sin(a)];};

window.__paintDone=(async()=>{
  console.log('[pear box]',JSON.stringify(box));
  h.setPaper('coldPress',58);h.setTone('natural');S.clear();
  const dry=async(p)=>{S.act('dry',true);try{await S.skipTo('dry',{points:p});}finally{S.act('dry',false);}};
  const heart=[[500,470],[470,540],[525,330]];

  log('a cool pale ground: one soft wash, warm at the lit left into cool at the right (Wash tool, no strokes to stripe)');
  const patch=pts(t=>{const a=t*2*Math.PI;return[540+(330+20*Math.sin(3*a))*Math.cos(a),420+(290+15*Math.cos(2*a))*Math.sin(a)];},90);
  load([['Transparent Yellow Oxide',2],['Quinacridone Rose',1]],0.07,60,0.4,'mop');
  await S.wash(patch,{kind:'variegated',into:[['French Ultramarine',2],['Quinacridone Rose',1],['Transparent Yellow Oxide',0.5]],direction:'across',paper:'moist',dampen:0.8,feather:70});
  await dry([[700,300]]);
  await S.look('01-ground');

  log('the pear: yellow-green into olive, laid wet on moist paper');
  load([['Bismuth Vanadate Yellow',3],['Perylene Green',0.3]],0.22,45,0.4,'mop');
  await S.wash(outline,{kind:'variegated',into:[['Perylene Green',1],['Raw Umber',0.7],['Transparent Yellow Oxide',0.8]],direction:'across',paper:'moist'});
  await S.look('02-pear-wash');

  log('shade side: dampen a band across the pear\'s right edge (inside and out), then creamy cool paint swept in through it so the edge is lost');
  const band=pts(t=>{const a=-1.0+2.0*t;return rim(a,1.0+0.0);},20);
  const bandOut=[...pts(t=>rim(-1.0+2.0*t,1.18),20),...pts(t=>rim(1.0-2.0*t,0.78),20)];
  await S.dampen(M.maskOf(bandOut),0.8,0.02,14);
  load([['French Ultramarine',2],['Perylene Maroon',0.6],['Raw Umber',1]],0.5,30,0.3,'mop');
  for(const [a,reach] of [[-0.6,0.5],[-0.2,0.55],[0.25,0.55],[0.7,0.45]]){
    const out=rim(a,1.0),inn=rim(a,1-reach*0.6),mid=rim(a,0.88);
    await S.path([[out[0]-4,out[1],0.4],[mid[0],mid[1],0.9],[inn[0],inn[1],0.2]],6);
  }
  log('a green note low in the neck while satin');
  load([['Perylene Green',1],['Phthalo Green',0.3],['Bismuth Vanadate Yellow',1]],0.3,14,0.25);
  await S.path([[500,330,0.3],[512,365,0.8],[505,400,0.2]],5);
  await M.waitDry(heart);
  await S.look('03-pear-dry');

  log('the dark: a damp oval under the pear, a deep cool mix laid in at the contact so it fades out to the right');
  const base=rim(Math.PI/2),cy=base[1]+4;
  await S.dampen(M.maskOf(pts(t=>{const a=t*2*Math.PI;return[540+230*Math.cos(a),cy+22+34*Math.sin(a)];},60)),0.6,0.01,20);
  load([['French Ultramarine',2],['Perylene Maroon',1],['Raw Umber',1.5]],0.6,24,0.3,'mop');
  for(const [dy,w,x0] of [[-2,150,440],[7,210,470],[16,160,530]]){
    await S.path(pts(t=>[x0+w*t,cy+dy+3*Math.sin(t*4),0.2+0.7*Math.sin(Math.PI*Math.pow(t,0.8))],14),3);
  }
  await dry([[540,cy]]);

  log('stem and a few russet freckles');
  load([['Raw Umber',2],['Perylene Maroon',0.5]],0.8,3,0.3,'rigger');
  const top=rim(-Math.PI/2+0.12);
  await S.path(pts(t=>[top[0]-3+10*t*t,top[1]+6-62*t,0.4+0.4*Math.sin(Math.PI*t)],10),3);
  load([['Raw Umber',1],['Transparent Yellow Oxide',1]],0.5,2,0.3,'round');
  for(const [x,y] of [[455,470],[480,520],[430,455],[470,430],[445,500],[500,490]]){ if(inside(x,y)) await S.path([[x,y,0.6],[x,y,0.6]],2); }
  await dry([[540,cy]]);
  await S.look('finished');
  log('done');
})();
