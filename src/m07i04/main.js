import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,label,polygon } from "../../shared/math/view/draw.js";
import { sweep,vertex,area,measure } from "../../shared/math/view/construction.js";
import { midline,normal } from "../../shared/math/view/loci.js";
import { wedge } from "../../shared/math/view/angles.js";
import { segmentMarks,arc } from "../../shared/math/view/geometry.js";
import { polar,rad,fold } from "../../shared/math/models/geometry.js";
import { circles } from "../../shared/math/models/loci.js";
import { track } from "../../shared/math/core/motion.js";
import { interpolate } from "../../shared/math/models/plane.js";

const A=[255,205],B=[505,205],M=[380,205];
function segment(ctx,p){
  line(ctx,[A,B],p.ink,3.8);
  vertex(ctx,p,A,"A",{offset:[-21,21]});
  vertex(ctx,p,B,"B",{offset:[21,21]});
}
function pair({ctx,p,m}){
  const r=m.at(track([0,179],[29,179],[36,136],[42,185]));
  const [U,V]=circles(A,r,B,r).points;
  const a=1-m.range(42,49)*.84;
  sweep(ctx,p,A,r,m.range(3,10),{opacity:a});
  sweep(ctx,p,B,r,m.range(11,18),{opacity:a,color:p.other,start:Math.PI});
  segment(ctx,p);
  for(const [i,Q] of [U,V].entries()){
    group(ctx,{opacity:m.stagger(i,1.3,18)},()=>{
      vertex(ctx,p,Q,i?"V":"U",{offset:[42,0]});
      measure(ctx,p,Q,A,"",{n:1,t:m.stagger(i,.6,20,3)});
      measure(ctx,p,Q,B,"",{n:1,t:m.stagger(i,.6,23,3),ink:p.other});
    });
  }
  midline(ctx,p,A,B,{t:m.range(42,50)});
  group(ctx,{opacity:m.range(48,52)},()=>{
    for(const q of [A,B])segmentMarks(ctx,q,M,p.ink,2,8);
    vertex(ctx,p,M,"M",{offset:[19,25]});
  });
}
function mirror({ctx,p,m}){
  const P=[M[0],m.at(track([0,302],[4,302],[7,M[1]],[9.5,M[1]],[14,57]))];
  segment(ctx,p);
  if(m.t<31||m.t>=53)midline(ctx,p,A,B);
  else line(ctx,[P,M],p.ink,3);
  // The coincidence is a separate case. There is no triangle to fold.
  const side=Math.sign(P[1]-M[1]);
  if(!side){
    segmentMarks(ctx,A,M,p.ink,2);segmentMarks(ctx,B,M,p.ink,2);
    vertex(ctx,p,M,"P = M",{offset:[54,-28]});
    return;
  }
  const a=m.range(20,29);
  const F=fold(M,[380,55],a*Math.PI)(A).slice(0,2);
  area(ctx,p,[M,B,P],.2,p.other);
  polygon(ctx,[F,M,P],p.mark+"33",p.mark,3);
  measure(ctx,p,B,P,"",{ink:p.other,n:1});
  if(m.t<20||m.t>29)measure(ctx,p,A,P,"",{n:1});
  segmentMarks(ctx,A,M,p.ink,2);segmentMarks(ctx,B,M,p.ink,2);
  vertex(ctx,p,P,"P",{offset:[25,25*side]});vertex(ctx,p,M,"M",{offset:[27,-26*side]});
  if(m.t>=31){
    group(ctx,{opacity:m.range(31,35)},()=>{
      label(ctx,"PA = PB",615,95,{color:p.ink,size:32});
      label(ctx,"MA = MB",615,144,{color:p.ink,size:30});
      label(ctx,"PM gemeinsam",615,265,{color:p.ink,size:25});
      label(ctx,"SSS",615,322,{color:p.mark,size:35,face:"Fraunces"});
    });
  }
}
function path({ctx,p,m}){
  const S=[92,204],U=polar(S,540,-rad(19)),V=polar(S,540,rad(19));
  const q=m.at(track([0,[366,262]],[15,[366,262]],[23,[465,204]],[46,[465,204]],[53,[280,204]],[61,[525,204]]));
  for(const v of [U,V]){
    line(ctx,[S,v],p.other+"3a",24);
    line(ctx,[S,v],p.ink,3.4);
  }
  group(ctx,{opacity:1-m.range(7,14)},()=>line(ctx,[q,U],p.ink,2,[7,6]));
  const a=m.range(22,27);
  line(ctx,[S,interpolate(S,[710,204],a)],p.other,3,[9,5]);
  const feet=[U,V].map((v,i)=>normal(ctx,p,q,S,v,{ink:p.mark,t:m.stagger(i,2,6,5),n:m.t<23?0:1}));
  group(ctx,{opacity:a},()=>{
    wedge(ctx,p,U,S,q,{r:75,ink:p.other});
    wedge(ctx,p,q,S,V,{r:75,ink:p.mark});
    const F=fold(S,[710,204],m.range(32,40)*Math.PI)(feet[0]).slice(0,2);
    area(ctx,p,[S,q,feet[1]],.21,p.other);
    polygon(ctx,[S,q,F],p.mark+"2b",p.mark,2.1);
  });
  group(ctx,{opacity:m.range(26,30)},()=>{
    vertex(ctx,p,feet[0],"F",{offset:[-7,-28]});
    vertex(ctx,p,feet[1],"G",{offset:[-7,28]});
  });
  if(m.t>49){
    const r=Math.hypot(feet[0][0]-q[0],feet[0][1]-q[1]);
    arc(ctx,q,r,-1,Math.PI*2*m.range(49,56)-1,p.mark,2.3);
  }
  vertex(ctx,p,S,"S",{offset:[-24,0]});
  vertex(ctx,p,q,"P",{offset:[27,-15]});
}
sequence([
 {paper:"linen",paint:pair,lines:[
   [0,"Wo liegen alle Punkte, die von A und B gleich weit entfernt sind?"],
   [5,"Ein Kreis um A hält den Abstand zu A fest."],
   [11,"Der gleiche Radius um B hält den Abstand zu B fest. Wähle die Öffnung größer als die halbe Strecke."],
   [18,"An zwei Stellen erfüllen wir beide Bedingungen. Nennen wir sie U und V."],
   [23,"Jeder der vier Verbindungswege ist so lang wie der Zirkel offen ist.","UA = UB    und    VA = VB"],
   [30,"Verkleinere beide Radien gleichzeitig. Die Schnittpunkte wandern aufeinander zu."],
   [37,"Öffne den Zirkel. Die Punkte rücken auseinander. Auf welcher Linie bewegen sie sich?"],
   [43,"Verbinde U und V mit dem Lineal. Die Gerade trifft AB in der Mitte und steht senkrecht darauf."],
   [50,"Diese Gerade heißt Mittelsenkrechte. Prüfen wir, warum sie wirklich alle passenden Punkte enthält."]
 ]},
 {paper:"tide",paint:mirror,lines:[
   [57,"Nimm einen Punkt P auf der Mittelsenkrechten. M ist die Mitte von AB.","AM = MB"],
   [64,"Für P = M stimmt die Behauptung sofort. Andernfalls entstehen zwei rechtwinklige Dreiecke."],
   [73,"Sie teilen PM. Die halben Grundseiten sind gleich lang, die eingeschlossenen Winkel beide 90°.","SWS"],
   [81,"Beim Umklappen decken sich die Dreiecke. Also sind die beiden Wege zu A und B gleich lang.","PA = PB"],
   [89,"Jetzt rückwärts. Du weißt nur, dass P gleich weit von A und B entfernt ist. Verbinde P mit M."],
   [97,"Liegt P auf AB oder ihrer Verlängerung, passt nur M. Sonst stimmen in den beiden Dreiecken alle drei Seiten überein.","SSS"],
   [106,"Die Winkel bei M sind deshalb gleich. Sie ergänzen sich zu 180°, also misst jeder 90°. P muss auf der Mittelsenkrechten liegen."],
   [115,"Hin und zurück ergeben eine Ortslinie. Sie enthält genau die Punkte, die unsere Bedingung erfüllen."]
 ]},
 {paper:"dusk",paint:path,lines:[
   [122,"Was ändert sich, wenn P zwischen zwei geraden Wegen liegt? Hier messen wir zu den Geraden selbst."],
   [129,"Viele Strecken führen zur Geraden. Das Lot ist am kürzesten. Sein Fußpunkt trifft den Weg im rechten Winkel."],
   [137,"Verschiebe P, bis beide Lote gleich lang sind."],
   [145,"Die innere Winkelhalbierende teilt die Öffnung bei S in zwei gleiche Winkel."],
   [152,"Liegt P darauf, gehen die Geraden durch Spiegelung an SP ineinander über."],
   [159,"P bleibt fest. Das eine Lot fällt genau auf das andere. Ihre Längen stimmen überein.","PF = PG"],
   [165,"Auch rückwärts klappt es. Gleiche Lote, gemeinsame längste Seite SP und gegenüber der längsten Seite je ein rechter Winkel.","SsW"],
   [173,"Die Dreiecke sind kongruent. Also halbiert SP den Winkel. Das gilt hier im Innern des gezeigten spitzen Winkels."],
   [181,"Der Kreis um P mit dem Lot als Radius berührt beide Wege. Das brauchen wir gleich für einen Garten."],
   [189,"Frag zuerst, wozu du den Abstand misst. Zu zwei Punkten führt die Mittelsenkrechte, zu den beiden Geraden im Winkelinnern die Winkelhalbierende."]
 ]}
],{cover:44});
