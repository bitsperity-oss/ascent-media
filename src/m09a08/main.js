import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { projections } from "../../shared/math/models/pythagoras.js";
import { footDiagram } from "../../shared/math/view/pythagoras.js";
import { label,line,polygon,dot } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";
import { rightMark } from "../../shared/math/view/angles.js";

const s=projections(4,9),sky=landscape(),B=[146,306],A=[614,306],D=[290,306];
const tip=h=>[290,306-36*h];
const position=handles({paper:"night",axes:"y",alt:"B, D und A liegen waagerecht. BD misst 4 cm, DA misst 9 cm. C liegt über D. Der rechte Winkel bei C ist zu rekonstruieren.",
  controls:[{key:"h",label:"Höhe CD",min:1,max:8,start:3,format:v=>v+" cm"}],
  describe:v=>"Die Spitze liegt "+v.h+" cm über der Grundlinie.",
  points:v=>[{at:tip(v.h),pick:(_,y)=>({h:(306-y)/36})}],
  paint({ctx,p,model}){
    sky(ctx,760,400,"night",77);
    const C=tip(model.positions.h);
    polygon(ctx,[B,C,A],"#042727bf","#fff4bb",3);
    line(ctx,[C,D],p.ink,2.4,[8,5]);
    rightMark(ctx,p,B,D,C);
    if(model.done)rightMark(ctx,p,B,C,A,{ink:p.mark,size:26,weight:3});
    dot(ctx,...C,13,p.glow,p.ink,3);
    label(ctx,"C",C[0]+28,Math.max(18,C[1]-17),{size:25,color:p.ink,halo:p.paper});
    for(const [q,n] of [[A,"A"],[B,"B"],[D,"D"]]){
      dot(ctx,...q,5,p.ink);label(ctx,n,q[0],335,{size:23,color:p.ink});
    }
    for(const [x,n] of [[218,"4 cm"],[452,"9 cm"]])label(ctx,n,x,363,{size:27,color:p.ink});
  }});
const draw=({ctx,p})=>footDiagram(ctx,p,s,{names:{H:"D",p:"4",q:"9",h:"6"},showC:true});
exercise({decoration:false,lead:"Ein rechtwinkliger Schattenriss hat die Hypotenuse BA. Von der Spitze C fällt ein Lot auf D. Übrig sind die Maße BD = 4 cm und DA = 9 cm.",
 steps:[
 {tag:"Höhe",title:"Hole den rechten Winkel zurück",widget:position,
  question:"Die dargestellte Spitze ist verstellt. Berechne die Länge von c = BA und das Quadrat von h = CD. Ziehe dann C auf die berechnete Höhe oder verwende den Regler.",
  validate:({h=3})=>h===s.h?null:"Bei dieser Spitze wäre h² = "+(h*h)+" cm². Vergleiche das mit dem Produkt BD · DA.",
  fields:[number("c","Hypotenuse c",13,{unit:"cm",wrong:"D teilt die Hypotenuse in zwei aneinandergrenzende Stücke."}),
    number("h2","Höhenquadrat",36,{unit:"cm²",wrong:"Der Höhensatz verbindet die beiden Teile der Hypotenuse durch ein Produkt."})],
  hint:"p + q = c. Aus h² = pq erhältst du für die Lage der Spitze die positive Wurzel.",
  solution:"c = 4 + 9 = 13 cm. Das Produkt 4 · 9 liefert h² = 36 cm², also h = 6 cm. Mit dieser Höhe liegt C auf dem Thaleshalbkreis über BA."},
 {tag:"Katheten",title:"Zwei Längen ohne Rundung",paint:draw,paper:"linen",
  alt:"Rechter Winkel bei C, a = BC gehört zum Abschnitt p = 4 cm, b = CA zum Abschnitt q = 9 cm. Höhe 6 cm.",
  question:"Rekonstruiere a = BC und b = CA. Ziehe aus jeder Wurzel alle quadratischen Faktoren heraus. Nutze √ oder sqrt.",
  fields:[number("a2","a²",52,{unit:"cm²",wrong:"Zu BC gehört der Abschnitt BD. Multipliziere ihn mit der gesamten Hypotenuse."}),
    radical("a","Kathete a",2,13,{unit:"cm",wrong:"Die Kathete ist die positive Wurzel aus 13 · 4."}),
    number("b2","b²",117,{unit:"cm²",wrong:"Zur Seite CA gehört DA. Nutze die ganze Länge c als zweiten Faktor."}),
    radical("b","Kathete b",3,13,{unit:"cm",wrong:"Zerlege die positive Wurzel aus 13 · 9."})],
  hint:"Die Zahl 4 ist ein Quadrat und die Zahl 9 auch. Schreibe zum Beispiel 2√7 als 2*sqrt(7).",
  solution:"a² = cp = 13 · 4 = 52 cm², also a = 2√13 cm. b² = cq = 13 · 9 = 117 cm², also b = 3√13 cm."},
 {tag:"Zwei Proben",title:"Derselbe Schatten, zwei Grundseiten",paper:"meadow",paint:draw,
  alt:"Dasselbe Dreieck mit rechtwinkligen Katheten a und b sowie dem Lot h auf c.",
  question:"Prüfe zuerst die Summe der Kathetenquadrate. Berechne den Flächeninhalt mit c und h. Wie liefert das Produkt der Katheten dieselbe Fläche?",
  fields:[number("sum","a² + b²",169,{unit:"cm²",wrong:"Addiere 52 und 117 und vergleiche mit 13²."}),
    number("area","Dreiecksfläche",39,{unit:"cm²",wrong:"Die Höhe auf 13 cm ist 6 cm. Nimm die Hälfte des Rechtecks."}),
    choice("probe","Zweite Flächenrechnung",{sum:"½ · (a + b)²",correct:"½ · 2√13 · 3√13 = ½ · 6 · 13",wrong:"½ · 2√13 · 3√13 = ½ · 6√26"},"correct",
      {wrong:"Die Katheten stehen senkrecht aufeinander. Beim Produkt √13 · √13 erhältst du 13."})],
  hint:"Wähle a als Grundseite. Dann ist b bereits die zugehörige Höhe.",
  solution:"52 + 117 = 169 = 13². Die Fläche beträgt ½ · 13 · 6 = 39 cm². Aus den Katheten ergibt sich ½ · 2√13 · 3√13 = 39 cm²."}],
 ending:"Die Gleichung ab = ch verknüpft zwei Messungen derselben Fläche. Daraus kannst du die Höhe auch bei bekannten Seiten bestimmen."});
