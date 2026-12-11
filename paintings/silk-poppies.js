// Silk poppies, after the rain
window.__paintDone = (async () => {
  const S=window.__sim, h=S.headless, v=S.values;
  h.setPaper('coldPress',83); h.setTone('natural'); S.clear(); S.tool('paint');
  const red='Pyrrole Scarlet', pink='Quinacridone Rose', wine='Perylene Maroon',
    green='Perylene Green', gold='Transparent Yellow Oxide', blue='French Ultramarine',
    leaf=[[green,2],[gold,3]], ink=[[green,2],[wine,2],[blue,1]];
  let seed=31;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function load(p,r,c,w=.55,b='round'){
    h.setBrushPreset(b); h.setBrush(p);
    Object.assign(v,{brushRadius:r,brushPigment:c,dipLoad:w});
  }
  const stroke=(...p)=>S.path(p,2);
  load(leaf,5,.53);
  await stroke([549,790,.5],[509,656,.8],[449,526,.63],[395,426,.9],[361,335,.8],[355,283,.7]);
  await stroke([562,785,.9],[574,672,.52],[602,576,.76],[644,488,.9],[678,432,.58]);
  load(leaf,4,.41);
  await stroke([535,779,.7],[536,651,.6],[524,517,.74],[517,378,.53],[526,276,.7],[550,194,.55],[571,158,.82],[589,146,.87],[604,148,.9],[615,161,1],[617,182,.65]);
  load(leaf,21,.57,.68);
  await stroke([617,176,.23],[613,193,.88],[616,210,1],[626,230,.05]);
  load(green,8,.56,.37);
  await stroke([619,179,.1],[625,195,.8],[626,214,.57],[626,229,.06]);
  // Divided leaves
  for(const [x,y,dx,dy] of [[503,654,-228,-158],[565,716,222,-150],[479,590,-45,-143],[534,741,-205,-64],[610,563,141,-46]]){
    load(leaf,4,.42);
    await stroke([x,y,.9],[x+dx*.52,y+dy*.65,.65],[x+dx,y+dy,.05]);
    for(let i=1;i<=9;i++){
      const t=i/11, a=x+dx*t,b=y+dy*t*(1.6-.6*t), k=(i%2?1:-1)*(.18+rand()*.25)*(1-t);
      load([[green,1],[gold,.45+rand()*2]],7+rand()*8,.25+rand()*.36,.44);
      await stroke([a,b,.1],[a+dx*.09-dy*k*.46,b+dy*.08+dx*k*.46,.85],[a+dx*.17-dy*k*.7,b+dy*.14+dx*k*.7,.5],[a+dx*.29-dy*k,b+dy*.22+dx*k,.03]);
    }
  }
  async function bloom(x,y,s,tilt,flat){
    function pt(a,r,p){
      const u=Math.cos(a)*r*s, z=Math.sin(a)*r*s*flat;
      return [x+u*Math.cos(tilt)-z*Math.sin(tilt),y+z*Math.cos(tilt)+u*Math.sin(tilt),p];
    }
    for(let i=0;i<5;i++){
      const a=i*1.257-2.9, length=[142,159,127,149,119][i];
      for(let j=-2;j<=2;j++){
        const q=a+j*.246, r=length-8*j*j+rand()*16;
        load([[red,4],[pink,.25+rand()],[gold,i===1?.8:.08]],s*(25+rand()*10),.23+rand()*.36,.54,'round');
        await stroke(pt(q,r,.56),pt(q+.04,r*.83,1),pt(q+.09,r*.53,.78),pt(q+.16,17,.18));
      }
      load(wine,24*s,.53,.35);
      await stroke(pt(a,12,.8),pt(a,44,.94),pt(a-.08,91,.04));
    }
    return async () => {
    for(let i=0;i<19;i++){
      const a=i*6.28/19;
      load(ink,5*s,.94,.43);
      await stroke(pt(a,14,.72),pt(a+.09,29,.43),pt(a+.13,39+rand()*17,.84));
    }
    load(leaf,15*s,.85,.49);
    await stroke([x-4,y-3,.78],[x+3,y+3,1]);
    };
  }
  const right = await bloom(676,399,.76,.43,.71);
  const left = await bloom(350,271,1,-.24,.87);
  S.act("dry",true); await S.wait(6); S.act("dry",false);
  await left(); await right(); await S.wait(.45);
})();
