import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { plane } from "../../shared/math/models/plane.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { coordinateWindow,straight } from "../../shared/math/view/system.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { dot,label,line } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const g=plane([-4,4],[-5,9],[68,47,607,299]);
const f=quadratic(1,0,0);
function basis(ctx,p){
  parabola(ctx,p,g,f);
  dot(ctx,...g.point(0,-4),7,p.glow,p.ink,2.4);
}
function secant(ctx,p,k,dash=[]){
  straight(ctx,g,[Math.round(10*k),-10,40],p.other,{dash,width:4});
}
exercise({decoration:false,lead:"Alle Geraden y = mx − 4 gehen durch P(0 | −4). Wir suchen sämtliche Steigungen m, für die die Gerade die Parabel y = x² berührt.",
 steps:[{tag:"Vermutung",title:"Berühren oder schneiden?",question:"Stelle zuerst eine steigende Gerade so ein, dass sie die Parabel berührt. Was passiert beim Spiegeln dieser Geraden an der y-Achse? Das Bild kann täuschen. Begründe deine Vermutung mit der Symmetrie.",
   widget:handles({paper:"tide",axes:"y",alt:"Eine Gerade durch P und einen verstellbaren Punkt bei x = 1.",
    controls:[{key:"m",label:"Steigung m",min:-50,max:50,start:10,format:i=>decimal(i/10)}],
    describe:({m})=>"Die Gerade hat bei x gleich eins die Höhe "+decimal(m/10-4)+".",
    points:({m})=>[{at:g.point(1,m/10-4),pick:(x,y)=>({m:10*(g.model(x,y)[1]+4)})}],
    paint({ctx,p,model}){
      const k=model.positions.m/10;
      coordinateWindow(ctx,p,g,{dy:2});
      secant(ctx,p,k);
      basis(ctx,p);
      dot(ctx,...g.point(1,k-4),12,p.paper,p.other,4);
      label(ctx,"m = "+decimal(k),g.x(k>=0?-2.8:2.8),g.y(-2),{color:p.other,size:27});
      if(model.done||model.assisted){
        for(const x of quadratic(1,-k,4).intersections())if(f.value(x)<=g.y1)dot(ctx,...g.point(x,f.value(x)),8,p.glow,p.ink,3);
      }
    }}),
   validate({m=10}){
     if(m<=0)return "Gesucht ist zunächst eine steigende Gerade. Nimm eine positive Steigung.";
     if(m<40)return "Die Gerade verläuft noch unter der Parabel. Erhöhe die Steigung.";
     if(m>40)return "Im ganzen Koordinatensystem gibt es jetzt zwei Schnittpunkte. Einer kann außerhalb des Bildes liegen.";
   },
   fields:[choice("mirror","Spiegelung an der y-Achse",{one:"Sie lässt P und die Parabel fest und macht aus m die Steigung −m.",zero:"Sie lässt auch die Steigung unverändert.",move:"Sie verschiebt P zu (0 | 4)."},"one",{wrong:"Setze −x statt x ein. Was ändert sich bei x², was bei mx − 4?"})],
   hint:"Der Abstand in y-Richtung ist x² − mx + 4. Bei einer Berührung muss er ein vollständiges Quadrat mit einer Nullstelle sein.",
   solution:"m = 4 ergibt x² − 4x + 4 = (x − 2)². Die Spiegelung liefert mindestens eine weitere Tangente, mit m = −4. Ob es mehr gibt, muss die Rechnung entscheiden."},
 {tag:"Vollständigkeit",title:"Warum fehlen keine Steigungen?",question:"Setze beide Höhen gleich. Schreibe die Diskriminante der normierten Gleichung x² − mx + 4 = 0 als Term in m. Bestimme alle passenden Steigungen und trenne sie mit einem Semikolon.",
   paper:"linen",alt:"Die Koeffizienten von x² − mx + 4 sind 1, −m und 4.",
   paint({ctx,p,model}){
     notation(ctx,p,[pow("x",2),"−","mx","+",4,"=",0],380,78);
     notation(ctx,p,["D","=",pow("b",2),"−","4ac"],380,195,{ink:p.other});
     line(ctx,[[94,264],[666,264]],p.grid,2);
     notation(ctx,p,model.done?["m² − 16","=",0]:["a = 1",",","b = −m",",","c = 4"],380,326,{size:39});
   },
   fields:[term("D","D in Abhängigkeit von m","m","m²-16",{wrong:"Quadriere −m als Ganzes. Ziehe 4 · 1 · 4 ab."}),
    choice("rule","Eine Berührung verlangt …",{positive:"D > 0",zero:"D = 0",negative:"D < 0"},"zero",{wrong:"Genau ein gemeinsamer Punkt entspricht einer doppelten Nullstelle der Differenz."}),
    solutionSet("ms","Alle Werte für m",[-4,4],{domain:"R",wrong:"Löse m² = 16 über ℝ. Denke an beide Vorzeichen."})],
   hint:"Eine einzelne Lösung für x entsteht, wenn beide Wurzelzweige denselben Wert ergeben. Setze D gleich null.",
   solution:"D = (−m)² − 4 · 1 · 4 = m² − 16. Genau eine reelle Lösung für x gibt es genau dann, wenn m² = 16. Also kommen nur −4 und 4 vor und beide funktionieren."},
 {tag:"Berührpunkte",title:"Welche Stelle gehört zu welcher Geraden?",question:"Trage den Berührpunkt L zur fallenden und R zur steigenden Geraden ein. Stell dir dann P bei (0 | −k) mit k > 0 vor. Wie ändern sich die Steigungen?",
   widget:coordinates({grid:g,axes:{dy:2},paper:"meadow",targets:[{id:"l",name:"L",offset:[-44,0]},{id:"r",name:"R",offset:[44,0]}],
    alt:"Die Geraden y = −4x − 4 und y = 4x − 4 berühren y = x² symmetrisch.",
    underlay({ctx,p}){secant(ctx,p,-4,[11,6]);secant(ctx,p,4);basis(ctx,p);}}),
   fields:[point("l","Berührpunkt L",[-2,4],{wrong:"x² + 4x + 4 = (x + 2)². Berechne nach x auch die Höhe x²."}),
    point("r","Berührpunkt R",[2,4],{wrong:"Spiegle L an der y-Achse. Die Höhe bleibt gleich."}),
    choice("k","Allgemein gilt …",{same:"m = ±k",root:"m = ±2√k",four:"m = ±4k"},"root",{wrong:"Jetzt lautet die Diskriminante m² − 4k. Löse m² = 4k."})],
   hint:"Für die doppelte Lösung gilt x = m/2. Mit dem Punkt (0 | −k) wird aus der konstanten 4 in der Differenz die Zahl k.",
   solution:"Die Berührpunkte sind L(−2 | 4) und R(2 | 4). Für beliebiges k > 0 ist D = m² − 4k. Die Steigungen sind ±2√k und die Berührstellen ±√k."}]});
