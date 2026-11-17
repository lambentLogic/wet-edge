window.__paintDone = (async () => {
  const S = window.__sim, h = S.headless, v = S.values;
  h.setPaper('coldPress', 413);
  h.setTone('natural');
  S.clear();
  S.tool('paint');
  const blue = 'French Ultramarine', rust = 'Transparent Red Oxide', gold = 'Transparent Yellow Oxide';
  let seed = 413;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  function load(preset, pigment, radius, strength, wetness) {
    h.setBrushPreset(preset);
    h.setBrush(pigment);
    Object.assign(v, { brushRadius: radius, brushPigment: strength, dipLoad: wetness });
  }
  load('mop', [[blue,3],[rust,1]], 20,.13,.76);
  for (let i=0;i<27;i++) {
    const x=random()*980-80, y=441+random()*310, w=32+random()*190;
    await S.path([[x,y,.09],[x+w*.34,y-2,.64],[x+w*.82,y+1,.35],[x+w,y,.05]],1);
  }
  for(let i=0;i<43;i++){
    const root=80+random()*142, height=90+random()*365, lean=(random()-.38)*height*.98;
    const head=i%4===0;
    load('round',[[gold,1+random()*3],[rust,1],[blue,.4+random()]],head?4:8,.25+random()*.38,.42);
    const line=[];
    for(let j=0;j<=9;j++){
      const t=j/9;
      line.push([root+lean*t+height*.23*t*t,775-height*t,head?.54:.08+Math.sin(Math.PI*t)**.8*.9]);
    }
    await S.path(line,1);
    if(head){
      const [x,y]=line[9], dx=(lean/height+.46)*34;
      load('round',[[rust,2],[blue,1]],8,.76,.42);
      await S.path([[x,y,.35],[x+dx*.25,y-9,.9],[x+dx*.8,y-27,.85],[x+dx,y-34,.21]],2);
    }
  }
  await S.wait(.8);
})();
