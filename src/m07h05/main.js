import { sequence } from "../../shared/math/stage/sequence.js";
import { angleSum } from "../../shared/math/view/triangle-sum.js";
import { line,label } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";

const A=[156,322],B=[607,322],C=[340,62];
function build({ctx,p,m,index}){
  const rail=m.range(16,28);
  const x=m.range(36,43),y=m.range(52,59);
  angleSum(ctx,p,{A,B,C,rail,marks:[m.range(0,3),m.range(2,5),m.range(4,7)],
    transfer:[x,y],showSum:index>=7});
  for(const [i,t] of [m.range(32,38),m.range(47,54)].entries()){
    const color=i?p.other:p.mark,from=i?B:A;
    if(t>0&&t<1)line(ctx,[from,from.map((q,j)=>mix(q,C[j],t))],color,5);
  }
  if(index>=7)label(ctx,"α + γ + β = 180°",380,371,{size:35,color:p.ink,face:"Fraunces"});
}
const tip=track([0,C],[11,[390,194]],[25,[390,194]],[33,[506,154]],[43,[506,154]]);
function test({ctx,p,m,index}){
  const t=m.at(tip);
  const rail=m.range(13,20);
  angleSum(ctx,p,{A,B,C:t,rail,transfer:[m.range(20,23),m.range(22,25)],showSum:index>=3});
  if(rail===1)label(ctx,"α + γ + β = 180°",380,40,{size:30,color:p.mark});
}
function finish({ctx,p,m,index}){
  const at=m.at(track([0,[408,121]],[11,[245,79]],[23,[472,141]]));
  angleSum(ctx,p,{A,B,C:at,rail:1,transfer:[1,1],showSum:true});
  label(ctx,"α + β + γ = 180°",380,369,{size:34,color:p.ink,face:"Fraunces"});
}
sequence([
 {paint:build,paper:"linen",lines:[
  [0,"Drei verschiedene Winkel. Nenne sie Alpha bei A, Beta bei B und Gamma bei C. Die Anzahl der Bögen unterscheidet sie."],
  [9,"Wie könnten wir alle drei Winkel nebeneinanderlegen, ohne sie zu messen oder das Dreieck zu zerschneiden?"],
  [17,"Wir nehmen die Richtung von AB mit nach oben. Die durchsichtige Schiene verschiebt sich, ohne sich zu drehen."],
  [28,"Die Schiene geht nun durch C. Weil sie parallel zu AB ist, dürfen wir den Wechselwinkelsatz anwenden."],
  [36,"Die Seite AC schneidet beide Parallelen. Der Winkel links von der Spitze, unter der Schiene, ist ein Wechselwinkel zu Alpha.","Ein Bogen für α"],
  [46,"Betrachte nun die andere Seite BC. Auch sie schneidet beide Parallelen."],
  [54,"Neben der Spitze rechts entsteht der Wechselwinkel zu Beta. Die zwei Bögen erinnern an die Ecke B.","Zwei Bögen für β"],
  [64,"Gamma bleibt an seinem Ort. Die drei Winkel liegen an C ohne Lücke nebeneinander. Die äußeren Schenkel bilden eine Gerade."],
  [74,"Der gestreckte Winkel misst 180 Grad. Die Reihenfolge der Summanden ist egal.","α + β + γ = 180°"]
 ]},
 {paint:test,paper:"tide",lines:[
  [84,"Vielleicht brauchte der Beweis eine hohe Spitze? Wir drücken das Dreieck flacher, bis Gamma größer als ein rechter Winkel ist."],
  [95,"Jetzt ist das Dreieck stumpfwinklig. Wir behalten genau dieselbe Idee und schieben die Schiene erneut parallel nach oben."],
  [104,"Beide Wechselwinkel sind kleiner geworden. In die breitere Lücke dazwischen passt der größere Spitzenwinkel."],
  [113,"Verschiebe die Spitze auch seitlich. Die Größen ändern sich, die drei Winkel schließen weiterhin genau aneinander an."],
  [123,"Entscheidend ist die Parallele durch C. Nirgends im Beweis mussten zwei Seiten gleich lang oder alle Winkel spitz sein."]
 ]},
 {paint:finish,paper:"dusk",lines:[
  [132,"Wähle in einem beliebigen ebenen Dreieck eine Seite als Grundseite. Die Parallele durch die dritte Ecke liefert die beiden Wechselwinkel."],
  [142,"Mit dem dritten Innenwinkel bilden sie den gestreckten Winkel. So gilt die Summe für jedes Dreieck in der Ebene.","α + β + γ = 180°"]
 ]}
],{cover:69});
