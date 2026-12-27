import { sequence } from "../../shared/math/stage/sequence.js";
import { dial } from "../../shared/math/view/dial.js";
import { beaker } from "../../shared/math/view/amount.js";
import { tap } from "../../shared/math/view/tap.js";
import { supply } from "../../shared/math/models/flow.js";
import { decimal,axes } from "../../shared/math/view/plot.js";
import { plane } from "../../shared/math/models/plane.js";
import { table } from "../../shared/math/view/table.js";
import { dot,line,label,box,group,brace } from "../../shared/math/view/draw.js";
import { linear } from "../../shared/math/core/motion.js";
import { derivation } from "../../shared/math/view/reason.js";

function filling({ctx,p,m,index}){
  const d=3*m.range(3,24,linear),v=supply(1,2,6).volume(d);
  const surface=beaker(ctx,p,{x:238,w:191,y:352,unit:36,capacity:6.5,parts:1,markers:[0,2,4,6],volume:v});
  tap(ctx,238,93,{level:surface(v),scale:1.15,t:m.reduced?0:m.t,rate:d>0&&d<3?2:0});
  dial(ctx,p,550,155,102,d);
  label(ctx,Math.round(d*60)+" s",550,301,{size:41,color:p.ink});
  label(ctx,decimal(v,1)+" l",238,381,{size:27,color:p.ink});
  group(ctx,{opacity:m.range(23,26)},()=>{
    label(ctx,"3 min",550,354,{size:34,color:p.mark});
    for(let i=1;i<3;i++)line(ctx,[[144,surface(2*i)],[332,surface(2*i)]],p.ink,3,[4,6]);
  });
}
function portions({ctx,p,m,index}){
  for(const i of [0,1,2]){
    const x=172+i*208;
    const k=m.stagger(i,.6,1,2),z=(1-k)*22;
    group(ctx,{x,y:z,opacity:k*(i===0?1:1-.73*m.range(9,13))},()=>{
      dial(ctx,p,0,66,45,1);
      label(ctx,"1 min",0,147,{size:32,color:p.ink});
      beaker(ctx,p,{x:0,y:317,w:130,unit:58,capacity:2.2,volume:2,parts:1,markers:[]});
      label(ctx,"2 l",0,354,{size:36,color:p.ink});
    });
  }
  group(ctx,{opacity:m.range(10,13)},()=>{
    box(ctx,70,7,203,382,null,31,p.mark);
  });
}
function units({ctx,p,m}){
  derivation(ctx,p,m,[
    [0,[["v","6 l","other"],["per"," : "],["t","3 min","mark"]],"Wasser durch Zeit"],
    [10,[["q","(6 : 3)"],["op","·"],["v","1 l","other"],["per",":"],["t","1 min","mark"]],"Zahl und Einheit zusammen lesen"],
    [19,[["q","2"],["v","l","other"],["per","/"],["t","min","mark"]],"Zwei Liter je Minute"],
    [28,[["t","3 min","mark"],["per",":"],["v","6 l","other"],["e","= 0,5 min/l"]],"Für einen Liter braucht es 30 Sekunden"]
  ],{gap:9});
}
function records({ctx,p,m,index}){
  const second=index>=2;
  const values=second?[3,1,5]:[3,1,null];
  table(ctx,p,[["Zeit in min",...values],["Menge in l",6,2,index>2?10:null]],{
    y:88,h:93,key:204,active:index===0?0:second?2:1,show:(i,j)=>i===0?1:
      i===1?m.stagger(j,.8,4,1.3):m.range(15,17),
    rule:{from:second?1:0,to:second?2:1,labels:second?["· 5","· 5"]:[": 3",": 3"],
      opacity:second?m.range(18,20):m.range(2,4)}
  });
  const a=["3 min ↔ 6 l","1 min ↔ 2 l","5 min ↔ ?","5 min ↔ 10 l","10 l : 5 min = 2 l/min"][index];
  label(ctx,a,380,359,{size:36,color:p.other,face:"Fraunces"});
}
function graph({ctx,p,m,index}){
  const g=plane([0,5.4],[0,13],[74,55,404,279]);
  axes(ctx,g,p,{dy:2,xTitle:"min",yTitle:"Liter",size:23});
  const t=5*m.range(3,14,linear);
  line(ctx,[g.point(0,0),g.point(t,2*t)],p.other,5);
  for(let i=0;i<=t;i++)dot(ctx,...g.point(i,2*i),6,p.other);
  const offset=index>2?1:0;
  if(offset) {
    const n=5*m.range(26,30);
    line(ctx,[g.point(0,1),g.point(n,1+2*n)],p.mark,4,[9,7]);
    dot(ctx,...g.point(0,1),7,p.mark);
  }
  const time=index>2?5:index===2?2.5:t;
  const liters=2*time+offset;
  beaker(ctx,p,{x:626,y:334,unit:21,capacity:13,w:128,parts:1,markers:[],volume:liters});
  label(ctx,decimal(liters,1)+" l",626,366,{size:32,color:p.ink});
  const u=g.x(time),v=g.y(liters);
  line(ctx,[[u,g.y(0)],[u,v],[g.x(0),v]],p.ink,2,[5,6]);
  dot(ctx,u,v,10,p.glow,p.ink);
  label(ctx,offset?"Rest + Zulauf":"Zulauf",615,29,{color:offset?p.mark:p.other,size:26});
}
function compare({ctx,p,m,index}){
  table(ctx,p,[["Zeit in min",0,1,2,3],["gleichmäßig in l",0,2,4,6],["Schübe in l",0,0,1,6]],
    {y:67,h:78,key:214,active:[0,3],show:(i,j)=>j<2||i===0||i===3?1:m.stagger(i,.5,4,1)});
  label(ctx,index===0?"6 l in 3 min":"Ø  2 l/min",380,351,{size:38,color:p.mark});
}
sequence([
  {paint:filling,paper:"tide",lines:[
    [0,"Ein leeres Gefäß. Wir öffnen den Hahn. Eine Runde auf der Uhr steht für eine Minute."],
    [10,"Nach einer Minute sind es zwei Liter. In unserem Modell fließt der Hahn die ganze Zeit gleich stark."],
    [17,"Zwei Minuten, vier Liter. Achte auf den Zuwachs in der letzten Runde."],
    [24,"Sechs Liter in drei Minuten. Wie viel Wasser kommt auf eine einzige Minute?","6 l in 3 min"]
  ]},
  {paint:portions,paper:"linen",lines:[
    [34,"Wir teilen die drei Minuten in drei gleich lange Abschnitte. Weil der Strom gleichmäßig ist, zerfällt auch die Menge in gleiche Teile."],
    [43,"Eine Minute ist ein Drittel der Zeit. Zu ihr gehört ein Drittel der sechs Liter.","3 min : 3 = 1 min     ·     6 l : 3 = 2 l"]
  ]},
  {paint:units,paper:"night",lines:[
    [53,"„Pro Minute“ fragt nach der Menge für eine Zeiteinheit. Dafür teilen wir die Menge durch die Zeit."],
    [63,"Auch die Einheiten werden geteilt. Oben im Bruch stehen Liter, unten Minuten."],
    [72,"Der Schrägstrich wird hier als „pro“ gesprochen. Eine solche Größe heißt Rate.","2 l/min"],
    [81,"Vertauschen wir die Reihenfolge, fragen wir etwas anderes. Wie lange dauert es, bis ein Liter da ist?","0,5 min/l"]
  ]},
  {paint:records,paper:"meadow",lines:[
    [92,"Zurück zum Hahn. In der Tabelle gehört jede Zeit zum Wert direkt darunter."],
    [99,"Zuerst teilen wir beide Werte durch drei. So bewahren wir die Rate."],
    [107,"Wie viel fließt in fünf Minuten zu? Von einer Minute auf fünf kommen wir mit dem Faktor fünf."],
    [115,"Auch die Menge verfünffacht sich. Gegebenes Paar, eine Einheit, gesuchtes Paar. Das ist der Dreisatz.","2 l/min · 5 min = 10 l"],
    [125,"Probe durch Teilen. Für jede positive Dauer ergibt sich derselbe Quotient. Man sagt, die Größen sind direkt proportional."]
  ]},
  {paint:graph,paper:"tide",lines:[
    [136,"Nach rechts wächst die Zeit, nach oben die Menge. Beim Start sind beide null. Durch null teilen müssen wir dafür nie."],
    [145,"Die Punkte liegen auf einer Geraden durch den Ursprung. Bei konstantem Zufluss gilt der Zusammenhang auch zwischen den Messzeiten."],
    [153,"Zweieinhalb Minuten? Zweimal zwei Liter und noch ein halber Zweiliterabschnitt ergeben fünf Liter.","2,5 min · 2 l/min = 5 l"],
    [162,"Angenommen, ein Liter war schon im Gefäß. Nach fünf Minuten sind elf Liter darin. Die gestrichelte Gerade startet weiter oben."],
    [171,"Der Zulauf bleibt proportional zur Zeit. Beim gesamten Inhalt stört der Startliter. Doppelte Zeit ergibt dort weniger als den doppelten Inhalt."]
  ]},
  {paint:compare,paper:"clay",lines:[
    [182,"Noch ein Versuch. Beide Hähne beginnen bei null und liefern in drei Minuten sechs Liter. Schau auf die Minuten dazwischen."],
    [192,"Der zweite liefert erst nichts, dann einen, dann fünf Liter. Zwei Liter pro Minute sind hier nur der Durchschnitt."],
    [201,"Bevor du hochrechnest, frag dich, was für einen gleichmäßigen Strom spricht. Zwei Messpunkte allein versprechen ihn dir nicht."]
  ]}
],{cover:16});
