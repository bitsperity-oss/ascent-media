import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { board } from "../../shared/math/tasks/board.js";
import { sketch } from "../../shared/math/models/sketch.js";
import { distance } from "../../shared/math/models/plane.js";
import { area } from "../../shared/math/view/construction.js";
import { label } from "../../shared/math/view/draw.js";
import { polynomial } from "../../shared/math/core/expression.js";

const unit=35;
const base=n=>({A:[380-n*unit/2,200],B:[380+n*unit/2,200]});
function vertex(n,steps){
  const {points,items}=sketch(base(n),steps,unit);
  const a=n===7?4:2;
  for(const [key,pt] of Object.entries(points)){
    const radii=[distance(pt,points.A),distance(pt,points.B)].sort((x,y)=>x-y);
    if(Math.abs(radii[0]-unit*a)>1e-6||Math.abs(radii[1]-unit*(a+1))>1e-6)continue;
    const complete=["A","B"].every(k=>items.some(({op,x,y})=>op==="segment"&&
      (x===k&&y===key||x===key&&y===k)));
    if(complete||n===5)return {pt,complete};
  }
}
const diagram=n=>board({base:base(n),unit,paper:n===7?"linen":"tide",
  alt:"Strecke AB mit Länge "+n+" cm. Wähle die beiden Radien am Zirkel und schneide die Kreislinien.",
  operations:["radius","cross","segment"],radii:[2,3,4,5],offsets:{A:[-21,23],B:[21,23]},
  overlay({ctx,p,data,record}){
    label(ctx,"AB = "+n+" cm",103,39,{size:27,color:p.ink});
    const result=vertex(n,record.values.steps);
    if(result?.complete)area(ctx,p,[data.points.A,data.points.B,result.pt],.22,p.other);
  }
});
function check(n){
  return ({steps=[]})=>{
    if(vertex(n,steps))return;
    if(new Set(steps.filter(([op])=>op==="radius").map(([,x])=>x)).size<2)
      return "Zeichne je einen Kreis um A und B. Die beiden übrigen Längen geben die Radien an.";
    const need=n===7?[4,5]:[2,3];
    if(!need.every(v=>steps.some(([op,x,y])=>op==="radius"&&Number(y)===v)))
      return "Prüfe deine Zirkelöffnung an beiden Enden. Welche zwei Seiten fehlen noch?";
    if(!steps.some(([op])=>op==="cross"))return "Wähle „Schneiden“ und die beiden Kreislinien. Das Brett benennt ihre gemeinsamen Punkte.";
    if(n===7)return "Verbinde einen passenden Schnittpunkt mit A und denselben mit B. Nutze dafür zweimal „Strecke“.";
    return "Schneide den Kreis mit 2 cm und den mit 3 cm. Ihre Mittelpunkte müssen A und B sein.";
  };
}
exercise({decoration:false,lead:"Wähle für jeden Schritt das Werkzeug. Du kannst die Punkte im Bild antippen oder im Menü wählen. Unter dem Brett steht dein Protokoll.",
 steps:[{tag:"4, 5, 7",title:"Zwei Wege zur dritten Ecke",widget:diagram(7),
  question:"AB ist 7 cm lang. Konstruiere mit den Radien 4 und 5 cm zwei Kreise. Schneide sie und verbinde einen Schnittpunkt durch Strecken mit A und B.",
  fields:[number("count","Wie viele Formen bleiben bis auf Kongruenz?",1,{wrong:"Kannst du die beiden Lagen durch Spiegeln an AB zur Deckung bringen?"})],
  validate:check(7),hint:"Stich in A ein und stelle den Zirkel auf 4 cm. Stich für den zweiten Kreis in B ein. Wähle danach „Schneiden“.",
  solution:"Die Kreise schneiden sich in zwei Punkten. Jeder liefert mit A und B ein echtes Dreieck, denn 4 + 5 > 7. Durch Spiegeln an AB passen beide Dreiecke aufeinander."},
 {tag:"2, 3, 5",title:"Gerade noch genug?",widget:diagram(5),
  question:"AB misst jetzt 5 cm. Zeichne zwei Kreise mit den Radien 2 und 3 cm und bestimme ihren Schnitt. Begründe, ob ein Dreieck entsteht.",
  fields:[number("sum","Summe der beiden Radien in cm",5,{placeholder:"Summe oder Gleichung",check:text=>{
    const sides=text.replace(/cm/gi,"").split("=");
    return sides.length<=2&&sides.every(t=>polynomial(t)[0].equals(polynomial("5")[0]))||"Addiere 2 cm und 3 cm.";
  }}),choice("reason","Was zeigt der Schnitt?",{
    one:"Ein Schnittpunkt reicht immer für ein Dreieck.",
    zero:"Alle drei Punkte liegen auf AB. Es gibt keine Höhe über der Grundseite.",
    gap:"Die Kreise lassen eine Lücke."},"zero",{wrong:"Prüfe, ob die dritte Ecke wirklich über oder unter AB liegt."})],
  validate:check(5),hint:"Die beiden Radien müssen sich zusammen mit der Grundseite vergleichen lassen. Betrachte den Abstand des Berührpunkts zur Geraden AB.",
  solution:"2 + 3 = 5. Der einzige gemeinsame Punkt liegt zwischen A und B auf der Strecke. Die Höhe und die Fläche sind null."}],
 ending:"Die strenge Ungleichung macht den Unterschied. Bei positiven Seiten muss die Summe der beiden kürzeren größer sein als die längste Seite."});
