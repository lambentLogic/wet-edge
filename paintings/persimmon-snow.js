// Persimmons in first snow, imagined: three fruit left on a bare branch, snow on the
// branch and the fruit reserved as white paper under one wet grey sky.
// From the journal: mask the subject and wash the sky freely over it (lemons-jug);
// creamy paint into a satin sky for hazy far twigs (pines); the persimmon body recipe
// (autumn-lantern: variegated 0.38, the deep note while shiny); near-black needs ~0.9.
const S=window.__sim,h=S.headless,V=S.values,M=window.__minds;
window.__paintLog=[];
const log=t=>{window.__paintLog.push(t);console.log('[paint]',t);};
const pts=(f,n=24)=>Array.from({length:n+1},(_,i)=>f(i/n));
const load=(mix,p,r,w,b='round')=>{S.tool('paint');h.setBrushPreset(b);h.setBrush(mix);V.brushPigment=p;V.brushRadius=r;V.dipLoad=w;};
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};

const LIGHT=[['Transparent Yellow Oxide',3],['Pyrrole Scarlet',2],['Bismuth Vanadate Yellow',1]];
const DARKER=[['Transparent Red Oxide',3],['Pyrrole Scarlet',1.5],['Perylene Violet',1.4]];
const BARK=[['Raw Umber',2],['French Ultramarine',1.5],['Perylene Maroon',1]];
const SKY=[['French Ultramarine',2.6],['Transparent Red Oxide',0.8]];
const SKYLOW=[['French Ultramarine',1.9],['Transparent Red Oxide',0.85]];
const SNOWSHADE=[['French Ultramarine',2],['Quinacridone Rose',0.8],['Raw Umber',0.4]];

// the main branch, left to right, rising a little, with a slow bend
const branch=t=>[-20+1070*t, 250-105*t+24*Math.sin(2.3*Math.PI*t)];
const branchR=t=>15-8.5*t;                       // its half-width
const fruits=[
  {cx:318,cy:408,A:96,B:78,from:0.21},
  {cx:606,cy:452,A:84,B:68,from:0.48},
  {cx:828,cy:318,A:60,B:49,from:0.74},
];
const PHI=0.42;                                   // the snow line: this far (radians) above the middle
const sup=(f,t)=>{const c=Math.cos(t),s=Math.sin(t),e=2/2.3;
  return [f.cx+f.A*Math.sign(c)*Math.pow(Math.abs(c),e), f.cy+f.B*Math.sign(s)*Math.pow(Math.abs(s),e)*(s<0?0.9:0.98)];};
for(const f of fruits){
  f.outline=pts(a=>sup(f,a*2*Math.PI),160);
  const R=sup(f,-PHI),L=sup(f,Math.PI+PHI);
  // the snow's lower edge across the fruit: sagging lobes
  f.capLine=pts(u=>[L[0]+(R[0]-L[0])*u, L[1]+(R[1]-L[1])*u+f.B*(0.10*Math.sin(u*Math.PI)+0.07*Math.sin(u*Math.PI*3+0.6))],24);
  f.body=[...pts(u=>sup(f,-PHI+(Math.PI+2*PHI)*u),100),...f.capLine.slice(1,-1)].map(([x,y])=>[f.cx+(x-f.cx)*1.025,f.cy+(y-f.cy)*1.025]);
  const hgt=0.26*f.B+7;
  f.capTop=pts(u=>{const [x,y]=sup(f,Math.PI+PHI+(Math.PI-2*PHI)*u);
    return [x+(x-f.cx)*0.05, y-hgt*Math.pow(Math.sin(Math.PI*u),0.6)*(1+0.12*Math.sin(u*7))];},60);
  f.cap=[...f.capTop,...f.capLine.slice().reverse()];
  f.top=[f.cx,Math.min(...f.capTop.map(p=>p[1]))];
  const b0=branch(f.from);
  const kx=b0[0]+(f.top[0]-b0[0])*0.75, ky=b0[1]+(f.top[1]-b0[1])*0.42;
  f.twig=[b0,[(b0[0]+kx)/2+3,(b0[1]+ky)/2-2],[kx,ky],[(kx+f.top[0])/2+4,(ky+f.top[1])/2],[f.top[0],f.top[1]+6]];
}
const SNOWRUNS=[[0.02,0.1],[0.11,0.19],[0.25,0.33],[0.34,0.45],[0.52,0.57],[0.58,0.71],[0.78,0.83],[0.85,0.92],[0.95,0.99]];

window.__paintDone=(async()=>{
  h.setPaper('coldPress',41);h.setTone('natural');S.clear();
  const dry=async(p)=>{S.act('dry',true);try{await S.skipTo('dry',{points:p});}finally{S.act('dry',false);}};

  log('masking fluid: the fruit and their snow caps, snow along the branch, falling flakes');
  let mask=new Uint8Array(1024*768);
  for(const f of fruits) for(const poly of [f.outline,f.cap]){const m=M.maskOf(poly);for(let i=0;i<m.length;i++)if(m[i])mask[i]=1;}
  S.tool('mask');h.setBrushPreset('round');V.brushRadius=8;
  await M.washAround({mask},{mist:false,avoidPaint:false,even:false});
  S.tool('mask');V.brushRadius=10;
  for(const [a,b] of SNOWRUNS)
    await S.path(pts(u=>{const t=a+(b-a)*u,[x,y]=branch(t);return [x,y-branchR(t)-4,0.15+0.85*Math.pow(Math.sin(Math.PI*u),0.8)];},14),3);
  const flakes=[];
  for(let k=0;k<110;k++) flakes.push([rnd()*1024,rnd()*768,rnd()]);
  for(const [x,y,s] of flakes){V.brushRadius=1.3+3.2*s*s;await S.path([[x,y,1],[x,y,1],[x+0.5,y+1,1]],3);}
  await S.wait(1);await S.look('1-mask');

  log('the sky: one wet wash over everything, cool grey above into a warmer grey');
  load(SKY,0.2,72,0.45,'mop');
  await S.wash(null,{kind:'variegated',into:SKYLOW,direction:'down',dampen:true,paper:'moist'});
  log('far twigs into the sky as its shine goes: creamy paint, so they haze and hold');
  await S.skipTo('satin',{points:[[520,120],[200,650],[900,600]]});
  load([['French Ultramarine',2],['Transparent Red Oxide',1.3],['Perylene Violet',0.6]],0.42,7,0.28,'round');
  for(const [x0,y0,x1,y1,bow] of [[1040,560,700,690,30],[860,628,800,560,-10],[-20,90,210,30,14],[120,62,150,10,4],[1040,60,880,100,-12],[-20,640,150,740,16],[70,690,60,768,6]]){
    await S.path(pts(u=>[x0+(x1-x0)*u,y0+(y1-y0)*u+bow*Math.sin(Math.PI*u),0.8-0.7*u],10),3);
  }
  await dry([[520,120],[200,650],[900,600],[500,700]]);
  await S.look('2-sky');

  log('peel the mask');
  await S.unmask();await S.wait(0.4);

  for(const f of fruits){
    const k=f.A/172, mid=[[f.cx,f.cy+f.B*0.3]];
    log('a fruit: yellow-orange across into deep red-orange, below its snow');
    h.setBrushPreset('mop');h.setBrush(LIGHT);V.brushRadius=Math.max(22,72*k);V.brushPigment=0.4;V.dipLoad=0.36;
    S.tool('wash');
    await S.wash(f.body,{kind:'variegated',into:DARKER,direction:'across',paper:'moist'});
    await S.skipTo('shiny',{points:mid});
    // the deep note low on the right, following the form
    load(DARKER,0.36,Math.max(12,34*k),0.2,'mop');
    for(let j=0;j<3;j++)
      await S.path(pts(t=>{const a=-0.15+1.25*t;const [x,y]=sup(f,a);const q=0.72-0.05*j;
        return [f.cx+(x-f.cx)*q,f.cy+(y-f.cy)*q,0.05+0.32*Math.sin(Math.PI*t)];},14),2);
    await S.skipTo('satin',{points:mid});
    // the snow's shadow on the fruit: creamy, held, just under the snow line
    load(DARKER,0.5,Math.max(5,10*k),0.2,'round');
    await S.path(f.capLine.slice(2,-2).map(([x,y],i,a)=>[x,y+5*k+3,0.25+0.5*Math.sin(Math.PI*i/(a.length-1))]),3);
    // a lifted light on the upper left
    S.tool('water');h.setBrushPreset('round');V.brushRadius=Math.max(10,26*k);V.dipLoad=0.1;
    await S.path(pts(t=>{const [x,y]=sup(f,Math.PI-0.1+0.5*t);return [f.cx+(x-f.cx)*0.62,f.cy+(y-f.cy)*0.62+f.B*0.25,0.1+0.3*Math.sin(Math.PI*t)];},10),5);
    await dry(mid);
  }
  await S.look('3-fruit');

  log('snow caps: a cool shade along the underside and the right, into damp');
  for(const f of fruits){
    const k=f.A/96;
    await S.dampen(M.maskOf(f.cap),0.8,0.015,5);
    load(SNOWSHADE,0.1,Math.max(6,13*k),0.3,'mop');
    await S.path(f.capLine.slice(6,-1).map(([x,y],i,a)=>[x,y-6*k-2,0.15+0.6*Math.sin(Math.PI*(0.15+0.85*i/(a.length-1)))]),3);
    await S.path(f.capTop.slice(42,57).map(([x,y],i,a)=>[x-7*k,y+8*k,0.1+0.35*Math.sin(Math.PI*i/(a.length-1))]),3);
  }

  log('snow on the branch: a cool shade along its underside, into damp');
  for(const [a,b] of SNOWRUNS){
    const edge=d=>pts(u=>{const t=a+(b-a)*u,[x,y]=branch(t);return [x,y-branchR(t)+d];},10);
    await S.dampen(M.maskOf([...edge(-16),...edge(2).reverse()]),0.8,0.015,3);
    load(SNOWSHADE,0.12,4.5,0.3,'round');
    await S.path(pts(u=>{const t=a+(b-a)*(0.2+0.8*u),[x,y]=branch(t);return [x,y-branchR(t)-2,0.2+0.5*Math.sin(Math.PI*u)];},10),3);
  }
  log('the branch: a warm mid brown, then the dark dropped creamy along its underside while it is wet');
  const bp=off=>pts(t=>{const [x,y]=branch(t);const knob=Math.max(...[0.12,0.21,0.36,0.48,0.58,0.74,0.86].map(c=>Math.exp(-Math.pow((t-c)/0.012,2))));
      return [x,y+1+off*branchR(t),Math.min(1,(branchR(t)/15)*(0.86+0.1*Math.sin(t*31)+0.22*knob))];},120);
  load([['Raw Umber',2.5],['Transparent Red Oxide',1],['French Ultramarine',0.8]],0.5,15,0.7,'round');
  await S.path(bp(0),1);
  await S.skipTo('satin',{points:[branch(0.3),branch(0.7)]});
  load(BARK,0.95,9,0.22,'round');
  await S.path(bp(0.42),1);
  load(BARK,0.9,15,0.5,'round');
  log('the twigs the fruit hang from, and bare ones');
  for(const f of fruits){
    V.brushRadius=8;V.brushPigment=0.9;
    await S.path(f.twig.map(([x,y],i,a)=>[x,y,0.95-0.35*i/(a.length-1)]),4);
  }
  h.setBrushPreset('rigger');V.dipLoad=0.45;V.brushPigment=0.85;
  const twig=async(x,y,ang,len,w,depth)=>{
    const bend=(rnd()-0.5)*0.5, n=8, p=[];let cx=x,cy=y,a=ang;
    for(let i=0;i<=n;i++){p.push([cx,cy,Math.max(0.08,w*(1-0.75*i/n))]);a+=bend/n+(rnd()-0.5)*0.12;cx+=Math.cos(a)*len/n;cy+=Math.sin(a)*len/n;}
    V.brushRadius=Math.max(1.6,4.5*w);await S.path(p,3);
    if(depth>0){const j=3+Math.floor(rnd()*3);await twig(p[j][0],p[j][1],a+(rnd()<0.5?-1:1)*(0.5+rnd()*0.4),len*0.55,w*0.6,depth-1);
      if(rnd()<0.6)await twig(p[n-2][0],p[n-2][1],a+(rnd()-0.5)*1.2,len*0.4,w*0.45,0);}
  };
  for(const [t,ang,len] of [[0.12,-1.1,150],[0.36,-1.35,190],[0.58,-0.9,170],[0.86,-1.2,120],[0.66,0.9,110],[0.15,1.2,90],[0.93,0.5,80]]){
    const [x,y]=branch(t);await twig(x,y+(ang>0?4:-2),ang,len,0.9,2);
  }
  await dry([[500,220],[318,408],[606,452],[828,318]]);
  await S.look('4-branch');

  log('a last flurry: white gouache flicked across');
  S.tool('spatter');h.setBrushPreset('round');h.setBrush('White Gouache');V.brushPigment=0.95;V.dipLoad=0.5;
  V.spatterReach=130;V.spatterDensity=0.035;V.spatterSize=0.12;
  for(let j=0;j<9;j++){const x=80+rnd()*860,y=80+rnd()*600;await S.path([[x-40,y-10,1],[x+40,y+14,1]],2);}
  await dry([[500,400]]);
  await S.look('5-finished');
  log('done');
})();
