// Night Shift · Astra, 17 December 2026
// node tools/paint.mjs paintings/night-shift.js --looks paintings/night-shift-looks --save paintings/night-shift.wcpaint
window.__paintDone = (async () => {
  // Night Shift. An imagined silk moth on natural cold press.
  // One frame per segment. Two substeps for broad strokes, one for much of the detail.
  // The dryer is on while I work, to let the contours catch up with the brush.
  const S=window.__sim, h=S.headless, V=S.values;
  h.setPaper('coldPress',95); h.setTone('natural'); S.clear(); S.tool('paint');
  const old={simSpeed:V.simSpeed,dryingPace:V.dryingPace,dryerStrength:V.dryerStrength};
  try {
    Object.assign(V,{simSpeed:120,dryingPace:3,dryerStrength:80});
    S.act('dry',true);
    const sea='Phthalo Turquoise', sun='Bismuth Vanadate Yellow', honey='Transparent Yellow Oxide',
          sky='French Ultramarine', rose='Quinacridone Magenta', wine='Perylene Maroon',
          dusk='Perylene Violet', fir='Perylene Green', chalk='White Gouache';
    const ink=[[fir,3],[wine,2],[sky,1]], plum=[[wine,3],[rose,1],[sky,1]];
    let hand=1;
    function pt([x,y,p=1]){
      const u=x*hand*(hand<0?1:.95), t=y+(hand<0?0:.047*x);
      return [528+.968*u-.25*t,287+.25*u+.968*t,p];
    }
    function pen(pig,r,c,w=.44,kind='round'){
      h.setBrushPreset(kind); h.setBrush(pig);
      Object.assign(V,{brushRadius:r,brushPigment:c,dipLoad:w});
    }
    const line=(...path)=>S.path(path.map(pt),1);
    const dab=(x,y,p=1)=>line([x,y,p],[x,y,p]);
    async function both(mark){for(hand of [-1,1])await mark(hand);}
    const look=async name=>{console.log('[paint] '+name+' at '+S.time().toFixed(2));await S.look(name);};
    // Trailing ribbons. One side blows back on itself.
    await both(async s=>{
      const wind=s<0?-31:22;
      pen([[sea,3],[sky,1]],24,.24,.48);
      await line([154,132,.3],[169,163,.96],[173,201,.74],[169,247,.44],[156,296,.29],
          [143+wind*.3,334,.44],[136+wind*.7,361,.72],[133+wind,387,.9],[127+wind,406,.66],[116+wind,422,.15]);
      pen([[sea,2],[fir,1]],10,.44,.35);
      await line([184,166,.23],[187,196,.65],[177,243,.43],[162,294,.18],
          [149+wind*.3,332,.24],[148+wind*.7,362,.7],[147+wind,388,.91],[137+wind,406,.14]);
      pen([[sun,2],[honey,1]],9,.68,.44);
      await line([126+wind*.7,364,.12],[122+wind,386,.69],[114+wind,410,.94],[110+wind,420,.2]);
    });
    // Hindwings fan out in four strokes, the yellow runs into blue-green.
    await both(async s=>{
      pen([[sea,1],[sun,1.6]],57,.19,.49,'mop');
      await line([17,28,.2],[46,70,.58],[84,112,1],[122,153,.94],[155,179,.57],[168,192,.12]);
      pen([[sea,2],[sun,1]],56,.24,.54,'mop');
      await line([24,24,.15],[80,69,.72],[132,99,1],[177,129,.99],[193,147,.55],[193,158,.12]);
      pen([[sea,3],[sky,1]],52,.25,.5,'mop');
      await line([24,20,.2],[74,34,.64],[135,53,1],[201,79,.98],[226,97,.71],[221,115,.3]);
      pen([[sea,2],[fir,1]],23,.34,.29);
      await line([54,110,.1],[76,139,.32],[112,168,.62],[140,185,.64],[170,191,.08]);
    });
    await look('01-train');

    // Crescent moth forewings. The upper stroke turns up and back on itself.
    await both(async s=>{
      pen([[sea,2],[sun,.45]],57,.21,.45,'mop');
      await line([14,0,.15],[60,1,.6],[128,-5,1],[207,-13,.98],[270,-42,.94],[315,-74,.85],
        [342,-100,.53],[363,-126,.28],[372,-148,.06]);
      pen([[sea,3],[sky,1]],56,.26,.44,'mop');
      await line([40,11,.12],[113,34,.76],[180,42,.97],[240,36,.93],[287,12,.75],
        [321,-24,.78],[345,-67,.52],[362,-116,.13]);
      pen([[sea,2],[sun,1.3]],46,.21,.46,'mop');
      await line([21,-7,.12],[87,-29,.65],[156,-48,.93],[227,-64,.88],[288,-85,.82],[330,-104,.62],[370,-142,.05]);
      pen([[fir,1],[sea,2],[sky,1]],34,.31,.34,'mop');
      await line([15,27,.1],[91,47,.55],[149,66,.75],[192,81,.9],[229,80,.71],[274,61,.5],[310,26,.08]);
      pen([[sea,2],[sky,3]],31,.31,.42);
      await line([237,66,.07],[270,58,.62],[295,34,.86],[316,9,.81],[333,-26,.58],[349,-70,.3],[368,-126,.08]);
      pen([[honey,2],[sun,1]],20,.42,.4);
      await line([13,-1,.4],[55,-28,.91],[96,-48,.75],[167,-71,.6],[235,-90,.56],[292,-107,.41],[341,-125,.3],[373,-147,.03]);
    });
    await look('02-silk');

    // Wine at the costa and broken crescents. Each eye is three nested curves.
    V.simSpeed=60;
    await both(async s=>{
      pen(plum,12,.72,.38);
      await line([4,-15,.3],[32,-30,.94],[66,-47,.93],[107,-64,.72],[161,-78,.56],
        [227,-94,.44],[284,-109,.42],[322,-120,.54],[348,-132,.57],[371,-149,.22]);
      pen([[dusk,2],[sky,1]],9,.46,.33);
      await line([363,-121,.4],[350,-88,.66],[340,-48,.56],[331,-26,.21]);
      await line([296,25,.1],[279,48,.38],[254,54,.36],[237,71,.59],[217,70,.36],[205,81,.33],[187,81,.07]);
      for(const [x,y,k] of [[158,-4,1],[123,117,.68]]){
        const arc=(r,t,ps)=>line(...ps.map(([a,b,p])=>[x+k*(a*r+t),y+k*b*r,p]));
        pen(ink,13*k,.91,.39);
        await arc(1,0,[[16,-26,.15],[0,-24,.65],[-16,-16,.92],[-21,-1,1],[-17,15,.86],[-3,22,.65],[14,23,.2]]);
        pen([[honey,1],[sun,1]],12*k,.95,.36);
        await arc(.86,4,[[13,-22,.12],[-1,-17,.74],[-12,-9,.86],[-13,4,.94],[-6,13,.72],[11,22,.26]]);
        pen(plum,10*k,.74,.33);
        await arc(.73,10,[[5,-21,.1],[-8,-11,.72],[-10,3,.92],[-1,15,.77],[16,21,.11]]);
      }
    });
    await look('03-crescents');

    // The underside of the abdomen curls out from behind a pale furry collar.
    hand=1;
    pen([[dusk,3],[honey,2]],22,.58,.42);
    await line([0,29,.4],[0,62,.96],[2,94,.94],[2,124,.75],[0,151,.48],[-4,162,.15]);
    pen(ink,11,.93,.41);
    await line([10,37,.5],[16,62,.9],[16,91,.77],[13,119,.54],[7,144,.39],[-3,161,.16]);
    pen([[sun,1],[honey,2]],12,.71,.37);
    await line([-9,38,.1],[-11,61,.84],[-9,90,.72],[-7,118,.57],[-6,139,.08]);
    pen(ink,25,.96,.44);
    await line([1,-27,.29],[0,-14,.99],[0,9,1],[0,31,.91],[2,57,.29]);
    pen([[wine,2],[rose,1]],18,.87,.39);
    await line([-19,-13,.3],[-6,-3,.89],[-4,21,.8],[-8,36,.19]);
    await both(async()=>{
      pen(ink,4,.87,.43,'rigger');
      await line([6,-14,1],[21,-47,.91],[39,-70,.72],[66,-86,.62],[97,-95,.52],[119,-92,.1]);
      pen([[dusk,2],[honey,1]],12,.47,.27);
      await line([24,-49,.19],[41,-66,.84],[64,-80,.94],[90,-91,.56],[113,-93,.07]);
      pen(ink,9,1,.43);
      await line([12,-20,.77],[14,-15,.8]);
      pen([[honey,1],[sun,2]],9,.92,.42);
      await line([1,-2,.1],[14,3,.8],[24,15,.92],[23,28,.54],[18,40,.16]);
    });
    await look('04-collar');

    // Comb the antennae. Keep the tips fine, leave room between barbs.
    await both(async()=>{
      pen([[dusk,2],[honey,1]],2.3,.58,.41,'rigger');
      for(let i=0;i<13;i++){
        const t=(i+.2)/13,x=29+84*t,y=-56-80*t+43*t*t,w=4+11*Math.sin(t*3.14);
        await line([x+6,y+w*.92],[x,y,.8],[x-6,y-w,.24]);
      }
      pen([[chalk,3],[honey,1]],4,.86,.34,'rigger');
      await line([23,-46],[37,-62,.66],[55,-76,.39],[87,-89,.13]);
      pen(ink,5,.97,.38);
      await line([11,-20],[13,-16,.96]);
      pen(chalk,2.6,1.3,.44);
      await dab(12,-20);
    });
    // Soft glints on the velvet and five broken bands across the abdomen.
    hand=1;
    pen([[chalk,2],[sun,1]],4,.76,.38,'rigger');
    for(let i=0;i<5;i++){
      const x=15-i*1.6,y=68+i*16;
      await line([-x,y],[-2,y+4,.6],[x,y+1,.19]);
    }
    pen([[chalk,3],[honey,1]],5,.95,.35,'rigger');
    for(let i=-3;i<=3;i++)await line([i*4,3+Math.abs(i)*1.5],[i*5,15+Math.abs(i),.76],[i*6,24+5*Math.cos(i*2),.15]);
    await line([-13,58],[-12,77,.64],[-10,116,.11]);
    // Let a few veins wander past the blue edge.
    await both(async()=>{
      pen([[fir,1],[sea,2]],2.6,.23,.4,'rigger');
      for(const path of [
        [[46,-9],[126,-31,.91],[235,-63,.54],[327,-98,.25]],
        [[54,15],[132,27,.6],[203,57,.45],[237,83,.16]],
        [[182,-16],[243,-33,.65],[296,-51,.31],[345,-85,.12]],
        [[182,4],[242,8,.86],[280,21,.29],[297,40,.1]],
        [[74,76],[95,114,.56],[130,164,.31],[147,183,.08]],
        [[145,116],[173,136,.67],[188,163,.2]],
        [[185,159],[181,192,.68],[169,248,.33],[157,290,.1]]
      ])await line(...path);
    });
    await look('05-combs');

    // A milky window in each eye and a little burst of pale scales.
    S.checkpoint();
    V.simSpeed=120;
    await both(async s=>{
      for(const [x,y,k] of [[158,-4,1],[123,117,.68]]){
        pen([[chalk,4],[sun,1]],6*k,1.28,.32);
        await line([x-4*k,y-19*k],[x-12*k,y-10*k,.87],[x-13*k,y,.75],[x-9*k,y+10*k,.45],[x+1*k,y+16*k,.1]);
        pen(chalk,8*k,1.32,.36);
        await line([x+12*k,y-12*k],[x+9*k,y-4*k,.81],[x+10*k,y+5*k,1],[x+15*k,y+14*k,.19]);
        pen(chalk,3*k,1.5,.41);
        await dab(x-19*k,y-12*k);
      }
      pen([[chalk,4],[honey,1]],5,1.23,.39);
      for(const [x,y,p] of [[257,38,.8],[269,30,.49],[280,19,.66],[289,6,.41],[319,-28,.58],[334,-61,.24],[152,165,.68],[161,173,.3],[174,184,.38]])
        await line([x,y],[x+3,y+3,p]);
      pen([[chalk,4],[sun,1]],3,.86,.39,'rigger');
      await line([151,309],[141+(s<0?-17:13),351,.56],[130+(s<0?-26:20),390,.26]);
      pen(chalk,3,1.5,.45);
      await line([10,-22],[12,-21,.95]);
    });
    await look('06-windows');

    // Some scales come off in flight.
    S.checkpoint();
    const spray={spatterReach:V.spatterReach,spatterDensity:V.spatterDensity,spatterSize:V.spatterSize};
    S.tool('spatter');
    Object.assign(V,{spatterReach:92,spatterDensity:.046,spatterSize:.16});
    pen([[chalk,3],[sun,1]],8,1,.38);
    await both(async()=>{
      await line([267,16],[328,-51]);
      await line([90,152],[150,180]);
    });
    V.spatterDensity=.026; V.spatterReach=123; V.spatterSize=.28;
    pen([[sea,3],[sky,1]],8,.33,.42);
    await S.path([[324,381],[219,307]],1);
    await S.path([[762,432],[839,398]],1);
    await S.path([[332,602],[341,675]],1);
    pen([[honey,3],[wine,1]],8,.44,.4);
    await S.path([[843,309],[909,272]],1);
    await S.path([[224,121],[192,66]],1);
    Object.assign(V,spray);S.tool('paint');
    await look('07-dust');

    // Dry the surface for the last look. Leave gum curing to the next sitting.
    V.simSpeed=240;V.dryerStrength=100;
    for(let i=0;i<14;i++){
      const {w,s}=await S.stats();
      console.log('[paint] '+JSON.stringify({i,w,s}));
      if(w.max<.004 && s.max<.0125)break;
      await S.wait(.25);
    }
  } finally {
    S.act('dry',false); Object.assign(V,old);
  }
  await S.look('night-shift');
})();
