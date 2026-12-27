import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { stock } from "../../shared/math/models/stock.js";
import { plane } from "../../shared/math/models/plane.js";
import { strips,stripEdges } from "../../shared/math/models/strips.js";
import { waterGate } from "../../shared/math/scenes/water-gate.js";
import { arrow,group,label,box,line } from "../../shared/math/view/draw.js";
import { liquidTile } from "../../shared/math/view/glass-strips.js";
import { decimal } from "../../shared/math/view/plot.js";

const pond=stock(18,[[3,2],[2,-3]]),gate=waterGate();
const bars=strips(t=>t<3?2:-3,stripEdges(0,5,1));
const timeAt=(m,path)=>m.reduced?Math.floor(path(m.t)):m.at(path);
const clock=track([0,0],[4,0],[19,3,linear],[29,5,linear]);
const replay=track([0,0],[2,0],[14,3,linear],[22,5,linear]);
function badge(ctx,x,y,w,text,color="#fff4c6"){
  box(ctx,x-w/2,y-22,w,44,"#102d2eed",15);
  label(ctx,text,x,y+1,{color,size:25,max:w-15});
}
function weir({ctx,m},finish=false){
  const t=finish?5:timeAt(m,clock),state=pond.at(t);
  gate.draw(ctx,m.reduced?0:m.t,state.change/6);
  badge(ctx,623,53,206,"Teich rechts");
  if(finish){
    badge(ctx,387,342,520,"Bilanz   0 l         Durchfluss gesamt   12 l");
    return;
  }
  const up=t<3;
  const color=up?"#acfff5":"#ffc68d";
  badge(ctx,137,51,220,up?"+2 l/min":"−3 l/min",color);
  const a=[81,88],b=[193,88];
  for(const [w,c] of [[10,"#132829"],[5,color]])arrow(ctx,up?a:b,up?b:a,c,w,19);
  badge(ctx,383,348,287,"Minute  "+decimal(t,1));
}
function ledger({ctx,p,m}){
  const t=timeAt(m,replay),state=pond.at(t);
  group(ctx,{x:10,y:12,sx:.56},()=>gate.draw(ctx,m.reduced?0:m.t,state.change/6));
  const g=plane([0,5],[-3,2],[465,74,260,246]);
  for(const {a,b,i,height} of bars.cells){
    const u=g.x(a),v=g.y(0),w=(g.x(b)-u)*Math.min(1,Math.max(0,t-a));
    if(!w)continue;
    const h=g.sy*Math.abs(height);
    liquidTile(ctx,u,v+(height<0?h:0),w,h,height<0?{light:"#ffd99b",deep:"#c97445",edge:"#82471c"}:{});
    if(t>=b)label(ctx,i<3?"+2":"−3",u+g.sx/2,v-g.sy*height/2,{size:25,color:"#0d2f3c",weight:600});
  }
  line(ctx,[[459,g.y(0)],[731,g.y(0)]],p.ink,3);
  label(ctx,"Rate in l/min",594,38,{size:25,color:p.ink});
  for(let i=0;i<6;i++)label(ctx,i,g.x(i),342,{size:21,color:p.ink});
  label(ctx,"Zeit in min",595,378,{size:22,color:p.ink});
  label(ctx,"Hinein   "+decimal(state.added,1)+" l",217,275,{size:30,color:p.other,face:"Fraunces"});
  label(ctx,"Hinaus   "+decimal(state.removed,1)+" l",217,320,{size:30,color:p.mark,face:"Fraunces"});
  label(ctx,"Änderung   "+decimal(state.change,1)+" l",217,369,{size:28,color:p.ink});
}
sequence([
  {paint:f=>weir(f),paper:"meadow",lines:[
    [0,"Am Wehr liegt ein Blatt im Gegenlicht. Rechts beginnt der Teich. Die helle Linie ist unsere Messstelle."],
    [6,"Das Blatt treibt nach rechts. In jeder Minute gelangen zwei Liter durch das Wehr in den Teich."],
    [13,"Drei Minuten lang strömt Wasser hinein. Beobachte das Blatt, wenn der Strom umkehrt."],
    [19,"Jetzt fließen pro Minute drei Liter hinaus. Die neue Richtung bekommt ein Minuszeichen."],
    [25,"Nach zwei weiteren Minuten ist das Blatt fast wieder am Ausgangspunkt. Ist am Wehr überhaupt etwas passiert?"]
  ]},
  {paint:ledger,paper:"linen",lines:[
    [31,"Wir sehen noch einmal hin. Jede Minute hinterlässt einen Streifen. Die Breite ist die Zeit, die Höhe die Rate."],
    [38,"Über der Linie wächst ein Beitrag nach dem anderen. Drei Minuten mal zwei Liter pro Minute ergeben sechs Liter."],
    [45,"Unter der Linie entstehen die Spuren der Rückströmung. Jede ist eine Minute breit und reicht drei Einheiten hinab."],
    [53,"Die Flächen sind gleich groß. Für die Änderung des Teichinhalts erhalten sie entgegengesetzte Vorzeichen.","6 l − 6 l = 0 l"],
    [60,"Für die Menge, die durch das Wehr ging, zählt jede Richtung mit ihrem Betrag.","6 l + 6 l = 12 l"]
  ]},
  {paint:f=>weir(f,true),paper:"meadow",lines:[
    [67,"Ein Blatt liegt wieder am Anfang. Die Bilanz ist null. Was würden die Streifen erzählen, wenn die Rate in jedem Augenblick anders wäre?"]
  ]}
],{cover:12});
