import { sequence } from "../../shared/math/stage/sequence.js";
import { meadow } from "../../shared/math/view/meadow.js";
import { scale,baseline,swarm,boxDiagram } from "../../shared/math/view/boxplot.js";
import { dots,boxplot } from "../../shared/math/models/boxplot.js";
import { ranked } from "../../shared/math/view/ranks.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { paperFold } from "../../shared/math/view/fold.js";
import { rankPaths } from "../../shared/math/core/lanes.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
const values=[6,2,8,1,6,3,2,5],q=boxplot(values);
const grass=meadow(values,8,{cell:83,seed:181});
const x=i=>89+83*i,journey=rankPaths(values);
function token(ctx,p,n,X,Y,active,ink=p.other){
  dot(ctx,X,Y,29,active?ink:p.soft,p.paper,2.4);
  label(ctx,n,X,Y,{size:31,color:active?p.paper:p.ink,weight:600});
}
function sort({ctx,p,m}){
  const u=m.range(4,11),v=m.range(11,21,linear);
  group(ctx,{opacity:1-v},()=>grass.paint(ctx,p,48,54));
  for(const {i,value,middle} of ranked(values)){
    const [slot,rise]=journey(i,v);
    group(ctx,{opacity:u},()=>token(ctx,p,value,x(slot),95+123*u+83*rise,middle&&m.t>=21,p.mark));
  }
  group(ctx,{opacity:m.range(21,24)},()=>{
    line(ctx,[[380,131],[380,286]],p.ink,2,[6,6]);
    label(ctx,"(3 + 5) : 2 = 4",380,332,{size:36,color:p.mark});
  });
}
const angle=track([0,0],[4,0],[9,1],[12,1],[17,0]);
function halves({ctx,p,m}){
  const turn=m.at(angle),sep=m.range(15,21);
  const draw=i=>{
    const j=i<4?0:1;
    const pos=x(i)+(j?1:-1)*19*sep;
    const active=(i===1||i===2)&&m.t>=21||(i===5||i===6)&&m.t>=34;
    token(ctx,p,q.sorted[i],pos,173,active,j?p.mark:p.other);
    label(ctx,i+1,pos,232,{size:22,color:p.ink});
  };
  line(ctx,[[380,57],[380,259]],p.ink,2.4,[7,6]);
  for(let i=0;i<4;i++)draw(i);
  if(turn)group(ctx,{opacity:.43},()=>paperFold(ctx,[380,300],[380,0],turn,()=>{
    box(ctx,380,112,331,142,p.other+"44",10,p.other);
    for(let i=4;i<8;i++)dot(ctx,x(i),173,29,null,p.other,4);
  },{lift:[0,-.26]}));
  else for(let i=4;i<8;i++)draw(i);
  if(m.t<18)label(ctx,"4 Plätze   |   4 Plätze",380,322,{color:p.ink,size:31});
  group(ctx,{opacity:m.range(18,21)},()=>{
    for(const [i,t] of ["untere Hälfte","obere Hälfte"].entries())label(ctx,t,195+i*370,72,{size:28,color:p.ink});
  });
  group(ctx,{opacity:m.range(23,26)},()=>label(ctx,"Q₁ = (2 + 2) : 2 = 2",195,315,{size:28,color:p.other}));
  group(ctx,{opacity:m.range(36,39)},()=>label(ctx,"Q₃ = (6 + 6) : 2 = 6",565,315,{size:28,color:p.mark}));
}
const s=scale(0,9);
function positions({ctx,p,m}){
  const u=m.range(5,15),v=m.range(16,21);
  group(ctx,{opacity:m.range(0,4)},()=>baseline(ctx,p,s,304,{grid:203}));
  dots(q.sorted).forEach(({x:value,row},i)=>{
    const a=mix(x(i),s.x(value),u),b=mix(85,270-row*62,u);
    token(ctx,p,value,a,b,true);
  });
  group(ctx,{opacity:v},()=>{
    for(const [v,t] of [[2,"Q₁"],[4,"M"],[6,"Q₃"]]){
      line(ctx,[[s.x(v),110],[s.x(v),179]],p.mark,3);
      label(ctx,t+" = "+v,s.x(v),71,{size:28,color:p.mark});
    }
  });
}
function make({ctx,p,m}){
  const u=m.range(6,11),v=m.range(14,19),w=m.range(24,30);
  baseline(ctx,p,s,318,{grid:284});
  const alpha=1-m.range(30,37);
  group(ctx,{opacity:alpha},()=>swarm(ctx,p,s,q.sorted,83,{r:14}));
  group(ctx,{opacity:alpha},()=>{
    for(const [i,z] of q.marks.entries()){
      const e=[0,4].includes(i)?w:i===2?v:u;
      line(ctx,[[s.x(z),107],[s.x(z),107+160*e]],p.ink,2,[6,6]);
    }
  });
  boxDiagram(ctx,p,s,q.marks,211,{core:u,center:v,ends:w,labels:[w===1?"1":"",u===1?"2":"",v===1?"4":"",u===1?"6":"",w===1?"8":""]});
  if(m.t>=37)label(ctx,"Minimum · Q₁ · Median · Q₃ · Maximum",380,64,{color:p.ink,size:30});
}
function read({ctx,p,m}){
  baseline(ctx,p,s,295,{grid:256});
  boxDiagram(ctx,p,s,q.marks,177,{labels:["1","2","4","6","8"]});
  const all=m.t>=12;
  const [a,b]=all?[1,8]:[2,6];
  line(ctx,[[s.x(a),67],[s.x(b),67]],p.mark,4);
  for(const x of [a,b])dot(ctx,s.x(x),67,6,p.mark);
  label(ctx,all?"Spannweite   8 − 1 = 7":"Quartilsabstand   6 − 2 = 4",380,363,{size:29,color:p.ink});
}
sequence([
 {paper:"meadow",paint:sort,lines:[
   [0,"Auf der zweiten Modellwiese haben wir acht gleich große Felder. Für jedes steht eine Zahl für die offenen Blüten."],
   [7,"Jedes Feld zählt einmal. Auch die beiden Felder mit sechs Blüten liefern zwei getrennte Beobachtungen."],
   [13,"Sortiere die Zahlen. Jetzt geht es um die Reihenfolge der Werte. Die Lage der Felder auf der Wiese lassen wir los."],
   [21,"Bei acht Werten liegen Platz vier und fünf in der Mitte. Der Median ist der Mittelwert aus drei und fünf, also vier."],
   [29,"Vier kommt in der Reihe gar nicht vor. Die Mitte kann zwischen zwei beobachteten Werten liegen."]
 ]},
 {paper:"linen",paint:halves,lines:[
   [36,"Falte die Reihe zwischen dem vierten und dem fünften Platz. Genau vier Werte liegen auf jeder Seite."],
   [44,"Beim Umklappen decken sich die Plätze. Die Zahlen auf ihnen dürfen verschieden sein."],
   [52,"Wir klappen zurück. Um die beiden Quartile zu finden, bestimmen wir nun in jeder Hälfte einen eigenen Median."],
   [59,"Unten stehen eins, zwei, zwei und drei. In dieser Vierergruppe sind der zweite und der dritte Platz die Mitte."],
   [66,"Beide Male steht dort zwei. Der Mittelwert ist zwei. Das ist das untere Quartil, kurz Q₁."],
   [73,"Oben stehen fünf, sechs, sechs und acht. Die Mitte dieser Hälfte liegt zwischen den beiden Sechsen."],
   [81,"Der Mittelwert ist sechs. Das ist das obere Quartil Q₃. Die Mitte der ganzen Reihe heißt auch zweites Quartil."],
   [90,"Wir nutzen hier Halbmediane. Bei einer ungeraden Anzahl lassen wir dabei den einzelnen mittleren Wert aus beiden Hälften heraus."]
 ]},
 {paper:"tide",paint:positions,lines:[
   [99,"Bis hierher hatte jeder Platz denselben Abstand. Auf der Zahlengeraden zählt jetzt die wirkliche Differenz der Zahlen."],
   [107,"Die beiden Zweien wandern auf dieselbe Stelle. Wir stapeln gleiche Werte übereinander. Auch bei sechs liegen zwei Punkte."],
   [115,"Unten zwei, in der Mitte vier, oben sechs. Die Zahlen zwei und sechs gehören zu den Quartilen. Die Vier markiert den Median."],
   [124,"Die äußeren beiden Beobachtungen liefern noch zwei Zahlen. Das Minimum ist eins. Das Maximum ist acht."]
 ]},
 {paper:"linen",paint:make,lines:[
   [132,"Ein Boxplot verdichtet diese acht Beobachtungen zu fünf Marken auf einer gemeinsamen Skala."],
   [138,"Die Box reicht vom unteren Quartil zwei bis zum oberen Quartil sechs."],
   [146,"In die Box setzen wir beim Median vier einen Strich. Er muss keineswegs immer in der Mitte der Box stehen."],
   [155,"In unserer Darstellung reichen die beiden Arme bis zum kleinsten und zum größten Wert, hier eins und acht."],
   [163,"Andere Darstellungen kennzeichnen ungewöhnliche Werte einzeln. Prüfe deshalb immer zuerst die vereinbarte Regel."],
   [170,"Wir nehmen die Punkte weg. Aus diesen fünf Marken kannst du die ursprüngliche Reihe nicht mehr vollständig zurückgewinnen."]
 ]},
 {paper:"meadow",paint:read,lines:[
   [177,"Die Breite der Box ist der Quartilsabstand. Sechs minus zwei ergibt vier. Sie beschreibt die Streuung der mittleren Hälfte."],
   [185,"Bei gleichen Werten kann die Box samt Rändern mehr als die Hälfte enthalten."],
   [190,"Für die Spannweite genügen die äußeren Werte. Von eins bis acht ist der Abstand sieben."],
   [196,"Was geschieht, wenn nur das größte Feld seinen Wert ändert?"]
 ]}
],{cover:170});
