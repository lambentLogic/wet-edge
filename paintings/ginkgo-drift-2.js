// Ginkgo drift: five fan leaves falling across a pale warm patch, at different angles and sizes, two overlapping.
// A composition from the ginkgo study (ginkgo.js: pass 4 keeps the recipe: flat gold wash, gold and green
// notes dropped in wet, thick pale veins laid into the moist leaf, one broad olive shade stroke, petiole).
// Claude (Sonnet).
const S=window.__sim,h=S.headless,V=S.values,M=window.__minds;
window.__paintLog=[];
const log=t=>{window.__paintLog.push(t);console.log('[paint]',t);};
const pts=(f,n=24)=>Array.from({length:n+1},(_,i)=>f(i/n));
const load=(mix,p,r,w,b='round')=>{S.tool('paint');h.setBrushPreset(b);h.setBrush(mix);V.brushPigment=p;V.brushRadius=r;V.dipLoad=w;};

const leaf=(x,y,ang,R,sp=0.95,seed=0,side=1)=>{
  const edge=u=>{
    const th=ang+u*sp;
    const notch=1-0.30*Math.exp(-Math.pow(u/0.11,2));
    const wob=1+0.035*Math.sin(u*9+seed)+0.02*Math.sin(u*21+seed*2);
    const r=R*notch*wob*(1-0.12*Math.pow(Math.abs(u),3));
    return [x+r*Math.cos(th),y+r*Math.sin(th)];
  };
  const edgePts=pts(u=>edge(-1+2*u),64);
  const outline=[[x,y],edgePts[0],...edgePts,edgePts[edgePts.length-1]];
  return {x,y,ang,R,side,outline,at:(s,u)=>{const e=edge(u);return [x+(e[0]-x)*s,y+(e[1]-y)*s];}};
};

// group A is laid first; group B overlaps A, laid over it once dry
const A=[ leaf(300,420,-2.2,175,0.95,1,1), leaf(560,330,-0.9,190,0.95,4,-1), leaf(800,300,0.15,110,0.9,9,1), leaf(460,570,-1.5,190,0.95,7,-1) ];
const B=[ leaf(685,590,-2.5,185,0.95,3,1) ];
// each leaf its own: the wet note at the fan edge (colour, strength), the shade stroke (strength, how far out it runs), the petiole
const MOOD=[
  {note:[['Transparent Yellow Oxide',3],['Pyrrole Scarlet',0.8]],np:0.5,shade:0.16,reach:0.85,pet:[0.45,4,-1]},   // russet
  {note:[['Transparent Yellow Oxide',3],['Pyrrole Scarlet',0.4]],np:0.4,shade:0.13,reach:0.8, pet:[0.34,3, 1]},
  {note:[['Bismuth Vanadate Yellow',2],['Perylene Green',0.5]],np:0.35,shade:0.12,reach:0.9, pet:[0.6,3,-1]},        // greener
  {note:[['Transparent Yellow Oxide',3],['Pyrrole Scarlet',0.3]],np:0.45,shade:0.15,reach:0.75,pet:[0.3,3, 1]},
  {note:[['Transparent Yellow Oxide',3],['Pyrrole Scarlet',1]],np:0.55,shade:0.17,reach:0.88,pet:[0.42,4, 1]},       // deepest
];
[...A,...B].forEach((lf,i)=>Object.assign(lf,MOOD[i]));
const warm=pts(t=>{const a=t*2*Math.PI;return[520+(430+25*Math.sin(3*a))*Math.cos(a),420+(300+20*Math.cos(2*a))*Math.sin(a)];},100);

window.__paintDone=(async()=>{
  h.setPaper('coldPress',31);h.setTone('natural');S.clear();
  const dry=async(p)=>{S.act('dry',true);try{await S.skipTo('dry',{points:p});}finally{S.act('dry',false);}};

  log('a soft warm patch behind, pale');
  await S.dampen(M.maskOf(warm),0.8,0.012,40);
  load([['Transparent Yellow Oxide',2],['Quinacridone Rose',1]],0.025,60,0.2,'mop');
  for(const dy of [-270,-246,-222,-198,-174,-150,-126,-102,-78,-54,-30,-6,18,42,66,90,114,138,162,186,210,234,258,282]){
    const half=430*Math.sqrt(Math.max(0,1-Math.pow(dy/310,2)))*0.95;
    await S.path(pts(t=>[520-half+2*half*t,420+dy+8*Math.sin(t*3+dy),0.15+0.75*Math.sin(Math.PI*t)],16),2);
  }
  await dry([[300,300]]);
  await S.look('01-ground');

  const paintLeaves=async(group,tag)=>{
    log(`${tag}: gold wash, wet`);
    for(const lf of group){
      load([['Bismuth Vanadate Yellow',2],['Transparent Yellow Oxide',2]],0.22,40,0.4,'mop');
      await S.wash(lf.outline,{kind:'flat',paper:'moist'});
      await S.wait(1);
    }
    log(`${tag}: deeper gold at the fan edge, green at the base, both while satin`);
    for(const lf of group){
      load(lf.note,lf.np,16,0.25);
      for(const u of [-0.7,-0.3,0.35,0.75]){
        const a=lf.at(0.62,u),b=lf.at(0.9,u+0.05);
        await S.path([[a[0],a[1],0.3],[(a[0]+b[0])/2,(a[1]+b[1])/2,0.8],[b[0],b[1],0.2]],4);
      }
      load([['Phthalo Green',1],['Perylene Green',1],['Bismuth Vanadate Yellow',1]],0.4,14,0.25);
      for(const u of [-0.45,0,0.45]){
        const a=lf.at(0.1,u),b=lf.at(0.42,u*1.2);
        await S.path([[a[0],a[1],0.4],[(a[0]+b[0])/2,(a[1]+b[1])/2,0.8],[b[0],b[1],0.25]],4);
      }
    }
    await S.skipTo('moist',{points:group.map(lf=>lf.at(0.5,0))});
    log(`${tag}: thick pale veins into the moist leaf`);
    load([['Titanium Buff',2],['Bismuth Vanadate Yellow',1]],0.9,3,0.1,'rigger');
    for(const lf of group){
      for(let k=0;k<9;k++){
        const u=-0.85+k*(1.7/8)+0.04*Math.sin(k*3.7+lf.x);
        const s0=0.06,s1=0.78+0.1*Math.sin(k*2.1+lf.y);
        await S.path(pts(t=>{const s=s0+(s1-s0)*t;const q=lf.at(s,u*(0.6+0.4*s));return [q[0],q[1],0.2+0.4*Math.sin(Math.PI*Math.min(1,t*1.05))];},10),3);
      }
    }
    log(`${tag}: one broad olive shade stroke on each leaf's shade side`);
    for(const lf of group){
      load([['Perylene Green',1],['Transparent Yellow Oxide',1],['Raw Umber',0.5]],lf.shade,lf.R>150?30:20,0.38,'mop');
      const g=lf.side,a=lf.at(0.25,0.55*g),m=lf.at(0.25+0.4*lf.reach,0.74*g),b=lf.at(0.2+0.78*lf.reach,0.86*g);
      await S.path([[a[0],a[1],0.2],[m[0],m[1],0.9],[b[0],b[1],0.1]],7);
    }
    await dry(group.map(lf=>lf.at(0.5,0)));
    await S.look(`leaves-${tag}`);
  };

  await paintLeaves(A,'A');
  await paintLeaves(B,'B');

  log('petioles: from inside each base, a short firm stroke');
  for(const lf of [...A,...B]){
    const [len,r,bend]=lf.pet,dx=Math.cos(lf.ang),dy=Math.sin(lf.ang),L=lf.R*len;
    load([['Perylene Green',1],['Raw Umber',2]],0.7,r,0.3,'rigger');
    await S.path(pts(t=>[lf.x+dx*14-dx*(14+L)*t-dy*bend*0.18*L*Math.sin(Math.PI*t),lf.y+dy*14-dy*(14+L)*t+dx*bend*0.18*L*Math.sin(Math.PI*t),0.4+0.35*Math.sin(Math.PI*t)],12),3);
  }
  await dry([[500,560]]);
  await S.look('finished');
  log('done');
})();
