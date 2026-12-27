import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { exactRoot } from "../../shared/math/tasks/surd.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { waterLevel } from "../../shared/math/view/water-level.js";
import { projectionBand } from "../../shared/math/view/projection-band.js";
import { decimal } from "../../shared/math/view/plot.js";
import { notation,pow,parens,root } from "../../shared/math/view/notation.js";

const g=plane([-2,4],[-2,4],[73,45,608,225]);
const f=quadratic(1,-2,0),xs=f.intersections(1);
const tenth=n=>decimal(n/10);
const help="Gib die Grenze mit √ oder sqrt(…) ein. Beispiel für die Schreibweise ist 3 − sqrt(5).";
function levels(ctx,p,x,active){
  waterLevel(ctx,p,g,f,1,{grid:{size:20}});
  projectionBand(ctx,p,g,x,1,{active});
}
exercise({decoration:false,lead:"Wir suchen die Stellen mit x² − 2x < 1. Der Pegel steht fest bei y = 1.",
 steps:[{tag:"Ablesen",title:"Färbe die Strecke unter Wasser",question:"Bewege A und B so, dass die gefärbte Strecke zwischen den beiden Ufern liegt. Schätze beide x-Werte auf ein Zehntel. Teste an der Stelle x = 1, welche Seite der Ränder unter Wasser liegt.",
  widget:handles({paper:"tide",axes:"x",alt:"Ufer zwischen −1 und 0 sowie zwischen 2 und 3. Darunter eine Skala mit zwei verschiebbaren Grenzen.",
   controls:[{key:"a",label:"Links A",min:-20,max:10,start:-15,format:tenth},
     {key:"b",label:"Rechts B",min:10,max:40,start:35,format:tenth}],
   describe:({a,b})=>"Eingefärbt ist die Strecke von "+tenth(a)+" bis "+tenth(b)+".",
   points:({a,b})=>[["a",a],["b",b]].map(([key,v])=>({at:[g.x(v/10),346],pick:x=>({[key]:10*g.model(x,0)[0]})})),
   paint({ctx,p,model}){const {a,b}=model.positions;levels(ctx,p,[a/10,b/10],true);}}),
  fields:[number("test","Wert von x² − 2x bei x = 1",-1,{wrong:"Rechne 1² − 2 · 1."}),
   choice("in","Welche x-Werte sind gesucht?",{outside:"Die Werte außerhalb der Ufer.",between:"Die Werte zwischen den Ufern.",all:"Alle außer den Ufern."},"between",{wrong:"Der Scheitel liegt zwischen den Ufern. Liegt er unter der Linie y = 1?"})],
  validate({a=-15,b=35}){
    if(a!==Math.round(10*xs[0]))return "Projiziere das linke Ufer senkrecht auf die Skala. Es liegt etwa vier kleine Striche links von null.";
    if(b!==Math.round(10*xs[1]))return "Die beiden Ufer haben denselben Abstand von x = 1. Trage den rechten Abstand in Zehnteln ab.";
  },
  hint:"Der Abstand von x = 1 zu jeder Uferstelle ist etwas größer als 1,4. Die Skala rastet in Zehnteln ein.",
  solution:"Die Ufer liegen bei ungefähr −0,4 und 2,4. Für x = 1 ist −1 < 1. Im Inneren liegt die Kurve unter der Linie. Die gerundeten Marken sind nur eine erste Schätzung."},
 {tag:"Grenzen",title:"Von den Marken zu exakten Werten",question:"Ergänze das Quadrat und löse die Randgleichung x² − 2x = 1. Lege dann fest, ob die Grenzen zur Lösungsmenge gehören. "+help,
  paper:"linen",alt:"Die Ungleichung (x − 1)² < 2 beschreibt die Entfernung von der Achse x = 1.",
  paint({ctx,p,model}){
    if(model.done){levels(ctx,p,xs,false);return;}
    notation(ctx,p,[pow(parens("x − 1"),2),"−",1,"<",1],380,78,{size:50});
    notation(ctx,p,[pow(parens("x − 1"),2),"<",2],380,198,{size:53,ink:p.mark});
    notation(ctx,p,["|x − 1|","<",root(2)],380,318,{size:53});
  },
  fields:[exactRoot("a","Linke Grenze A","1-√2",{wrong:"Gehe von 1 um die positive Länge √2 nach links."}),
    exactRoot("b","Rechte Grenze B","1+√2",{wrong:"Gehe von 1 um die positive Länge √2 nach rechts."}),
    choice("ends","Was gilt am Rand?",{one:"Nur der linke Rand gehört dazu.",both:"Beide gehören dazu, denn dort ist der Wert genau 1.",open:"Beide bleiben offen, denn 1 ist nicht kleiner als 1."},"open",{wrong:"Setze einen Randpunkt ein. Erfüllt Gleichheit die strenge Ungleichung?"})],
  hint:"Der Abstand von 1 soll kleiner als √2 sein. Genau bei Abstand √2 trifft der Graph den Pegel.",
  solution:"(x − 1)² < 2 bedeutet −√2 < x − 1 < √2. Addiere überall 1. Es folgt 1 − √2 < x < 1 + √2. Die offenen Kreise schließen die Gleichheit aus. Das exakte linke Ufer liegt sogar etwas links von −0,4."}]});
