import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,dot,box } from "../../shared/math/view/draw.js";
import { diceTable } from "../../shared/math/view/dice-table.js";
import { die } from "../../shared/math/material/die.js";
import { pairs,sum,frequency } from "../../shared/math/models/outcomes.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { lanes } from "../../shared/math/core/lanes.js";
import { mix } from "../../shared/math/core/numbers.js";

const table=diceTable();
const space=pairs(),counts=frequency(space,sum);
const title=(ctx,p,t,y,ink=p.ink,size=32)=>label(ctx,t,575,y,{size,color:ink,max:286,face:"Fraunces"});
function exchange({ctx,p,m}){
  const u=m.range(10,16);
  for(const [i,n] of [2,5].entries()){
    const x=i?504:256;
    group(ctx,{x,y:186,sx:Math.abs(Math.cos(Math.PI*u)),sy:1},()=>{
      die(ctx,u<.5?n:7-n,0,0,69,{tone:i?"blue":"red"});
    });
  }
  label(ctx,"Rot",256,52,{color:p.mark,size:31});
  label(ctx,"Blau",504,52,{color:p.other,size:31});
  label(ctx,u===0?"( 2 , 5 )":u===1?"( 5 , 2 )":"2 + 5 = 5 + 2",380,338,{color:p.ink,size:40,face:"Fraunces"});
}
function square({ctx,p,m}){
  const a=m.range(0,7),one=m.t<17,two=m.t>=17&&m.t<25;
  const pair=two?[5,2]:[2,5];
  table.paint(ctx,p,{
    mode:"pair",focus:one||two?pair:null,
    fade:(r,b,i)=>m.t>=52?(r===b?1:1-.88*m.range(52,55)):a*(.11+.89*((one||two)&&r===pair[0]?1:m.stagger(i,.94,23,1.3))),
    select:(r,b)=>m.t>=7&&m.t<25&&r===pair[0]&&b===pair[1]
  });
  if(m.t>=52){
    title(ctx,p,"Gekoppelt",125);
    title(ctx,p,"Rot = Blau",205,p.mark);
    title(ctx,p,"6 Paare",282);
  }else if(m.t<25){
    die(ctx,pair[0],514,111,42,{tone:"red"});
    die(ctx,pair[1],633,111,42,{tone:"blue"});
    title(ctx,p,"( "+pair.join(" , ")+" )",222);
    title(ctx,p,"Zeile "+pair[0]+" · Spalte "+pair[1],305);
  }else{
    title(ctx,p,"6 · 6",80);
    title(ctx,p,"36 Paare",158,p.mark,42);
    if(m.t>36){
      title(ctx,p,"1/6 · 1/6",264,p.other);
      title(ctx,p,"= 1/36",322);
    }
  }
}
function diagonal({ctx,p,m}){
  const target=Math.round(m.at(track([0,2],[9,2],[15,3],[21,3],[35,7],[42,7],[53,12])));
  table.paint(ctx,p,{select:(a,b)=>a+b===target});
  const n=counts.get(target);
  title(ctx,p,"Summe "+target,70);
  title(ctx,p,n+(n===1?" Paar":" Paare"),153,p.mark,39);
  for(let i=0;i<n;i++)dot(ctx,575+(i-(n-1)/2)*39,214,11,p.other);
  title(ctx,p,"P = "+n+"/36",300,p.ink,36);
}
const x=s=>70+62*(s-2);
// First shear the table until each diagonal occupies its own column. Then
// compact each column from below, retaining the original top-to-bottom order.
const columnPosition=lanes(space.map(pair=>table.at(...pair)),space.map(([a,b])=>{
  const s=a+b;
  return [x(s),292-38*(Math.min(6,s-1)-a)];
}),{extent:[51,38],delay:.4});
function rebuild({ctx,p,m}){
  const a=m.range(0,3);
  group(ctx,{opacity:1-a},()=>table.paint(ctx,p,{}));
  const all=m.range(19,22);
  group(ctx,{opacity:m.range(17,19)},()=>{
    label(ctx,"Anzahl der Paare",380,33,{color:p.ink,size:25});
    line(ctx,[[31,312],[727,312]],p.ink,2.4);
    for(const [s,n] of counts){
      label(ctx,s,x(s),338,{size:25,color:p.ink});
      group(ctx,{opacity:all},()=>label(ctx,n,x(s),291-38*n,{size:27,color:p.ink}));
    }
    label(ctx,"Augensumme",380,377,{color:p.ink,size:24});
  });
  const t=m.range(3,10,linear)+m.range(11,17,linear);
  const w=mix(49,45,a),h=mix(49,35,a);
  for(const [i,pair] of space.entries()){
    const s=sum(pair),[u,v]=columnPosition(i,t);
    group(ctx,{opacity:a},()=>{
      box(ctx,u-w/2,v-h/2,w,h,s===7?p.glow:p.soft,5,p.other);
      label(ctx,s,u,v,{size:21,color:s===7?"#402b1e":p.ink});
    });
  }
}
sequence([
 {paper:"linen",paint:exchange,lines:[
   [0,"Beim ersten Würfel achten wir auf Rot, beim zweiten auf Blau. Rot zeigt zwei, Blau fünf.","Erste Stelle Rot   ·   zweite Stelle Blau"],
   [8,"Tausche die beiden Augenzahlen. Die Summe ist noch immer sieben."],
   [16,"Wir unterscheiden trotzdem zwei Ergebnisse. Ein Paar zählt die Plätze mit.","(2, 5) ≠ (5, 2)"]
 ]},
 {paper:"tide",paint:square,lines:[
   [24,"Die rote Zahl bestimmt die Zeile. Wenn Rot zwei zeigt, steht die zweite Zeile fest."],
   [32,"Die blaue Zahl bestimmt die Spalte. Die Fünf führt uns in das fünfte Feld der zweiten Zeile.","(2, 5)"],
   [41,"Andersherum landen wir in Zeile fünf und Spalte zwei. Es ist ein anderer Platz im Raster.","(5, 2)"],
   [49,"Jede der sechs roten Zahlen erlaubt sechs blaue Partner. Jede Kombination hat genau ein Feld.","6 · 6 = 36"],
   [57,"Wir nehmen an, dass die Würfel fair sind und unabhängig fallen. Eine bestimmte rote Zahl hat die Chance ein Sechstel."],
   [66,"Bei jeder roten Zahl hat Blau weiterhin sechs gleich wahrscheinliche Möglichkeiten. Jedes Feld erhält ein Sechstel von einem Sechstel.","1/6 · 1/6 = 1/36"],
   [76,"Wären die Würfel verbunden und zeigten stets dieselbe Zahl, blieben nur sechs Felder. Fairness allein genügt also nicht."]
 ]},
 {paper:"clay",paint:diagonal,lines:[
   [86,"Ersetze jedes Paar durch seine Summe. Oben links steht zwei. Nur eins und eins liefern diese Zahl.","1 + 1 = 2"],
   [96,"Für drei passt schon ein zweites Paar. Der Streifen wächst schräg durch das Raster.","1 + 2 = 2 + 1"],
   [106,"Geh in einem Streifen ein Feld tiefer und eines nach links. Rot gewinnt eins, Blau verliert eins. Was bleibt gleich?"],
   [116,"Die Summe bleibt gleich. Der längste Streifen erreicht jede Zeile und jede Spalte."],
   [123,"Sechs verschiedene Paare liefern sieben. Du kannst jede rote Zahl durch genau eine blaue ergänzen.","P(Summe 7) = 6/36 = 1/6"],
   [130,"Jenseits der sieben werden die Streifen wieder kürzer. Für zwölf bleibt nur die doppelte Sechs."]
 ]},
 {paper:"night",paint:rebuild,lines:[
   [140,"Behalte die Siebener im Blick. Die Zeilen verschieben sich, bis gleiche Summen genau übereinanderstehen."],
   [149,"Die Spalten richten sich an einer Grundlinie aus. Jeder Stein steht weiter für ein Paar mit der Wahrscheinlichkeit 1/36."],
   [160,"Lies oben die Anzahl der Paare ab. Ihre Summe ist 36. Elf mögliche Summen bedeuten also keineswegs elf gleiche Chancen.","P(Summe s) = Anzahl passender Paare ÷ 36"]
 ]}
],{cover:124});
