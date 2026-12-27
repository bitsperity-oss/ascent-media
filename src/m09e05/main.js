import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { factored } from "../../shared/math/tasks/factors.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { discriminant } from "../../shared/math/models/discriminant.js";
import { productForm } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { notation,pow,parens,root,frac } from "../../shared/math/view/notation.js";
import { solutionFormula } from "../../shared/math/view/quadratic-formula.js";
import { label,dot,line } from "../../shared/math/view/draw.js";

const f=productForm(1,-3,2),g=plane([-5,4],[-14,6],[66,51,610,290]);
const eq=discriminant(f.a,f.b,f.c);
function curves(ctx,p,show,second=false){
  coordinateWindow(ctx,p,g,{dy:2});
  if(show)parabola(ctx,p,g,f,{zeros:true});
  if(second)parabola(ctx,p,g,productForm(2,-3,2),{ink:p.other,dash:[10,5]});
  for(const x of [-3,2])dot(ctx,...g.point(x,0),9,p.glow,p.ink,3);
}
exercise({decoration:false,lead:"Eine normierte quadratische Gleichung hat vor x² eine Eins. Ihre beiden Lösungen sollen −3 und 2 sein.",
 steps:[{tag:"Produkt",title:"Baue die Gleichung rückwärts",question:"Bilde aus jeder Lösung einen linearen Faktor. Gib links vom Gleichheitszeichen das ganze Produkt an. Multipliziere aus und gib p und q in x² + px + q = 0 an.",
  paper:"linen",alt:"Zwei Punkte bei (−3 | 0) und (2 | 0) im Koordinatensystem.",
  paint({ctx,p,model}){curves(ctx,p,model.done);},
  fields:[factored("form","Produkt vor dem Gleichheitszeichen","x","x²+x-6",{wrong:"Setze −3 und 2 nacheinander ein. Je ein Faktor muss verschwinden, der Leitkoeffizient bleibt 1."}),
    number("p","Koeffizient p",f.b,{wrong:"Die gemischten Produkte sind 3x und −2x. Welcher Koeffizient bleibt übrig?"}),
    number("q","Konstante q",f.c,{wrong:"Multipliziere die beiden konstanten Teile."})],
  hint:"x − (−3) verschwindet für x = −3. Vereinfache diese Klammer, bevor du ausmultiplizierst.",
  solution:"Die Nullstellen führen auf (x + 3)(x − 2) = 0. Ausmultipliziert entsteht x² + 3x − 2x − 6 = 0, also p = 1 und q = −6."},
 {tag:"Lösen",title:"Welcher Weg liefert welche Werte?",question:"Löse (x + 3)(x − 2) = 0 mit dem Nullprodukt. Trenne die Werte mit einem Semikolon. Rechne anschließend unabhängig davon mit der Formel für x² + x − 6 = 0.",
  paper:"meadow",alt:"Über der Lösungsformel steht das Produkt (x + 3)(x − 2) gleich null.",
  paint({ctx,p,model}){
    notation(ctx,p,[parens("x + 3"),parens("x − 2"),"=",0],380,55);
    line(ctx,[[93,115],[667,115]],p.grid,2);
    solutionFormula(ctx,p,380,195,{size:41,height:133});
    notation(ctx,p,["x","=",frac(["−1","±",root(model.done?25:"D")],2)],380,327,{size:41,height:106});
  },
  fields:[solutionSet("roots","Lösungen aus den Faktoren",[-3,2],{domain:"R",wrong:"Ein Produkt kann auch dann null sein, wenn nur einer der Faktoren null ist. Löse jede Klammer einzeln."}),
    number("D","Diskriminante",eq.D,{wrong:"Setze a = 1, b = 1 und c = −6 in b² − 4ac ein."}),
    number("minus","Lösung mit dem Minus vor der Wurzel",-3,{wrong:"Teile die ganze Differenz −1 − √25 durch zwei."}),
    number("plus","Lösung mit dem Plus vor der Wurzel",2,{wrong:"Teile die ganze Summe −1 + √25 durch zwei."})],
  hint:"Das Nullprodukt führt auf x + 3 = 0 oder x − 2 = 0. Für die Formel ergibt sich D = 1 − 4 · (−6).",
  solution:"Links verschwinden die Faktoren bei −3 und 2. Die Formel liefert mit D = 25 dieselben Zahlen, nämlich (−1 − 5)/2 = −3 und (−1 + 5)/2 = 2."},
 {tag:"Probe",title:"Zwei Parabeln, dieselben Nullstellen",question:"Prüfe Summe und Produkt der beiden Lösungen. Die gestrichelte Kurve gehört zu 2x² + 2x − 12. Jemand liest an ihr direkt −2 und −12 als Summe und Produkt ab. Was fehlt?",
  paper:"tide",alt:"Die Parabeln x² + x − 6 und 2x² + 2x − 12 treffen die Achse bei −3 und 2.",
  paint({ctx,p}){curves(ctx,p,true,true);label(ctx,"a = 2",g.x(-3.7),g.y(-11),{size:27,color:p.other});},
  fields:[number("sum","Summe",eq.sum,{wrong:"Addiere beide Lösungen mit ihren Vorzeichen."}),
    number("product","Produkt",eq.product,{wrong:"Multipliziere eine negative mit einer positiven Zahl."}),
    choice("normal","Was verlangt Vieta in der Form r + s = −p und rs = q?",{none:"Nur die rechte Seite muss null sein.",divide:"Zuerst die gesamte Gleichung durch den Leitkoeffizienten 2 teilen.",twice:"Auch die beiden Nullstellen müssen verdoppelt werden."},"divide",{wrong:"Wie bringst du vor x² eine Eins, ohne die Lösungsmenge zu ändern?"})],
  hint:"Bei ax² + bx + c = 0 sind die normierten Koeffizienten p = b/a und q = c/a.",
  solution:"Die Summe ist −3 + 2 = −1 und das Produkt −3 · 2 = −6. Die zweite Gleichung ergibt nach Division durch 2 ebenfalls x² + x − 6 = 0. Die Nullstellen bestimmen die normierte Gleichung eindeutig. Der Streckfaktor einer beliebigen Parabel bleibt frei."}]});
