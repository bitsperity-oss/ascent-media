import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { factored } from "../../shared/math/tasks/factors.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { divisionBoard } from "../../shared/math/view/division.js";
import { notation,parens } from "../../shared/math/view/notation.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve } from "../../shared/math/view/plot.js";
import { label,dot,line } from "../../shared/math/view/draw.js";

const source="x³-3x+2",f=schoolPolynomial(source),D=f.divide(1);
const [a,b]=D.steps;
exercise({decoration:false,lead:"Wir suchen die reellen Nullstellen von f(x) = x³ − 3x + 2. Neben den verschiedenen Stellen interessiert uns, wie oft jeder zugehörige Linearfaktor vorkommt.",
 steps:[
 {tag:"Division",title:"Überprüfe den Faktor x − 1",question:"Sage den Rest über f(1) voraus. Führe die Division durch x − 1 aus. Notiere nach jedem der ersten beiden Subtraktionsschritte den gesamten verbleibenden Term einschließlich der 2. Gib dann den Quotienten Q an. Du kannst ^ für Potenzen verwenden.",
  widget:reveal({paper:"linen",duration:9.4,alt:"Das Spaltenschema mit x³, 0x², −3x und 2. Der Teiler ist x − 1.",
   explain:"Von x³ − 3x + 2 bleibt nach dem ersten Schritt x² − 3x + 2, danach −2x + 2. Mit dem Beitrag −2 geht die Division auf.",
   paint({ctx,p,m,model}){
     const n=model.show?Math.min(9,Math.floor(m.t)+1):0;
     divisionBoard(ctx,p,D,{stage:n,progress:n===0?1:m.range(n-1,n-.26)});
   }}),
  fields:[number("rest","Rest",String(D.remainder),{wrong:"Setze x = 1 in f ein. Das liefert den Rest zur Teilung durch x − 1."}),
    term("one","Nach Schritt 1","x","x²-3x+2",{wrong:"Subtrahiere die ganze Klammer (x³ − x²). Die Spalte 0x² wird dadurch zu +x²."}),
    term("two","Nach Schritt 2","x","-2x+2",{wrong:"Subtrahiere x(x − 1). In der x-Spalte rechnest du −3x minus −x."}),
    term("q","Quotient Q(x)","x","x²+x-2",{wrong:"Welche drei Beiträge hast du jeweils mit x − 1 multipliziert? Addiere diese Terme."})],
  hint:"x³ geteilt durch x gibt x². Nach dem ersten Schritt führst du dieselbe Rechnung mit dem höchsten Term des Restes fort.",
  solution:"Der Rest ist f(1) = 1 − 3 + 2 = 0. Die ersten Beiträge "+a.coefficient+" · x² und "+b.coefficient+" · x lassen x² − 3x + 2 und dann −2x + 2 übrig. Der letzte Beitrag ist −2. Daher gilt f(x) = (x − 1)(x² + x − 2)."},
 {tag:"Produkt",title:"Was steckt noch in der Klammer?",question:"Zerlege Q(x) = x² + x − 2 in Linearfaktoren. Gib anschließend die vollständige Produktform von f und die Menge aller reellen Nullstellen an. Trenne Mengenwerte durch ein Semikolon.",
  paper:"meadow",alt:"Ein Faktor x − 1 steht fest. Für das Quadratpolynom sind zwei weitere Linearfaktoren gesucht.",
  paint({ctx,p,model}){
    notation(ctx,p,[parens("x − 1"),parens("x² + x − 2")],380,101,{size:46});
    line(ctx,[[67,189],[693,189]],p.grid,2);
    notation(ctx,p,[parens("x − 1"),parens(model.done?"x − 1":"?"),parens(model.done?"x + 2":"?")],380,286,{size:43,width:684,ink:p.other});
  },
  fields:[factored("short","Produktform von Q","x","x²+x-2",{wrong:"Die Zahlen in (x + u)(x + v) müssen das Produkt −2 und die Summe 1 haben."}),
   factored("long","Produktform von f","x",source,{wrong:"Multipliziere Q wieder mit dem ursprünglichen Teiler x − 1."}),
   solutionSet("roots","Lösungsmenge von f(x) = 0",[-2,1],{domain:"R",wrong:"Welche Werte machen einen der drei Faktoren null? Prüfe die Vorzeichen."})],
  hint:"2 + (−1) = 1 und 2 · (−1) = −2. Verwende diese beiden Zahlen für Q.",
  solution:"Q(x) = (x + 2)(x − 1). Deshalb ist f(x) = (x + 2)(x − 1)². Es gibt genau zwei verschiedene Nullstellen. Die Lösungsmenge ist {−2; 1}."},
 {tag:"Vielfachheit",title:"Zwei Stellen, drei Faktoren",question:"Wie oft kannst du den jeweiligen Linearfaktor nacheinander restlos abteilen? Welche Stelle ist eine Berührung? Erkläre den Unterschied zwischen Faktorenzahl und Anzahl der Elemente der Lösungsmenge.",
  paper:"tide",alt:"Graph eines kubischen Polynoms. Er kreuzt die Achse bei −2 und berührt sie bei 1.",
  paint({ctx,p,model}){
    const g=plane([-3,3],[-4,6],[67,54,625,254]);
    coordinateWindow(ctx,p,g,{dy:2,size:24});curve(ctx,g,f.value,p.mark,{width:5});
    for(const x of [-2,1]){
      dot(ctx,...g.point(x,0),7,p.glow,p.ink,2.4);
      if(model.done)label(ctx,f.multiplicity(x)+"-fach",g.x(x),368,{size:28,color:p.other});
    }
  },
  fields:[number("left","Vielfachheit bei −2",f.multiplicity(-2),{wrong:"Zähle, wie oft die Klammer x + 2 vorkommt."}),
    number("right","Vielfachheit bei 1",f.multiplicity(1),{wrong:"Prüfe, ob auch der Quotient noch bei 1 verschwindet."}),
    choice("why","Deutung",{three:"Die Zahl 1 steht zweimal in der Lösungsmenge. Es gibt drei verschiedene Nullstellen.",two:"x − 1 kommt zweimal vor. Sein Quadrat wechselt das Vorzeichen nicht. Bei 1 berührt die Kurve die Achse. In der Lösungsmenge steht die 1 nur einmal.",left:"Die Kurve berührt bei −2, weil dort ein negativer x-Wert steht."},"two",{wrong:"Ein Element einer Menge wird nur einmal gezählt. Das Vorzeichen von x spielt für die Vielfachheit keine Rolle."})],
  hint:"Setze in Q zuerst 1 ein. Was bleibt übrig, wenn du auch Q durch x − 1 teilst?",
  solution:"Die Nullstelle −2 ist einfach. Die Nullstelle 1 ist doppelt. Nach zweimaligem Teilen durch x − 1 bleibt x + 2, bei 1 also 3 und damit ungleich null. Drei Faktoren zählen hier mit Vielfachheit. Eine dritte verschiedene Lösung hat es nie gegeben."}
 ]});
