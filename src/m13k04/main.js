import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { polynomialSketch } from "../../shared/math/tasks/polynomial-sketch.js";
import { chart } from "../../shared/math/view/chart.js";
import { dot,line,label } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve } from "../../shared/math/view/plot.js";
import { fieldBook } from "../../shared/math/material/field-book.js";
import { gaugeCrossing } from "../../shared/math/scenes/gauge-crossing.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { sealed } from "../../shared/math/tasks/sealed.js";

const book=fieldBook(),crossing=gaugeCrossing();
const paper=plane([0,2],[1,3.5],[215,94,418,205]);
const plot=plane([0,2],[1,3.5],[100,60,555,255]);
const settings={dx:.5,dy:.5,xTitle:"t in h",yTitle:"Höhe in m  ·  Ausschnitt"};
const f=schoolPolynomial("3-(x-1)^2");
function entries(ctx,p,g){
  for(const t of [0,2])dot(ctx,...g.point(t,2),8,p.ink,p.paper,2);
}
const sketch=polynomialSketch({grid:plot,drawAxes:chart,axes:settings,paper:"meadow",parts:4,
  nodes:[{key:"l",x:0,start:5,target:2,wrong:"Prüfe den ersten Messpunkt."},
    {key:"m",x:1,start:7,target:3,wrong:"Die Randwerte sind gleich hoch. Wo liegt dann die Symmetrieachse der Parabel?"},
    {key:"r",x:2,start:11,target:2,wrong:"Die zweite Messung muss auch auf deiner Kurve liegen."}],
  alt:"Drei gelbe Punkte lassen sich senkrecht in Schritten von einem Viertelmeter bewegen. Die Kurve geht genau durch die eingestellten Punkte.",
  background({ctx,p}){
    line(ctx,[plot.point(0,2),plot.point(2,2)],p.other,3,[9,8]);
    line(ctx,[plot.point(0,3),plot.point(2,3)],p.ink,2,[3,6]);
    for(const t of [0,2])dot(ctx,...plot.point(t,2),17,null,p.ink,2);
  }});
exercise({decoration:false,lead:"Im ersten Messbuch standen um 8 Uhr und um 10 Uhr jeweils genau 2 m. Mehr wissen wir nicht. t zählt die Stunden seit 8 Uhr, h die Höhe in Metern. Lege Papier und Stift bereit.",
  steps:[{tag:"Papier",title:"Ein erster Entwurf ohne Rechner",
    question:"Zeichne die Achsen von Hand, beschrifte sie und verbinde (0 | 2) und (2 | 2) mit einer geraden Strecke. Gib die Steigung und den Term g für 0 ≤ t ≤ 2 an. Vergleiche danach selbst deine Skizze.",
    alt:"Zwei Punkte gleicher Höhe im Messbuch mit Zeitachse von 0 bis 2 Stunden und Ausschnitt von 1 bis 3,5 Metern.",
    paint({ctx,p,model}){
      book(ctx);
      chart(ctx,p,paper,settings);
      if(model.done||model.assisted)curve(ctx,paper,()=>2,p.other,{width:5});
      entries(ctx,p,paper);
    },
    fields:[number("s","Steigung",0,{unit:"m/h",wrong:"Teile den Unterschied der Höhen durch den Abstand der Zeiten."}),
      term("g","g(t)","t","2",{wrong:"Eine waagerechte Strecke hat für jedes t dieselbe Höhe."})],
    manual:()=>true,
    hint:"Welche Höhe hat der Wasserstand auf deiner Verbindung bei t = 1?",
    solution:"Die Gerade hat die Steigung (2 − 2)/(2 − 0) = 0. Die Strecke verläuft für alle t von 0 bis 2 bei g(t) = 2.",
    criteria:["Ich habe die Achsen mit Größen und Einheiten sowie den Ausschnitt gekennzeichnet.","Meine waagerechte Strecke beginnt bei (0 | 2) und endet bei (2 | 2)."]},
  {tag:"Parabel",title:"Das Wasser soll das Holz gerade berühren",
    question:"Ziehe die drei Punkte oder nutze die Regler. Die Kurve muss durch beide Messpunkte gehen. Dazwischen soll ihr Maximum genau an der gepunkteten Brückenunterkante bei 3 m liegen. Gib die Zeit des Maximums und einen passenden quadratischen Term f an.",
    widget:sketch.widget,validate:sketch.validate,
    fields:[number("peak","Zeit t seit 8 Uhr",1,{unit:"h",wrong:"Zwei gleich hohe Punkte einer Parabel sind gleich weit von der Symmetrieachse entfernt."}),
      term("f","f(t)","t","3-(t-1)^2",{wrong:"Setze bei deinem Scheitel S(u | 3) an mit f(t) = a(t − u)² + 3. Welches a liefert f(0) = 2?"})],
    hint:"Die waagerechte Linie gehört zum ersten Modell. Halbiere den Zeitabstand für die Symmetrieachse des zweiten Modells. Vom Scheitel bis zu jedem Rand geht es einen Meter hinunter.",
    solution:"Die Symmetrieachse liegt bei t = 1. In f(t) = a(t − 1)² + 3 ergibt der Punkt (0 | 2) die Gleichung 2 = a + 3. Also f(t) = 3 − (t − 1)² = −t² + 2t + 2."},
  {tag:"Beleg",title:"Ohne Vertrauen auf Pixel",
    question:"Prüfe f(t) = 3 − (t − 1)² an den beiden Messzeiten. Begründe, warum dazwischen keine größere Höhe als 3 m versteckt sein kann.",
    paper:"clay",alt:"Horizontal gestrichelt die Gerade. Die Parabel steigt bis zur Mitte und fällt auf dieselbe Randhöhe zurück.",
    paint({ctx,p}){
      chart(ctx,p,plot,settings);
      curve(ctx,plot,()=>2,p.other,{width:3.5,dash:[8,7]});
      curve(ctx,plot,f.value,p.mark,{width:4.5});
      entries(ctx,p,plot);
    },
    fields:[number("left","f(0)",2,{unit:"m",wrong:"Das Quadrat von −1 ist positiv."}),
      number("right","f(2)",2,{unit:"m",wrong:"Ziehe 1 von 2 ab, bevor du quadrierst."}),
      choice("bound","Warum genau 3 m?",{seen:"Zwischen den Punkten sind auf dem Bild keine höheren Pixel zu sehen.",
        square:"Ein Quadrat ist nie negativ und bei t = 1 genau null. Dort erreicht f seine obere Schranke.",
        exact:"An den beiden Messpunkten ist f kleiner als 3. Damit folgt das Maximum."},"square",{wrong:"Eine obere Schranke allein beweist noch kein Maximum. Wo wird sie angenommen?"})],
    hint:"Suche den kleinsten möglichen Wert des Terms, der von 3 abgezogen wird.",
    solution:"f(0) = 3 − (−1)² = 2 und f(2) = 3 − 1² = 2. Stets ist f(t) ≤ 3. Genau bei t = 1 tritt Gleichheit ein. Die Gerade trifft beide Messpunkte ebenfalls, hat aber als Maximum nur 2."},
  {tag:"Messplan",title:"Nur eine zusätzliche Ablesung",
    question:"Wann unterscheiden sich die Vorhersagen dieser beiden Modelle am stärksten? Gib die Uhrzeit als volle Stunde und den Abstand an. Was wäre bei einer exakten Ablesung von 2,6 m zu dieser Zeit entschieden?",
    ...sealed({alt:"Für die zusätzliche Ablesung von 2,6 m fehlt im Messbuch die Uhrzeit.",explain:"Im Gedankenversuch steht das Wasser um neun Uhr 40 cm unter der Brücke.",
      paint({ctx,p,model}){
        if(model.open)crossing.draw(ctx,2.6,{badge:"9 Uhr   ·   2,6 m"});
        else{
          book(ctx);label(ctx,"Die dritte Ablesung",404,132,{size:35,face:"Fraunces",color:p.ink});
          label(ctx,"? Uhr    ·    2,6 m",404,226,{size:44,color:p.mark});
        }
      }}),
    fields:[number("hour","Uhrzeit",9,{unit:"Uhr",wrong:"Seit der ersten Ablesung ist eine Stunde bis zum Scheitel vergangen."}),
      number("gap","Größter Unterschied",1,{unit:"m",wrong:"Ziehe die konstante Höhe vom Maximum der Parabel ab."}),
      choice("reject","Bei 2,6 m …",{close:"gilt das Modell mit dem näheren Wert exakt.",none:"scheiden beide als exakte Beschreibungen aus.",yes:"bleiben beide exakt möglich, weil die ersten Messungen stimmen."},"none",{wrong:"Vergleiche die dritte Messung mit jeder der beiden Vorhersagen einzeln."})],
    hint:"Auf [0, 2] liegt die Parabel über oder auf der Geraden. Wo ist f(t) − 2 am größten?",
    solution:"Um 9 Uhr wären 3 m und 2 m einen Meter auseinander. 2,6 m widerlegt beide exakten Verläufe. Ein anderes Modell wie 2 + 0,6t(2 − t) trifft alle drei Punkte. Auch das ist noch kein Beweis für seinen Verlauf in den Lücken."}]
});
