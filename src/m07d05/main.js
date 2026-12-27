import { sequence } from "../../shared/math/stage/sequence.js";
import { linear } from "../../shared/math/core/motion.js";
import { tank } from "../../shared/math/view/tank.js";
import { decimal } from "../../shared/math/view/plot.js";
import { table } from "../../shared/math/view/table.js";
import { product } from "../../shared/math/view/product.js";
import { dot,box,label,line,group } from "../../shared/math/view/draw.js";
import { drop } from "../../shared/math/material/ripple.js";
import { proofLines } from "../../shared/math/view/reason.js";

function fills({ctx,p,m,index,beat,data}){
  const n=data;
  const time=12/n*beat.range(1,1+12/n,linear);
  const a=tank(ctx,p,{count:n,capacity:12,rate:1,time,t:m.reduced?0:m.t,
    markers:[0,3,6,9,12],w:412,x:310,h:165,y:337,show:false});
  label(ctx,"je 1 l/min",310,45,{size:31,color:p.other});
  label(ctx,"nach",626,159,{size:29,color:p.ink});
  label(ctx,decimal(time,1)+" min",626,208,{size:36,color:p.mark});
  label(ctx,decimal(a.volume(time),1)+" l",310,372,{size:32,color:p.ink});
  if(index)label(ctx,n+" l/min",625,290,{size:32,color:p.other});
}
function cell(ctx,p,s,i){
  box(ctx,1-s/2,1-s/2,s-2,s-2,i%2?"#1b6371":"#155361",4);
  drop(ctx,0,2,s*.32);
}
function grid({ctx,p,m,data,beat,index}){
  const [a,b]=data;
  const t=beat.range(1,5);
  product(ctx,p,{total:12,from:a,to:b,x:428,y:199,unit:39,cell,
    t,visible:index?12:m.range(1,7,linear)*12,
    top:n=>n+" min",left:n=>n+(n===1?" Hahn":" Hähne")});
  const eq=index===0?"1 Feld = 1 Hahn für 1 min":t===0||t===1?
    (12/(t?b:a))+" · "+(t?b:a)+" = 12":"12 Felder";
  label(ctx,eq,380,363,{size:33,color:p.mark});
}
function compare({ctx,p,m,index}){
  const active=index===0?0:index===1?1:index===2?2:index===3?3:4;
  const pairs=[1,2,3,4,6];
  const n=pairs[active];
  table(ctx,p,[["Hähne",...pairs],["Zeit in min",...pairs.map(x=>12/x)],["Produkt",...pairs.map(()=>12)]],{
    y:37,h:80,active,key:189,show:(i,j)=>j===2?m.stagger(i,.38,16,.5):m.stagger(i,.46,0,.7)});
  group(ctx,{opacity:m.range(1,3)},()=>{
    label(ctx,n+" · "+(12/n)+" = 12",380,338,{size:46,color:p.mark,face:"Fraunces"});
  });
}
function limits({ctx,p,m,index}){
  const time=4*m.range(2,14,linear);
  for(const [i,x] of [226,570].entries()){
    const cap=i?2:Infinity;
    const a=tank(ctx,p,{x,y:317,w:253,h:153,capacity:12,count:3,rate:1,cap,time,t:m.reduced?0:m.t,markers:[]});
    label(ctx,i?"enge Leitung":"frei",x,41,{size:32,color:i?p.mark:p.ink});
    if(i){
      line(ctx,[[x-128,73],[x+58,73]],"#905139",11);
      for(let j=0;j<3;j++)line(ctx,[[x-116+j*84,74],[x-116+j*84,123]],"#905139",8);
    }
    label(ctx,a.total+" l/min",x,380,{size:28,color:p.other});
  }
  box(ctx,30,177,49,135,p.paper,19);
  group(ctx,{x:53,y:244,angle:-Math.PI/2},()=>label(ctx,decimal(time,1)+" min",0,0,{size:28,color:p.mark}));
}
sequence([
  {paint:fills,paper:"tide",lines:[
    [0,"Ein Hahn liefert gleichmäßig einen Liter pro Minute. Wie lange dauert es, bis das leere Zwölfliterbecken voll ist?","Ein Liter in jeder Minute",1],
    [16,"Eben waren es zwölf Minuten. Nun öffnen wir gleichzeitig zwei gleiche Hähne. Jeder liefert weiter einen Liter pro Minute.","2 · 1 l/min = 2 l/min",2],
    [28,"Nächster Versuch. Drei Hähne liefern zusammen drei Liter pro Minute. Nach vier Minuten ist das Becken voll.","12 l : (3 l/min) = 4 min",3],
    [38,"Und vier? In jeder Minute kommen vier Liter dazu. Drei solche Minuten reichen.","4 l/min · 3 min = 12 l",4]
  ]},
  {paint:grid,paper:"night",lines:[
    [49,"Wir geben der Zeit eine Form. Jedes Feld steht für einen Hahn, der eine Minute läuft. Hier entspricht das genau einem Liter.","Zwölf Felder für zwölf Liter",[12,12]],
    [61,"Die zweite Hälfte der Reihe bekommt einen eigenen Hahn. Zwei Reihen mit je sechs Minuten. Beide laufen gleichzeitig.","2 · 6 = 12",[12,6]],
    [72,"Drei Reihen mit je vier Feldern. Lies die Minuten oben ab. Die Zahl der Reihen sagt, wie viele Hähne offen sind.","3 · 4 = 12",[6,4]],
    [82,"Vier Reihen sind kürzer. Keine einzige Minute Arbeit eines einzelnen Hahns geht dabei verloren.","4 · 3 = 12",[4,3]],
    [91,"Sechs Hähne brauchen zwei Minuten. Das Rechteck wird höher und schmaler. Seine Fläche bleibt gleich.","6 · 2 = 12",[3,2]]
  ]},
  {paint:compare,paper:"linen",lines:[
    [102,"In jeder Spalte steht ein Versuch mit demselben Becken."],
    [109,"Die doppelte Zahl von Hähnen halbiert die Zeit."],
    [117,"Bei dreifacher Zahl bleibt ein Drittel der Zeit. Multipliziere in jeder Spalte die beiden Zahlen."],
    [125,"Gleiches Produkt bei positiven Werten heißt umgekehrte Proportionalität. Man sagt auch antiproportional.","Anzahl · Minuten = 12"],
    [134,"Ein fester Betrag weniger pro Hahn wäre ein anderer Zusammenhang. Die Zeit sinkt hier nacheinander um sechs, zwei und eine Minute."]
  ]},
  {paper:"dusk",paint:({ctx,p,m})=>proofLines(ctx,p,m,[
    [0,"n Hähne", "gleichzeitig offen"],[2,"n · 1 l/min","gemeinsame Rate"],
    [8,"12 l : (n · 1 l/min)","Volumen durch Rate"],
    [11,"(12 : n) min","benötigte Zeit"],[16,"5 Hähne → 2,4 min","2 min 24 s"]
  ]),lines:[
    [144,"Schreiben wir n für die Anzahl der Hähne. Die gemeinsame Rate wächst direkt proportional zu n."],
    [152,"Teile die feste Wassermenge durch diese Rate. Für n größer als null ergibt sich die Zeit."],
    [160,"Auch bei fünf Hähnen. Vier Zehntel einer Minute sind vier Zehntel von sechzig Sekunden, also vierundzwanzig Sekunden."]
  ]},
  {paint:limits,paper:"clay",lines:[
    [169,"Zwei gleiche Becken. Links arbeiten drei Hähne unabhängig. Rechts gibt die enge Leitung für alle drei zusammen nur zwei Liter je Minute her."],
    [178,"Schau auf die Wasserstände nach vier Minuten. Rechts fehlen noch vier Liter."],
    [185,"Mehr Hähne helfen nur, wenn der Zufluss mitwächst. Prüfe deshalb zuerst die Leitung."]
  ]}
],{cover:20});
