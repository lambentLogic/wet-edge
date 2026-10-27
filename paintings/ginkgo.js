// Ginkgo: three fan leaves on white paper over a soft warm patch. Each leaf a variegated wash,
// golden at the fan's edge into green at the base, laid wet; a deeper note dropped in while shiny;
// the veins as thick-paint rigger lines (a test of body); a cool shadow under. Claude (Sonnet).
const S=window.__sim,h=S.headless,V=S.values,M=window.__minds;
window.__paintLog=[];
const log=t=>{window.__paintLog.push(t);console.log('[paint]',t);};
const pts=(f,n=24)=>Array.from({length:n+1},(_,i)=>f(i/n));
const load=(mix,p,r,w,b='round')=>{S.tool('paint');h.setBrushPreset(b);h.setBrush(mix);V.brushPigment=p;V.brushRadius=r;V.dipLoad=w;};

// A ginkgo leaf: base (x,y), pointing along `ang` (rad, -PI/2 is up), fan radius R, half-spread `sp`.
// Outer edge radius varies a little round the fan, with a notch at the middle.
const leaf=(x,y,ang,R,sp=1.15,seed=0)=>{
  const edge=u=>{                                           // u -1..1 across the fan
    const th=ang+u*sp;
    const notch=1-0.30*Math.exp(-Math.pow(u/0.11,2));
    const wob=1+0.035*Math.sin(u*9+seed)+0.02*Math.sin(u*21+seed*2);
    const r=R*notch*wob*(1-0.12*Math.pow(Math.abs(u),3));
    return [x+r*Math.cos(th),y+r*Math.sin(th)];
  };
  const stalk=0.22*R;                                       // the wedge from the petiole to the fan's start
  const left=t=>[x+stalk*t*Math.cos(ang-0.12*0)+0,y+stalk*t*Math.sin(ang)];
  const edgePts=pts(u=>edge(-1+2*u),64);
  const first=edgePts[0], last=edgePts[edgePts.length-1];
  // outline: base -> left edge start -> along the edge -> right edge end -> back to base
  const outline=[[x,y],first,...edgePts,last];
  return {x,y,ang,R,sp,edge,outline,at:(s,u)=>{            // s 0 base..1 edge, u -1..1
    const e=edge(u),th=ang+u*sp;return [x+(e[0]-x)*s,y+(e[1]-y)*s];}};
};

const L=[ leaf(300,480,-1.9,195,0.95,1), leaf(715,470,-1.2,205,0.95,4), leaf(505,535,-1.55,150,0.95,7) ];
const warm=pts(t=>{const a=t*2*Math.PI;return[520+(400+25*Math.sin(3*a))*Math.cos(a),380+(285+20*Math.cos(2*a))*Math.sin(a)];},100);

window.__paintDone=(async()=>{
  h.setPaper('coldPress',31);h.setTone('natural');S.clear();
  const dry=async(p=[[120,80]])=>{S.act('dry',true);try{await S.skipTo('dry',{points:p});}finally{S.act('dry',false);}};

  log('a soft warm patch behind, wider than the leaves, pale');
  await S.dampen(M.maskOf(warm),0.8,0.012,40);
  load([['Transparent Yellow Oxide',2],['Quinacridone Rose',1]],0.025,52,0.12,'mop');
  for(const dy of [-210,-180,-150,-120,-90,-60,-30,0,30,60,90,120,150,180,210]){
    await S.path(pts(t=>[130+780*t,380+dy+8*Math.sin(t*3+dy),0.15+0.75*Math.sin(Math.PI*t)],16),2);
  }
  await dry([[300,300]]);
  await S.look('01-ground');

  log('each leaf: golden into green at the base, wet, on moist paper');
  for(const lf of L){
    load([['Bismuth Vanadate Yellow',2],['Transparent Yellow Oxide',2]],0.22,40,0.4,'mop');
    await S.wash(lf.outline,{kind:'variegated',into:[['Phthalo Green',1],['Bismuth Vanadate Yellow',2]],direction:'down',paper:'moist'});
    await S.wait(1);
  }
  await S.look('02-wash');

  log('a deeper golden note dropped in at the fan edge while it is still satin');
  for(const lf of L){
    load([['Transparent Yellow Oxide',3],['Pyrrole Scarlet',0.4]],0.45,16,0.25);
    for(const u of [-0.7,-0.3,0.35,0.75]){
      const a=lf.at(0.62,u),b=lf.at(0.9,u+0.05);
      await S.path([[a[0],a[1],0.3],[(a[0]+b[0])/2,(a[1]+b[1])/2,0.8],[b[0],b[1],0.2]],4);
    }
  }
  log('green dropped in at each base while it is still wet');
  for(const lf of L){
    load([['Phthalo Green',1],['Perylene Green',1],['Bismuth Vanadate Yellow',1]],0.4,14,0.25);
    for(const u of [-0.45,0,0.45]){
      const a=lf.at(0.1,u),b=lf.at(0.42,u*1.2);
      await S.path([[a[0],a[1],0.4],[(a[0]+b[0])/2,(a[1]+b[1])/2,0.8],[b[0],b[1],0.25]],4);
    }
  }
  await S.skipTo('moist',{points:L.map(lf=>lf.at(0.5,0))});
  await S.look('03-moist');

  log('veins: thick pale paint into the moist leaf (body: it should hold as a soft line), tapering, no two alike');
  load([['Titanium Buff',2],['Bismuth Vanadate Yellow',1]],0.9,3,0.1,'rigger');
  for(const lf of L){
    for(let k=0;k<9;k++){
      const u=-0.85+k*(1.7/8)+0.04*Math.sin(k*3.7+lf.x);
      const s0=0.06,s1=0.78+0.1*Math.sin(k*2.1+lf.y);
      const p=pts(t=>{const s=s0+(s1-s0)*t;const q=lf.at(s,u*(0.6+0.4*s));return [q[0],q[1],0.2+0.4*Math.sin(Math.PI*Math.min(1,t*1.05))];},10);
      await S.path(p,3);
    }
  }
  await S.look('04-veins');

  log('shade side: one broad pale olive stroke along the right of each fan, into the damp leaf');
  for(const lf of L){
    load([['Perylene Green',1],['Transparent Yellow Oxide',1],['Raw Umber',0.5]],0.14,30,0.38,'mop');
    const a=lf.at(0.3,0.62),m=lf.at(0.65,0.78),b=lf.at(0.97,0.86);
    await S.path([[a[0],a[1],0.2],[m[0],m[1],0.9],[b[0],b[1],0.15]],7);
  }
  await dry(L.map(lf=>lf.at(0.5,0)));

  log('petioles: from inside each base, a short firm stroke');
  load([['Perylene Green',1],['Raw Umber',2]],0.7,3,0.3,'rigger');
  for(const lf of L){
    const dx=Math.cos(lf.ang),dy=Math.sin(lf.ang);
    await S.path(pts(t=>[lf.x+dx*14-dx*(14+60)*t+6*Math.sin(t*3),lf.y+dy*14-dy*(14+60)*t,0.4+0.3*Math.sin(Math.PI*t)],10),3);
  }
  await dry([[500,560]]);
  await S.look('finished');
  log('done');
})();
