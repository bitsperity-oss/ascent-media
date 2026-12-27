import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { gardenPlan } from "../../shared/math/scenes/garden-plan.js";
import { dryWall } from "../../shared/math/material/dry-wall.js";
import { arch } from "../../shared/math/models/arch.js";
import { plane } from "../../shared/math/models/plane.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { chart,crosshair } from "../../shared/math/view/chart.js";
import { label } from "../../shared/math/view/draw.js";

const plan=gardenPlan(24,612,dryWall),opt=plan.design.best;
const portal=arch(0,8,4),grid=plane([0,8],[0,6],[98,49,561,295],true);
exercise({decoration:false,lead:"Zwei Entwürfe mit unterschiedlichen Einheiten. Alle Längen stehen in Metern und alle Flächen in Quadratmetern.",
  steps:[{tag:"Garten",title:"Drei Seiten aus 24 Metern Zaun",
    question:"An der langen Mauer entfällt die vierte Seite. x ist die Tiefe, b die Breite entlang der Mauer. Gib den Flächenterm in x, die beiden optimalen Maße und das Maximum an.",
    alt:"Rechteck an einer Waldmauer. Die Zaunseiten tragen die Bezeichnungen x, b und x.",paper:"meadow",
    paint({ctx,model}){plan.draw(ctx,model.done?opt.depth:4,{symbolic:!model.done});},
    fields:[term("area","A(x)","x","x(24-2x)",{wrong:"Die ganze Länge 24 verteilt sich auf zwei Tiefen und eine Breite. Multipliziere die verbleibende Breite mit x."}),
      number("depth","Beste Tiefe x",opt.depth,{unit:"m",wrong:"Löse 24 − 4x = 0. Die Tiefe kommt zweimal vor."}),
      number("width","Zugehörige Breite b",opt.width,{unit:"m",wrong:"Prüfe 2x + b = 24 mit deiner Tiefe."}),
      number("max","Größte Fläche",opt.area,{unit:"m²",wrong:"Multipliziere beide Seiten des einzelnen Gartens."})],
    hint:"Die Grenzen der Tiefe sind 0 und 12. Vergleiche die Fläche dort mit dem Wert an der Stelle mit Ableitung null.",
    solution:"b = 24 − 2x und A(x) = 24x − 2x². Aus A′(x) = 24 − 4x = 0 folgt x = 6. Dann ist b = 12 und A = 72. Beide Randflächen sind null. Auch A(x) = 72 − 2(x − 6)² beweist das Maximum."},
  {tag:"Bogen",title:"Acht Meter zwischen den Füßen",
    question:"Der Torbogen hat die Höhe H(x) = x(8 − x)/4 für 0 ≤ x ≤ 8. Tippe den Scheitel S ins Bild oder trage ihn ein. Gib H′(x) an und begründe, warum S der höchste Punkt ist.",
    widget:coordinates({grid,paper:"linen",targets:[{name:"S",id:"s"}],axes:{size:22},
      alt:"Die Kurve verläuft von (0 | 0) nach (8 | 0). Setze den Scheitel in das Koordinatensystem.",
      underlay({ctx,p}){
        parabola(ctx,p,grid,portal.f,{fill:p.glow+"5a"});
      }}),
    fields:[point("s","Scheitel S",[portal.middle,portal.height],{wrong:(_,i)=>i?"Setze die Mitte zwischen 0 und 8 in H ein. Auch das Produkt wird durch 4 geteilt.":"Die beiden Nullstellen liegen gleich weit von der Symmetrieachse entfernt."}),
      term("rate","H′(x)","x","2-x/2",{wrong:"Verteile die 4 im Nenner auf beide Terme. Leite 2x und −x²/4 getrennt ab."}),
      choice("test","Begründung",{only:"Die Ableitung ist im Scheitel null. Das genügt immer.",whole:"Die Ableitung ist links vom Scheitel positiv und rechts negativ. Beide Randhöhen sind null.",same:"Die beiden Randwerte sind gleich. Das allein erzwingt ein inneres Maximum."},"whole",
        {wrong:"Überlege, welche dieser Begründungen auch bei einem Tiefpunkt zutreffen könnte."})],
    hint:"Die Nullstellen sind 0 und 8. Halbiere ihren Abstand. Prüfe die Höhe dort und betrachte die Vorzeichen der Steigung.",
    solution:"H′(x) = 2 − x/2 wechselt bei x = 4 von positiv zu negativ. H(4) = 4 übertrifft beide Randhöhen. Der Scheitel ist S (4 | 4). Hier messen wir die Höhe der Öffnung, beim Garten eine Fläche."},
  {tag:"Gleiches Muster",title:"Welche Kurve gehört wohin?",
    question:"t gibt die Position als Anteil des ganzen Bereichs an. Setze x = 12t im Garten und x = 8t am Tor. Teile danach jeweils durch den größten Wert. Gib die beiden vereinfachten Terme in t und bei t = ¼ den gemeinsamen Anteil an.",
    paper:"tide",alt:"Achsensystem für die Anteile t und den Anteil des jeweiligen Maximums. Beide reichen von null bis eins.",
    paint({ctx,p,model}){
      const g=plane([0,1],[0,1],[107,62,534,251]);
      chart(ctx,p,g,{dx:.25,dy:.25,yTitle:"Anteil am Maximum",xTitle:"t"});
      if(model.done){
        parabola(ctx,p,g,vertexForm(-4,.5,1),{ink:p.other,width:9});
        parabola(ctx,p,g,vertexForm(-4,.5,1),{dash:[10,8],width:4});
        crosshair(ctx,p,g,.25,.75);
      }else label(ctx,"A(12t) / 72       H(8t) / 4",374,181,{color:p.mark,size:31});
    },
    fields:[term("a","A(12t) / 72","t","4t(1-t)",{wrong:"A(12t) = 12t · (24 − 24t). Teile den gesamten Term durch 72."}),
      term("h","H(8t) / 4","t","4t(1-t)",{wrong:"Die Bogenformel enthält bereits eine Division durch vier. Für den Anteil teilst du nochmals durch vier."}),
      number("part","Anteil bei t = ¼",.75,{wrong:"Bei t = ¼ ist x im Garten 3 und am Tor 2. Bilde jeweils das Verhältnis zum Maximum."})],
    hint:"Klammere in der Gartenbreite die 24 aus, beim Bogen die 8. Welche Klammer bleibt beide Male?",
    solution:"A(12t) = 288t(1 − t) und H(8t) = 16t(1 − t). Nach dem Teilen durch 72 bzw. 4 erhältst du beide Male 4t(1 − t). Bei t = ¼ sind 54 m² von 72 m² und 3 m von 4 m derselbe Anteil ¾. Erst die Anteile sind direkt vergleichbar."}]});
