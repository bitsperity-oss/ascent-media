import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { ellipse,gradient } from "../../shared/math/view/surface.js";
import { vessel } from "../../shared/math/models/water.js";
import { glass } from "../../shared/math/view/vessel.js";
import { landscape } from "../../shared/math/material/valley.js";
import { drop,rings } from "../../shared/math/material/ripple.js";
import { mix } from "../../shared/math/core/numbers.js";
import { stills } from "../../shared/math/core/stills.js";

const far=landscape(),inside=landscape();
const pond=stills(0,7,8.75,11.8);
function morning({ctx,p,m:clock}){
  const m=pond(clock);
  far(ctx,760,400,"dawn");
  const t=m.range(0,7);
  const x=356+4*Math.sin(m.t*1.3);
  const fall=m.range(7,8,u=>u*u);
  const y=95+34*t+158*fall;
  box(ctx,0,323,760,77,"#163933");
  const pool=gradient(ctx.createLinearGradient(0,219,0,389),"#a1cfbf","#508884","#193f4a");
  ellipse(ctx,380,311,317,79);ctx.fillStyle=pool;ctx.fill();
  ellipse(ctx,380,284,316,68);ctx.fillStyle="#a4dbdb";ctx.fill();
  ctx.save();ctx.clip();
  group(ctx,{x:0,y:379,sy:-.52,sx:1,opacity:.75},()=>far(ctx,760,400,"dawn"));
  group(ctx,{opacity:.43*(1-m.range(7.7,8.2)),y:357,sy:-.46,sx:1},()=>drop(ctx,x,y,73));
  rings(ctx,x,284,320,m.t-8,{aspect:.21,duration:5.7});
  if(m.t>8&&m.t<9.5){
    const q=(m.t-8)/1.5;
    for(let i=0;i<9;i++){
      const d=(i-4)/4;
      dot(ctx,x+132*d*q,284-(157-86*Math.abs(d))*q*(1-q),4+3*q,"#fff9d6");
    }
  }
  ctx.restore();
  ellipse(ctx,380,284,316,68);ctx.strokeStyle="#ffe7bc";ctx.lineWidth=7;ctx.stroke();
  if(fall<1)drop(ctx,x,y,46-21*fall,{sky:inside,stretch:1+.45*fall});
  group(ctx,{opacity:clock.range(12,15)},()=>{
    box(ctx,0,0,760,400,p.paper);
    glass(ctx,{model:vessel("cylinder",127,98),x:204,y:319,height:98,volume:water});
  });
}

// Render all distances with one scale. Cross-section times level remains invariant.
const water=Math.PI*63.5**2*248;
function compare({ctx,p,m}){
  const u=m.range(14,22),v=m.range(31,39),k=u-v;
  const r1=mix(127,90,k),r2=mix(63.5,90,k);
  const h1=mix(98,197,k),h2=mix(294,197,k);
  const a=vessel("cylinder",r1,h1), b=vessel("cylinder",r2,h2);
  const mirror=m.range(0,3.8);
  line(ctx,[[37,320],[725,320]],p.grid,2);
  glass(ctx,{model:a,x:204,y:319,height:h1,volume:water});
  group(ctx,{opacity:mirror},()=>glass(ctx,{model:b,x:560,y:319,height:h2,volume:water}));
  group(ctx,{opacity:m.range(7,11)},()=>{
    const first=319-a.level(water),second=319-b.level(water);
    line(ctx,[[204,first],[380,first]],p.other,2,[7,6]);
    line(ctx,[[380,second],[560,second]],p.mark,2,[7,6]);
    if(Math.abs(first-second)>2)line(ctx,[[380,first],[380,second]],p.ink,2);
  });
  group(ctx,{opacity:m.range(22,25)},()=>{
    for(const x of [204,560])label(ctx,"¼ l",x,363,{size:35,face:"Fraunces",color:p.ink});
    label(ctx,"=",380,362,{size:34,color:p.mark});
  });
}

sequence([{paint:morning,paper:"tide",lines:[
  [0,"Am Rand des Bachs hängt noch ein Tropfen."],
  [5,"Ein ganzer Morgen passt in sein Spiegelbild."],
  [9,"Auf der Schale zieht er Kreise bis zum Rand."]
]},{paint:compare,paper:"tide",lines:[
  [15,"Daneben ein schmales Glas."],
  [20,"Wo ist mehr Wasser?"],
  [25,"Rechts steht es viermal so hoch. Links nimmt es viel mehr Platz auf dem Boden ein."],
  [31,"Stell dir vor, die Wände geben nach. Kein Tropfen kommt dazu. Keiner läuft aus."],
  [38,"Sobald die Gefäße gleich breit sind, treffen sich die Wasserlinien.","Ein Viertelliter in jedem Gefäß."],
  [46,"Die Schale wird wieder breit. Das Glas wieder schmal."],
  [55,"Die Höhe ändert sich. Die Wassermenge bleibt gleich.","¼ l = 250 ml"]
]}],{cover:4});
