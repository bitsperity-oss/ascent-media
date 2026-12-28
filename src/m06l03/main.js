import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,box,line } from "../../shared/math/view/draw.js";
import { layer,gradient } from "../../shared/math/view/surface.js";
import { waterBench } from "../../shared/math/scenes/water-bench.js";
import { litreView,paintLitre } from "../../shared/math/scenes/litre-tiles.js";
import { orbit,brick } from "../../shared/math/view/solid.js";
import { rings } from "../../shared/math/material/ripple.js";
import { motion } from "../../shared/math/core/motion.js";
import { random,mix } from "../../shared/math/core/numbers.js";

const {stage,word,ink,gold,mint,cream}=waterBench("night",194);
const sheet=layer(304,304,ctx=>{
  const rand=random(72);
  box(ctx,0,0,304,304,gradient(ctx.createLinearGradient(0,0,189,304),
    "#2e92a1","#b7eacd","#6dbcb6","#399296"));
  for(let i=0;i<120;i++){
    const x=352*rand()-46,y=rand()*304;
    line(ctx,[[x,y],[x+49*rand(),y-3]],"#fff2b451",1.3);
  }
},2);
function opening({ctx,m,index}){
  stage(ctx);
  ctx.drawImage(sheet,62,48,304,304);
  if(!m.reduced&&m.t<8)for(const [x,y,t] of [[152,241,0],[259,129,3.34]])
    rings(ctx,x,y,78,m.t-t,{aspect:1,duration:2.68});
  if(index<4)box(ctx,62,48,304,304,null,0,cream);
  for(let i=1;i<10;i++){
    const x=62+i*30.4,y=48+i*30.4;
    const a=m.reduced?m.range(16,19):m.stagger(i,.46,15.95,1.42);
    const b=m.reduced?m.range(24,27):m.stagger(i,.46,23.95,1.42);
    if(a)line(ctx,[[x,48],[x,48+304*a]],ink,2.1);
    if(b)line(ctx,[[62,y],[62+304*b,y]],ink,2.1);
  }
  if(index===4)group(ctx,{opacity:m.range(32,33.6)},()=>paintLitre(ctx,litreView(motion(0))));
  word(ctx,["1 mm hoch","1 m  =  10 dm","10 Streifen","10 · 10 Felder","100 Plättchen"][index],562,149,gold,37,310);
  word(ctx,["auf 1 m²","auf jeder Seite","je 1 dm breit","je 1 dm²","je 1 mm hoch"][index],562,219,cream,35,311);
}
function detail({ctx,m,index}){
  stage(ctx);
  const c=orbit({yaw:-1.09,pitch:mix(.94,.33,m.range(.81,6.92)),scale:27,
    target:[5,5,.05],center:[239,193]});
  const point=brick(ctx,c,[0,0,0],[10,10,.1],{colors:["#b67325","#c98c43","#ffcc62"],edge:"#ffeaaa",width:2.24});
  line(ctx,[point([.24,0,1]),point([1,.76,1])],"#fff8cd88",17);
  line(ctx,[point([.12,0,1]),point([1,.88,1])],"#fff8cd88",5);
  dot(ctx,...point([.5,.5,1]),14,"#854324",cream,3.2);
  if(!index){
    word(ctx,"1 dm  ×  1 dm",588,147,gold,34,261);
    word(ctx,"1 mm hoch",588,221,cream,33,258);
  }else{
    word(ctx,"Nah am Rand",588,48,cream,32,260);
    for(let i=0;i<10;i++)box(ctx,535,89+i*21,105,21,i===9?gold:"#b6e2d652",0,cream);
    line(ctx,[[524,89],[496,89],[496,299],[524,299]],mint,3.8);
    line(ctx,[[640,288],[666,288]],gold,3.2);
    word(ctx,"1 mm",700,288,gold,28,76);
    word(ctx,"1 cm",575,353,mint,35);
    word(ctx,"Die Kante vergrößert",232,352,cream,32,390);
  }
}
function assemble({ctx,m,index}){
  stage(ctx);
  const view=litreView(m);
  paintLitre(ctx,view);
  const text=["","Je zehn übereinander","10 · 1 mm  =  10 mm","10 mm  =  1 cm",
    "10 Stapel   ·   je 1 cm hoch","Je zehn übereinander","10 · 1 cm  =  10 cm","Das goldene Stück liegt oben"];
  if(index)word(ctx,text[index],380,372,index%2?cream:gold,32);
}
function cube({ctx,m,index}){
  stage(ctx);
  const x=mix(380,213,m.range(.06,3.84));
  const view=litreView(motion(64));
  view.c=orbit({target:[5,5,5],center:[x,194],scale:view.scale,yaw:-.71,pitch:.39});
  paintLitre(ctx,view);
  const corner=view.c.project([0,0,0]);
  const ends=[[10,0,0],[0,10,0],[0,0,10]].map(view.c.project);
  for(let i=0;i<3;i++){
    const a=m.range(4.05+i*.88,4.87+i*.88);
    if(a)line(ctx,[corner,corner.map((v,k)=>mix(v,ends[i][k],a))],gold,4.65);
  }
  group(ctx,{opacity:m.range(3.35,4)},()=>{
    word(ctx,"An einer Ecke",570,119,cream,34,319);
    word(ctx,index?"je 1 dm":"je 10 cm",570,178,gold,39);
  });
  if(index)word(ctx,"1 dm³  =  1 l",570,262,mint,43,330);
}
function same({ctx}){
  stage(ctx);
  paintLitre(ctx,litreView(motion(0)));
  const view=litreView(motion(64));
  view.c=orbit({target:[5,5,5],center:[566,192],scale:15.5,yaw:-.71,pitch:.39});
  paintLitre(ctx,view);
  word(ctx,"1 mm auf 1 m²",214,377,cream,30,306);
  word(ctx,"1 Liter",566,375,gold,35);
  word(ctx,"=",411,196,mint,47);
}
sequence([
  {paint:opening,paper:"night",lines:[
    [0,"Von oben siehst du einen Quadratmeter. Das Regenwasser darauf ist einen Millimeter hoch. Wie können wir es in Liter umrechnen?"],
    [8,"Wir wollen einen Würfel bauen. Dafür ist der Dezimeter praktisch. In einen Meter passen zehn Dezimeter."],
    [16,"Wir teilen die Schicht zuerst in zehn gleich breite Streifen. Jeder ist einen Dezimeter breit und zehn Dezimeter lang."],
    [24,"Zehn gleiche Abschnitte je Streifen ergeben hundert Quadrate. Die Schicht ist überall gleich hoch."],
    [32,"Stell dir das Wasser über jedem Quadrat als dünnes Plättchen vor. Das links oben bekommt einen goldenen Punkt."]
  ]},
  {paint:detail,paper:"night",lines:[
    [40,"Das goldene Stück hat dieselben Maße wie alle anderen. Seine Grundfläche ist ein Quadrat von einem Dezimeter Seite."],
    [48,"Die Kante ist nur einen Millimeter hoch. Zehn solcher Höhen passen in einen Zentimeter. Merke dir diesen ersten Zehner."]
  ]},
  {paint:assemble,paper:"night",lines:[
    [56,"Jetzt stapeln wir in Gedanken. Schau auf das goldene Stück links oben. Wohin wird es wandern?"],
    [64,"In jeder waagerechten Reihe sammeln wir die Plättchen ganz rechts. Das erste liegt schon dort."],
    [72,"Jedes weitere legt sich genau darauf. Zähle die Höhen zusammen. Wie hoch ist der Stapel, sobald das goldene Stück landet?"],
    [80,"Zehn Millimeter, also ein Zentimeter. Das goldene Plättchen liegt ganz oben auf einem der zehn Stapel."],
    [88,"Auch die anderen neun Stapel sind je einen Zentimeter hoch. Wir nehmen jetzt immer einen ganzen Stapel auf einmal."],
    [96,"Wieder liegen die Stücke genau aufeinander. Kein Wasser kommt dazu. Kein Plättchen fehlt."],
    [104,"Zehn Stapel von je einem Zentimeter ergeben zehn Zentimeter. Gleich landet das goldene Stück."],
    [112,"Es liegt immer noch oben. Siehst du die zehn dickeren Streifen? Jeder besteht aus zehn dünnen Schichten."]
  ]},
  {paint:cube,paper:"night",lines:[
    [120,"Die quadratische Grundfläche ist zehn Zentimeter lang und breit. Nun beträgt auch die Höhe zehn Zentimeter."],
    [128,"Das ist ein Würfel mit einem Dezimeter Kantenlänge. Ein Kubikdezimeter ist genau ein Liter."]
  ]},
  {paint:same,paper:"night",lines:[
    [136,"Wir haben dieselben hundert Teile nur anders angeordnet. Deswegen ergibt ein Millimeter Regen auf einem Quadratmeter genau einen Liter."]
  ]}
],{cover:139});
