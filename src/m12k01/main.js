import { sequence } from "../../shared/math/stage/sequence.js";
import { normal } from "../../shared/math/models/normal.js";
import { normalSample } from "../../shared/math/models/normal-sample.js";
import { classify } from "../../shared/math/models/classed-sample.js";
import { refine } from "../../shared/math/models/class-split.js";
import { plane } from "../../shared/math/models/plane.js";
import { windGrass } from "../../shared/math/material/wind-grass.js";
import { densityBars,densityFrame } from "../../shared/math/view/density-chart.js";
import { label,box,line,dot,group } from "../../shared/math/view/draw.js";
import { curve } from "../../shared/math/view/plot.js";
import { mix } from "../../shared/math/core/numbers.js";
import { toss } from "../../shared/math/core/motion.js";

const law=normal(42,4),values=normalSample(law,160),field=windGrass(values);
const grid=plane([26,58],[0,.15],[87,66,621,245]);
const widths=[8,4,2,1];
const levels=widths.map(w=>classify(values,Array.from({length:32/w+1},(_,i)=>26+w*i)));
function meadow({ctx,p,m}){
  const u=m.range(7,14),v=m.range(14,20);
  field.paint(ctx,p,m.reduced?1.33:m.t,{straight:u,sort:v});
  group(ctx,{opacity:u},()=>{
    line(ctx,[[45,339],[714,339]],p.ink,3.8);
    label(ctx,"160 Halme",375,374,{size:31,color:p.ink,face:"Fraunces"});
  });
}
function frame(ctx,p){
  densityFrame(ctx,p,grid,{unit:"cm",marks:[26,34,42,50,58],dy:.05});
}
function gather({ctx,p,m}){
  const fade=m.range(0,5);
  const tips=field.paint(ctx,p,0,{straight:1,sort:1,opacity:1-fade});
  group(ctx,{opacity:fade},()=>frame(ctx,p));
  const {bars,rows}=levels[0];
  const h=grid.sy/(8*values.length),w=grid.sx*8;
  for(const {i,j,rank} of rows){
    const t=m.stagger(field.ranks[i],.036,.1,3.7);
    const [x,y]=toss(tips[i],[grid.x(bars[j].center),grid.y(0)-(rank+.5)*h],37,t);
    if(t<.25)dot(ctx,x,y,2.4,p.mark);
    else{
      const width=mix(4,w,(t-.25)/.75);
      box(ctx,x-width/2,y-h/2,width,h,i%2?p.other:p.ink);
    }
  }
  group(ctx,{opacity:m.range(8.9,10)},()=>label(ctx,"Fläche = 1",708,38,{align:"right",size:26,color:p.mark}));
}
function finer({ctx,p,m,index,beat}){
  frame(ctx,p);
  const i=Math.min(3,index);
  const z=beat.range(.6,4.2);
  const bins=i?refine(levels[i-1].bars,levels[i].bars,z):levels[0].bars;
  densityBars(ctx,p,grid,bins,{opacity:1-.37*m.range(24,29)});
  label(ctx,"Fläche = 1",708,38,{align:"right",size:26,color:p.mark});
  const end=m.range(22.5,29);
  if(end>0)curve(ctx,grid,law.height,p.mark,{width:5.1,end:grid.x0+32*end});
  group(ctx,{opacity:1-end},()=>label(ctx,"Breite "+widths[i]+" cm",93,369,{color:p.ink,size:25,align:"left"}));
  group(ctx,{opacity:end},()=>label(ctx,"Modell   μ = 42 cm    σ = 4 cm",93,369,{color:p.mark,size:24,align:"left"}));
}
sequence([
  {paint:meadow,paper:"meadow",lines:[
    [0,"Wind läuft über die Wiese. Die Spitzen sinken und steigen. Die Halme behalten ihre Länge."],
    [7,"Die Luft wird still. Wir legen alle Halme mit dem Fuß an dieselbe Linie. Ihre Längen sind für diesen Film simuliert."],
    [14,"Aus dem Durcheinander wird eine Reihe. Links der kürzeste Halm. Rechts der längste."]
  ]},
  {paint:gather,paper:"meadow",lines:[
    [21,"Jede Spitze wandert zu ihrer Länge auf der waagerechten Skala. Jeder Halm hinterlässt ein kleines Stück Fläche."],
    [27,"160 Stücke. Jedes trägt ein Hundertsechzigstel bei. Zusammen füllen sie eine Fläche von eins."]
  ]},
  {paint:finer,paper:"meadow",lines:[
    [33,"Acht Zentimeter passen in eine Klasse. Diese breiten Stufen verbergen noch viele Unterschiede."],
    [38,"Jetzt vier Zentimeter. Die Höhen ändern sich. Beide Hälften zusammen behalten die vorige Fläche."],
    [44,"Noch einmal teilen. Die Stufen werden schmaler, manche wachsen, andere sinken."],
    [50,"Bei einem Zentimeter Breite zeichnen sich die Zufallsschwankungen dieser einen Wiese ab."],
    [56,"Über die Stufen legt sich die glatte Kurve des Modells, aus dem unsere 160 Längen stammen."],
    [61,"Die Wiese hat einzelne Halme. Was zählt die Fläche unter dieser Kurve?"]
  ]}
],{cover:3.3});
