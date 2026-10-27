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
const C1=[500,470],R1=150,C2=522,N2=285,R2=78;
const field=(x,y)=>R1*R1/((x-C1[0])**2+(y-C1[1])**2)+R2*R2/((x-C2)**2+(y-N2)**2);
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
  const heart=[[500,430],[470,520],[540,300]];

  log('a cool pale ground: a damp patch, mostly behind and to the right, strokes fading out toward the lit left');
  const patch=pts(t=>{const a=t*2*Math.PI;return[560+(330+20*Math.sin(3*a))*Math.cos(a),400+(300+15*Math.cos(2*a))*Math.sin(a)];},90);
  await S.dampen(M.maskOf(patch),0.8,0.012,40);
  load([['French Ultramarine',2],['Quinacridone Rose',1],['Transparent Yellow Oxide',0.5]],0.03,56,0.2,'mop');
  for(const dy of [-260,-230,-200,-170,-140,-110,-80,-50,-20,10,40,70,100,130,160,190,220,250,280]){
    const half=330*Math.sqrt(Math.max(0,1-Math.pow(dy/310,2)))*0.95;
    const x0=560-half,x1=560+half;
    await S.path(pts(t=>[x0+(x1-x0)*t,400+dy+8*Math.sin(t*3+dy),(0.1+0.8*Math.sin(Math.PI*t))*(0.25+0.75*t)],16),2);   // heavier to the right
  }
  await dry([[700,300]]);
  await S.look('01-ground');

  log('the pear: yellow-green into olive, laid wet on moist paper');
  load([['Bismuth Vanadate Yellow',3],['Perylene Green',0.3]],0.24,45,0.4,'mop');
  await S.wash(outline,{kind:'variegated',into:[['Perylene Green',1],['Transparent Yellow Oxide',1.5],['Raw Umber',0.4]],direction:'across',paper:'moist'});
  await S.look('02-pear-wash');

  log('shade side: creamy cool paint swept in from outside the right edge across the wet pear, so that edge is lost');
  load([['French Ultramarine',2],['Perylene Maroon',1],['Raw Umber',1]],0.4,30,0.3,'mop');
  for(const [a,reach] of [[-0.55,0.55],[-0.15,0.6],[0.3,0.62],[0.75,0.5]]){
    const out=rim(a,1.12),inn=rim(a,1-reach*0.5),mid=rim(a,0.9);
    await S.path([[out[0],out[1],0.3],[mid[0],mid[1],0.85],[inn[0],inn[1],0.1]],6);
  }
  log('a green note low in the neck while satin');
  load([['Perylene Green',1],['Phthalo Green',0.3],['Bismuth Vanadate Yellow',1]],0.3,14,0.25);
  await S.path([[500,330,0.3],[512,365,0.8],[505,400,0.2]],5);
  await M.waitDry(heart);
  await S.look('03-pear-dry');

  log('the dark: a damp oval under the pear, a deep cool mix laid in at the contact so it fades out to the right');
  const base=rim(Math.PI/2),cy=base[1]+4;
  await S.dampen(M.maskOf(pts(t=>{const a=t*2*Math.PI;return[540+230*Math.cos(a),cy+22+34*Math.sin(a)];},60)),0.6,0.01,20);
  load([['French Ultramarine',2],['Perylene Maroon',1],['Raw Umber',1.5]],0.85,16,0.2,'mop');
  for(const [dy,w,x0] of [[-4,150,430],[8,230,450],[20,210,500]]){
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
