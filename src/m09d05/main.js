import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { asVertex } from "../../shared/math/tasks/vertex.js";
import { factored } from "../../shared/math/tasks/factors.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { crossedStrips } from "../../shared/math/scenes/completion.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";
import { label,line,box } from "../../shared/math/view/draw.js";

const f=quadratic(2,-8,6),[u,v]=f.intersections();
const cls="2x²-8x+6";
const g=plane([-1,5],[-3,7],[78,48,600,292]);
exercise({lead:"Unsere Funktion ist f(x) = 2x² − 8x + 6. Jede Schreibweise hebt eine andere Eigenschaft derselben Parabel hervor.",decoration:false,
 steps:[
 {tag:"Scheitel",title:"Erst die Zwei ausklammern",question:"Ergänze in der Klammer ein Quadrat und gleiche die Änderung wieder aus. Gib den vollständigen Term in der Form a(x − h)² + k ein. Du kannst ^2 für das Quadrat schreiben.",
  paper:"linen",alt:"Im Schnittbild zur Klammer x² − 4x + 3 sind die beiden Streifen jeweils zwei Einheiten breit. Die überlappende Ecke ist markiert.",
  paint({ctx,p,model}){
    crossedStrips(ctx,p,{side:7,cut:2,unit:38,corner:1,cornerText:model.done?"4":"?",result:model.done?"(x − 2)²":""});
    notation(ctx,p,[2,"·",parens(["x²","−","4x","+","3"])],560,103,{size:35,width:316});
    line(ctx,[[417,176],[710,176]],p.grid,2.5);
    notation(ctx,p,model.done?[2,pow(parens("x − 2"),2),"−",2]:[2,pow(parens("x − h"),2),"+","k"],560,247,{width:323,size:36});
  },
  fields:[number("add","Ergänzungszahl zu x² − 4x",4,{wrong:"Halbiere −4 und quadriere das Ergebnis. Wir rechnen innerhalb der Klammer."}),
    asVertex("vertex","Scheitelform von f",cls,{wrong:"Prüfe den konstanten Teil. Innerhalb der Klammer bleibt nach der Ergänzung 3 − 4. Die 2 vor der Klammer gilt auch dafür."})],
  hint:"x² − 4x + 4 ergibt (x − 2)². Die zusätzliche Vier muss innerhalb der Klammer wieder abgezogen werden.",
  solution:"2(x² − 4x + 4 − 4 + 3) = 2((x − 2)² − 1) = 2(x − 2)² − 2. Der tiefste Punkt ist S(2 | −2)."},
 {tag:"Produkt",title:"Wo verschwindet das Produkt?",question:"Setze 2(x − 2)² − 2 gleich null. Gib die beiden Stellen mit einem Semikolon dazwischen ein. Schreibe f als Produkt linearer Faktoren. Bestimme zur Probe f(0).",
  paper:"meadow",alt:"Die Gleichung (x − 2)² = 1 hat zwei mögliche Vorzeichen nach dem Wurzelziehen.",
  paint({ctx,p,model}){
    notation(ctx,p,[pow(parens("x − 2"),2),"=",1],380,74,{size:55});
    for(const [x,s] of [[201,"−1"],[559,"+1"]]){
      box(ctx,x-135,151,270,82,p.soft,12);
      label(ctx,"x − 2 = "+s,x,192,{size:34,color:p.ink,face:"Fraunces"});
    }
    notation(ctx,p,model.done?[2,parens("x − 1"),parens("x − 3")]:["a",parens("x − u"),parens("x − v")],380,316,{size:47,ink:p.mark});
  },
  fields:[solutionSet("roots","Nullstellen",[u,v],{domain:"R",wrong:"Die Zahlen mit Quadrat 1 sind 1 und −1. Addiere in beiden Fällen zwei."}),
    factored("fact","Produktform von f","x",cls,{wrong:"Zu einer Nullstelle u passt der Faktor (x − u). Prüfe außerdem, ob beim Ausmultiplizieren 2x² entsteht."}),
    number("axis","Wert f(0)",6,{wrong:"Setze in der Normalform x gleich null. Prüfe danach, ob dein Produkt denselben Wert liefert."})],
  hint:"Die Faktoren allein geben beim Ausmultiplizieren als höchsten Term x². Den Leitkoeffizienten 2 brauchst du weiterhin.",
  solution:"Aus x − 2 = ±1 folgen die Nullstellen 1 und 3. f(x) = 2(x − 1)(x − 3). Bei x = 0 erhalten wir 2 · (−1) · (−3) = 6."},
 {tag:"Punkte",title:"Lies jede Form dort, wo sie hilft",question:"Markiere den Scheitel S und die Schnittpunkte L und R mit der x-Achse, von links nach rechts. Tippe auf das Raster oder gib x | y ein.",
  widget:coordinates({grid:g,paper:"tide",targets:[{id:"s",name:"S",offset:[16,-16]},{id:"l",name:"L",offset:[-24,-13]},{id:"r",name:"R",offset:[24,-13]}],
    alt:"Koordinatensystem mit x von minus eins bis fünf und y von minus drei bis sieben. Ziel ist der Graph von 2x² − 8x + 6.",
    underlay({ctx,p,model}){
      if(model.done||model.assisted)parabola(ctx,p,g,f,{axis:true,ink:p.other});
    }}),
  fields:[point("s","Scheitel S",[f.h,f.k],{wrong:"Lies h und k aus 2(x − h)² + k ab. Achte auf das Vorzeichen von k."}),
    point("l","Linker Schnittpunkt L",[u,0],{wrong:"Die kleinere Nullstelle gehört zur x-Koordinate. Auf der x-Achse ist y gleich null."}),
    point("r","Rechter Schnittpunkt R",[v,0],{wrong:"Nimm die größere Nullstelle und als zweiten Wert null."})],
  hint:"S liegt auf der Achse genau zwischen den beiden Nullstellen. Der Graph wird zur Orientierung eingeblendet.",
  solution:"S(2 | −2), L(1 | 0), R(3 | 0). Ein Schritt links und rechts von der Symmetrieachse steigt der Graph jeweils um zwei."}],
 ending:"Die Normalform zeigt f(0), die Scheitelform den tiefsten Punkt und die Produktform die Nullstellen. In jeder Form bleibt der Leitkoeffizient 2."});
