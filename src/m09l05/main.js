import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { filling } from "../../shared/math/view/fill-plot.js";
import { basin } from "../../shared/math/models/basin.js";
import { elevation,sectionView } from "../../shared/math/view/basin.js";
import { label,group,line,polygon } from "../../shared/math/view/draw.js";
import { notation,pow,frac,parens,root } from "../../shared/math/view/notation.js";

const plot=filling({capacity:8,H:3,rate:1});
const marks=[0,1,2,3,4,5,6,7,8];
function record(level){
  return ({ctx,p,m})=>{
    const t=m.at(track([0,0],[6,1,linear],[12,1],[30,4,linear],[33,4],[57,8,linear]));
    const time=level?t:m.at(track([0,0],[4,1,linear],[32,8,linear]));
    const {v,cup}=plot(ctx,p,time,{level,marks});
    if(level){
      for(const i of marks.slice(1)){
        if(i>time)break;
        const s=v.cut(cup.fill(i/8).u);
        line(ctx,[s.left,s.right],p.ink,1.9,[6,6]);
      }
    }
  };
}
const v=elevation(basin("cone",Math.sqrt(8/Math.PI),3),{x:211,y:349,height:300});
function layers({ctx,p,m}){
  sectionView(ctx,p,v,0);
  for(const [i,n] of [1,7,19].entries()){
    const lower=v.cut(i/3),upper=v.cut((i+1)/3),ink=[p.ink,p.other,p.mark][i];
    const y=(lower.Y+upper.Y)/2,d=m.stagger(i,4,0,3.8);
    group(ctx,{opacity:d},()=>{
      polygon(ctx,[lower.left,upper.left,upper.right,lower.right],ink+"6b",ink,2.7);
      line(ctx,[[upper.right[0],upper.Y],[405,upper.Y],[405,lower.Y],[lower.right[0],lower.Y]],ink,1.8,[7,6]);
      label(ctx,"10 cm",459,y,{size:25,color:ink});
      notation(ctx,p,[frac(n,27),"· 8 l"],622,y,{size:35,ink});
    });
  }
}
function inverse({ctx,p,m}){
  const u=m.at(track([0,.5],[12,.5],[22,1],[27,.5]));
  const s=sectionView(ctx,p,v,u,{ratio:1,labels:1});
  const h=frac("h","H"),t=frac("t","T");
  notation(ctx,p,[t,"=",pow(parens(h),3)],555,94,{size:44});
  group(ctx,{opacity:m.range(4,10)},()=>notation(ctx,p,[h,"=",root(t,3)],555,230,{size:46}));
  if(u===.5){
    label(ctx,"1 von 8 min",555,343,{color:p.mark,size:29});
    line(ctx,[s.left,s.right],p.mark,4);
  }
}
sequence([
 {paper:"tide",paint:record(false),lines:[
  [0,"Unser Kegel ist 30 cm hoch und fasst 8 l. Er ist leer. Ein Liter fließt pro Minute hinein. Die Uhr läuft im Zeitraffer."],
  [9,"Zeichne rechts nur die Literzahl auf. Nach jeder Minute kommt ein weiterer Punkt hinzu."],
  [17,"Die Zuwächse sind gleich. Das ist die Gerade aus Klasse 8. Der Wasserstand links wandert inzwischen immer langsamer.","1 l/min · t = V"],
  [26,"Für diesen Graphen spielt die Gefäßform keine Rolle. Wir zählen jeden Liter, den die Leitung liefert."],
  [34,"Nach acht Minuten ist das Glas voll. Wir halten den Zufluss an. Jetzt starten wir denselben Versuch noch einmal."]
 ]},
 {paper:"linen",paint:record(true),lines:[
  [42,"Tausche an der senkrechten Achse die Liter gegen Zentimeter. Jeder Punkt steht jetzt so hoch wie der Wasserspiegel."],
  [49,"Nach einer Minute sind 15 cm erreicht. Der erste Liter hat das untere Achtel des Volumens gefüllt."],
  [57,"In der zweiten Minute kommt wieder ein Liter. Jetzt steigt die Oberfläche nur noch um knapp vier Zentimeter."],
  [66,"Vergleiche die Linien im Glas. Je näher wir dem Rand kommen, desto enger liegen die Litermarken beieinander."],
  [75,"Nach vier Minuten sind vier Liter im Gefäß. Halb voll bedeutet hier schon knapp 24 cm Höhe."],
  [84,"Der Graph steigt weiter. Dass er flacher wird, bedeutet eine kleinere Höhenänderung pro Minute."],
  [92,"Der letzte Liter hebt die Oberfläche nur noch um etwa 1,3 cm. Trotzdem ist die Leitung so weit offen wie am Anfang."]
 ]},
 {paper:"meadow",paint:layers,lines:[
  [101,"Vergleiche nun Schichten gleicher Dicke. Die erste reicht bis zu einem Drittel der Höhe. Sie enthält ein Siebenundzwanzigstel des Ganzen."],
  [110,"Bis zwei Drittel Höhe passen acht Siebenundzwanzigstel hinein. Ziehe die unterste Schicht ab. Für die mittlere bleiben sieben."],
  [119,"Oben fehlen noch neunzehn. Jede Schicht ist zehn Zentimeter dick. Oben braucht es für dieselbe Höhe viel mehr Wasser.","1 + 7 + 19 = 27"]
 ]},
 {paper:"linen",paint:inverse,lines:[
  [128,"T ist die gesamte Füllzeit. Bei konstantem Zufluss ab leer ist der Zeitanteil gleich dem Volumenanteil.","t/T = V/Vollvolumen"],
  [136,"Der Volumenanteil ist die dritte Potenz des Höhenanteils. Die dritte Wurzel führt von der Zeit zurück zur Höhe."],
  [144,"Diese Wurzelkurve gilt bis zum Rand. In der ersten von acht Minuten erreichen wir bereits die halbe Höhe.","0 ≤ t ≤ T"]
 ]}
],{cover:73});
