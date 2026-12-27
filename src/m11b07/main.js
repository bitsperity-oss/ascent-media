import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { notation,frac,pow } from "../../shared/math/view/notation.js";
import { plane } from "../../shared/math/models/plane.js";
import { seam } from "../../shared/math/models/seam.js";
import { seamGraph } from "../../shared/math/view/seam.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { label } from "../../shared/math/view/draw.js";

function sketch(other){
  const x=other?-2:1,rule=other?t=>2-t:t=>t+1;
  return {paper:other?"tide":"linen",alt:other?"Für x ungleich −2 ist g(x) gleich (4 − x²) durch (x + 2). Der Wert bei −2 ist −4.":"f(x) = (x² − 1) durch (x − 1) für x ungleich 1.",
    paint({ctx,p,model}){
      if(!model.done){
        notation(ctx,p,other?["g(x) =",frac(["4 −",pow("x",2)],"x + 2")]:
          ["f(x) =",frac([pow("x",2),"− 1"],"x − 1")],380,142,{size:56});
        notation(ctx,p,other?["x ≠ −2",",","g(−2) = −4"]:["x ≠ 1"],380,290,{size:40,ink:p.other});return;
      }
      const g=plane(other?[-4,2]:[-2,4],other?[-1,6]:[-2,5],[74,42,610,257]);
      coordinateWindow(ctx,p,g);
      seamGraph(ctx,p,g,seam(x,{left:rule,right:rule,at:rule(x)}));
      label(ctx,"Stetig ergänzt bei ("+x+" | "+rule(x)+")",380,365,{size:28,color:p.ink});
    }};
}
shortTest({decoration:false,
  lead:"Prüfe, was die Nachbarwerte festlegen und was der ursprüngliche Term an der Stelle selbst leistet.",
  steps:[{title:"Welche Höhe fehlt?",question:"f(x) = (x² − 1)/(x − 1). Vereinfache für x ≠ 1. Bestimme den Grenzwert bei 1 und entscheide, ob die ursprüngliche Regel bereits einen Wert an dieser Stelle liefert.",
    ...sketch(false),
    fields:[term("term","Vereinfacht für x ≠ 1","x","x+1",{wrong:"Zerlege die Differenz der Quadrate in zwei Faktoren und kürze nur den gemeinsamen."}),
      number("limit","Grenzwert für x → 1",2,{wrong:"Lass x im vereinfachten Term gegen 1 streben."}),
      choice("at","An der Stelle 1",{already:"Der Bruch hat dort von Anfang an den Wert 2.",fill:"Der Bruch ist dort undefiniert. Erst die Ergänzung f(1) = 2 macht die Funktion dort stetig.",zero:"Zähler und Nenner sind null. Deshalb ist f(1) = 0."},"fill",
        {wrong:"Durch welchen Faktor hast du geteilt? Prüfe, ob er am fraglichen Punkt null wird."})],
    hint:"Vergleiche das Verhalten in der Nähe mit dem Wert am Punkt. x² − 1 = (x − 1)(x + 1).",
    solution:"Für alle x ≠ 1 vereinfacht sich der Term zu x + 1. Damit stimmen beide Grenzwerte bei 1 überein und sind 2. Der ursprüngliche Bruch bleibt bei 1 undefiniert. Nur f(1) = 2 schließt die Lücke stetig."}]},
  {title:"Eine bereits eingesetzte Höhe",question:"Für x ≠ −2 sei g(x) = (4 − x²)/(x + 2). Zusätzlich wurde g(−2) = −4 festgelegt. Vereinfache die Regel für die Umgebung und prüfe die Festlegung.",
    ...sketch(true),
    fields:[term("rule","Vereinfacht für x ≠ −2","x","2-x",{wrong:"Achte auf die Reihenfolge der Differenz. Der erste Faktor lautet 2 − x."}),
      number("value","Gemeinsamer Grenzwert bei −2",4,{wrong:"Setze −2 im vereinfachten Term mit Klammern ein. Das ist zunächst nur der Grenzwert."}),
      choice("change","Welche Änderung ist nötig?",{none:"Keine. Die Stelle ist bereits besetzt.",four:"Ersetze −4 durch 4. Beide Seiten streben gegen 4.",jump:"Keine Änderung kann helfen, weil bereits ein Wert festgelegt ist."},"four",
        {wrong:"Die einzelne Festlegung beeinflusst die Grenzwerte in der Umgebung nicht."})],
    hint:"Zerlege 4 − x² und vergleiche den Wert der stetigen linearen Fortsetzung mit dem vorgegebenen Wert.",
    solution:"4 − x² = (2 − x)(2 + x). Außerhalb von −2 bleibt 2 − x. Die Grenzhöhe ist daher 2 − (−2) = 4. Der Wert −4 macht die Funktion dort unstetig. Die Ersetzung g(−2) = 4 behebt das."});
