import { sequence } from "../../shared/math/stage/sequence.js";
import { layer,gradient } from "../../shared/math/view/surface.js";
import { group,dot,box,label,line } from "../../shared/math/view/draw.js";
import { greenhouse,cask } from "../../shared/math/material/greenhouse.js";
import { bench } from "../../shared/math/material/bench.js";
import { beech } from "../../shared/math/material/rain.js";
import { crystal } from "../../shared/math/material/crystal.js";
import { rings } from "../../shared/math/material/ripple.js";
import { rainPlane } from "../../shared/math/scenes/rain-plane.js";
import { waterShape } from "../../shared/math/models/water-shape.js";
import { mix } from "../../shared/math/core/numbers.js";

const garden=greenhouse(),grove=beech([[139,99],[686,141]],259);
const morning=layer(760,400,ctx=>{garden(ctx);cask(ctx,{fill:.34});},1.6);
const lens=crystal(morning,{size:451,index:1.333});
const desk=bench("dawn",184,{foreground:false});
const rain=rainPlane(843),shape=waterShape([100,100],[10,5],1000);
const ink="#133c35",cream="#fff7d4",gold="#ffcb64";
function word(ctx,s,x,y,color=cream,size=34,max=587){
  label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:7});
}
function bead({ctx,m}){
  const u=m.range(0,8.34),fall=m.range(11.45,14.4,t=>t*t);
  const x=mix(350,380,u),y=185+24*u+310*fall,r=111+34*u;
  grove(ctx);
  box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,28,712,399),"#0d312775","#133a3928","#ffe6982a"));
  for(const [a,b,size] of [[85,208,23],[213,86,17],[580,54,30],[638,255,36],[192,312,21],[701,307,12]])
    lens(ctx,a,b,size);
  dot(ctx,x+5,y+7,r+1,"#112d2b88");
  lens(ctx,x,y,r);dot(ctx,x,y,r,null,"#d1fff8ce",2.5);
}
function stage(ctx){
  desk(ctx,()=>box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),"#072f356a","#12423768","#3018164c")));
}
function pane(ctx,m,u,{fill=1,light=0}={}){
  const q=shape.at(u);
  const h=q.level+1.6;
  const unit=4.46*(100/q.width)**.446;
  const model={...q,height:h,wall:.23};
  return rain(ctx,model,{time:m.reduced?.32:m.t,x:380,y:206-32*u,
    yaw:.46+.11*u,pitch:.35-.14*u,unit,light,fraction:fill*q.level/h});
}
function shower({ctx,m,index}){
  stage(ctx);
  const light=1-m.range(8.7,14.85);
  const {c}=pane(ctx,m,0,{light,fill:.18+.82*m.range(0,14.85)});
  if(!m.reduced&&m.t<3.6)rings(ctx,...c.project([50,50,.05]),117,m.t,{aspect:c.normal[2]});
  if(index>=1)word(ctx,"1 m  ×  1 m",380,69,gold,42);
  if(index===2){
    const t=m.range(16.1,19.94);
    line(ctx,[[199,331],[199+362*t,331]],gold,3.8);
    word(ctx,"Nur 1 mm hoch",380,367,cream,34);
  }
}
function narrow({ctx,m,index}){
  stage(ctx);
  const u=m.range(2,20.59);
  const {c}=pane(ctx,m,u);
  if(!index)word(ctx,"Ein Gedankenversuch",380,62);
  if(index===1)word(ctx,"Dieselbe Menge Wasser",380,365,gold);
  if(index===2){
    const [x,y]=c.project([10,0,20]);
    const f=m.range(20.64,22.64);
    line(ctx,[[x,y],[x+101*f,y]],gold,3.5);
    group(ctx,{opacity:f},()=>word(ctx,"1 Liter",x+164,y,gold,34,112));
    word(ctx,"Das Glas von nahem",380,364);
  }
}
function question({ctx,m}){
  stage(ctx);
  pane(ctx,m,0);
  word(ctx,"1 mm auf 1 m²",380,60,gold,42);
  word(ctx,"Wirklich ein Liter?",380,358,cream,39);
}
sequence([
  {paint:bead,paper:"night",lines:[
    [0,"Im Tropfen steht ein kleines Gewächshaus auf dem Kopf. Dort wachsen unsere Bohnen."],
    [7,"Jeden Morgen brauchen die Pflanzen Wasser. Heute hat es nur kurz geregnet."]
  ]},
  {paint:shower,paper:"night",lines:[
    [14,"Lass uns den Regen auffangen. Wir legen eine quadratische Glasscheibe mit einem niedrigen Rand waagerecht hin."],
    [22,"Die Scheibe ist einen Meter lang und einen Meter breit. Alles Wasser bleibt darauf."],
    [30,"Nach dem Schauer ist die Schicht nur einen Millimeter hoch. Wie viel Wasser würdest du darin vermuten?"]
  ]},
  {paint:narrow,paper:"night",lines:[
    [38,"Stell dir ein Glas vor, dessen Wände wir verschieben können. Wir rücken sie langsam nach innen."],
    [46,"Der Boden wird kleiner. Das Wasser steigt. Wir geben keinen Tropfen dazu. Jetzt gehen wir näher heran."],
    [54,"Aus der flachen Schicht wird eine hohe Säule. Am schmalen Glas steht die Marke für einen Liter."]
  ]},
  {paint:question,paper:"night",lines:[
    [64,"Kann eine so dünne Schicht wirklich einen ganzen Liter ergeben? Finden wir es heraus, ohne uns auf die Marke zu verlassen."]
  ]}
],{cover:5});
