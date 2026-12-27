import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { board } from "../../shared/math/tasks/board.js";
import { inspect } from "../../shared/math/models/inspect.js";
import { diameter } from "../../shared/math/models/thales.js";
import { frond } from "../../shared/math/material/botany.js";
import { bloom } from "../../shared/math/material/flower.js";
import { layer } from "../../shared/math/view/surface.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { label,line } from "../../shared/math/view/draw.js";
import { segmentMarks } from "../../shared/math/view/geometry.js";
const base={A:[233,200],B:[527,200]},{A,B}=base;
const circle=diameter(A,B),sites=[90,270].map(x=>circle.at(x).C);
const bank=layer(760,400,ctx=>{
  for(const [x,y,a,l] of [[-16,95,.95,202],[26,-4,.56,201],[711,417,-2.14,197],[767,389,-1.85,240]]){
    frond(ctx,x,y,l,a,l);
  }
  for(const [x,y,r] of [[63,92,32],[85,157,21],[701,300,32],[654,336,21]])bloom(ctx,x,y,r,{n:8});
},1.6);
function validate({steps=[]}){
  const g=inspect(base,steps);
  if(!g.normal(A,circle.O))return "Welche ganze Gerade enthält alle Punkte mit gleichen Abständen zu A und B?";
  if(!g.circle(circle.O,circle.r))return "Für den Blickwinkel brauchst du eine zweite Ortslinie. AB soll ihr Durchmesser sein. Zum Schneiden musst du die Gerade AB selbst zeichnen.";
  if(!sites.every(q=>g.point(q)))return "Die Ortslinien sind da. Setze mit „Schneiden“ auch alle gemeinsamen Punkte von Kreis und Gerade.";
}
const drawing=board({base,operations:["line","mid","circle","cross","segment"],paper:"tide",
  alt:"Zwei Punkte A und B liegen waagerecht sechs Meter auseinander. Oberhalb und unterhalb ist der Platz frei.",
  offsets:{A:[-27,-22],B:[27,-22],C:[-18,24],D:[26,0],E:[26,0]},
  underlay({ctx,p,data}){
    ctx.drawImage(bank,0,0,760,400);
    if(!data.items.length)label(ctx,"6 m",380,236,{size:31,color:p.ink});
  },
  overlay({ctx,p,record}){
    if(!record.done)return;
    for(const q of sites){
      line(ctx,[A,q,B],p.ink,3.8);
      rightMark(ctx,p,A,q,B);
      for(const pt of [A,B])segmentMarks(ctx,pt,q,p.mark,1,9);
    }
  }});
exercise({decoration:false,lead:"Zwei Laternen stehen 6 m auseinander. Von deinem Platz aus sollen beide gleich weit weg sein und unter 90° erscheinen.",
  steps:[{title:"Finde alle Plätze",widget:drawing,question:"Konstruiere die beiden Ortslinien und markiere ihre Schnittpunkte. Die gegebene Strecke ist noch keine Gerade im Werkzeug „Schneiden“.",
    fields:[number("places","Anzahl der Plätze",2,{wrong:"Sieh auch auf die andere Seite von AB."}),
      number("gap","Abstand der Plätze voneinander",6,{unit:"m",wrong:"Welche Strecke auf dem Kreis verbindet die beiden Plätze? Sie geht durch die Mitte."}),
      choice("why","Warum sind es alle?",{
       all:"Beide Bedingungen sind genau auf den jeweiligen Ortslinien erfüllt. Gemeinsam haben sie nur die beiden Schnittpunkte.",
       radius:"Jeder Punkt im Abstand 3 m von der Mitte ist gleich weit von A und B entfernt.",
       one:"Der Winkel ist nur oberhalb von AB recht."},"all",{wrong:"Prüfe für jede Bedingung, ob sie auch an allen anderen Punkten des Kreises gilt."})],
    validate,
    hint:"Zeichne Gerade AB und Mittelsenkrechte. Schneide beide. Stich dort ein, ziehe einen Kreis durch A und schneide ihn mit der Mittelsenkrechten.",
    solution:"Auf der Mittelsenkrechten sind die Entfernungen gleich. Nach Thales und seiner Umkehrung liefert genau der Kreis über AB ohne A und B den rechten Winkel. Die beiden Schnittpunkte bilden einen weiteren Durchmesser von 6 m."}],
  ending:"Die Blickrichtungen können sich ändern. Beide Plätze bilden mit den Lichtern je ein gleichschenkliges rechtwinkliges Dreieck."});
