import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { rimGap } from "../../shared/math/models/rims.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { dial } from "../../shared/math/view/dial.js";

const goal=rimGap(4,1,6),n0=Number(goal.firstBelow(.2));
const g=plane([0,4],[0,7],[78,60,604,257]);
function possible({ctx,p}){
  chart(ctx,p,g,{yTitle:"Rate in l/min",xTitle:"Zeit in min"});
  for(const [i,power] of [1,3].entries()){
    const points=Array.from({length:101},(_,j)=>[j/25,1+5*(j/100)**power]);
    series(ctx,p,g,points,{ink:i?p.other:p.mark,r:0,dash:i?[7,6]:[]});
  }
  for(const q of [[0,1],[4,6]])dot(ctx,...g.point(...q),8,p.glow,p.ink,2.4);
  label(ctx,"Zwei mögliche Verläufe",139,96,{size:25,color:p.ink,align:"left"});
}
const zoom=plane([92,112],[.175,.22],[96,74,556,224]);
function test({ctx,p,model}){
  const n=model.pos,gap=goal.difference(n).number();
  chart(ctx,p,zoom,{dx:4,dy:.01,xTitle:"Streifen n",yTitle:"Abstand in l"});
  line(ctx,[zoom.point(92,.2),zoom.point(112,.2)],p.mark,3,[9,8]);
  for(let k=92;k<=112;k++){
    const [x,y]=zoom.point(k,goal.difference(k).number());
    dot(ctx,x,y,k===n?9:4,k===n?p.glow:p.other,p.ink,1.8);
  }
  line(ctx,[zoom.point(n,.175),zoom.point(n,gap)],p.ink,1.9,[5,6]);
  label(ctx,"20 / "+n+" ≈ "+decimal(gap,5)+" l",480,38,{size:29,color:p.ink});
}
exercise({lead:"Die Rate steigt in vier Minuten monoton von 1 auf 6 l/min. Die linke und die rechte Summe sollen weniger als 0,2 l auseinanderliegen.",steps:[
  {tag:"Schranke",title:"Reichen die Randwerte?",question:"Zerlege die Zeit in n gleich lange Streifen. Welchen Abstand R − L erhältst du? Begründe, weshalb sich die beiden gezeichneten Beispiele darin gleichen.",
    paint:possible,paper:"meadow",alt:"Eine Gerade und eine gekrümmte, streng wachsende Kurve mit denselben Endwerten 1 und 6.",
    fields:[number("duration","Dauer eines Streifens bei n = 8",.5,{unit:"min"}),
      number("diff","Unterschied der äußeren Raten",5,{unit:"l/min"}),
      number("factor","Zähler in R − L = Zähler / n",String(goal.scale),{unit:"l",wrong:"Multipliziere die gesamte Zeitspanne mit der Differenz der äußeren Raten."}),
      choice("why","Warum gilt derselbe Abstand?",{straight:"Die Kurven haben dieselbe mittlere Rate.",equal:"Jede innere Höhe kommt in beiden Summen mit derselben Breite vor.",fixed:"Bei monotonen Kurven ist jeder einzelne Streifen gleich groß."},"equal",{wrong:"Auch bei gleichem Anfang und Ende können die Flächen unter den Kurven verschieden sein."})],
    hint:"Schreibe R − L als gemeinsame Breite mal Summe der aufeinanderfolgenden Höhenunterschiede. Was bleibt übrig?",
    solution:"Die gemeinsame Breite beträgt 4/n min. Alle inneren Höhen fallen weg. Es bleibt (4/n) · (6 − 1) l = 20/n l. Wegen der Monotonie liegen die wirklichen Mengen zwischen ihren jeweiligen Randsummen."},
  {tag:"Schwelle",title:"Die erste zulässige Zahl",question:"Markiere im Ausschnitt die kleinste passende ganze Streifenzahl. Gib den Abstand dort und bei ihrem Vorgänger exakt als Brüche oder Dezimalzahlen ein.",
    widget:pointer({key:"n",min:92,max:112,start:96,left:96,right:652,label:"Streifenzahl",paper:"tide",
      alt:"Abstand 20/n Liter bei 92 bis 112 Streifen. Die waagerechte Linie markiert 0,2 l.",
      describe:n=>n+" Streifen · "+decimal(goal.difference(n).number(),5)+" l",paint:test}),
    validate:({n=96})=>n===n0?null:n===100?"Gleichheit genügt bei „weniger als“ nicht.":n<n0?"Dieser Punkt liegt noch über der Grenze.":"Dieser Punkt passt, aber ein kleinerer Wert genügt schon.",
    fields:[number("now","Abstand bei deiner Wahl",String(goal.difference(n0)),{unit:"l",wrong:"Lass 20 geteilt durch deine Anzahl als Bruch stehen."}),
      number("before","Abstand beim Vorgänger",String(goal.difference(n0-1)),{unit:"l",wrong:"Ziehe zuerst von der Streifenzahl eins ab. Danach erst teilen."})],
    hint:"Multipliziere die Ungleichung mit dem positiven n. Dann gilt 20 < 0,2 · n.",
    solution:"Aus 20/n < 0,2 folgt n > 100. Genau 100 ergeben 1/5 l, das ist noch zu viel. 101 ergeben 20/101 l ≈ 0,19802 l und sind minimal."},
  {tag:"Uhr",title:"Nur ganze Sekunden",question:"Die Messuhr kann nur ganze Sekunden zwischen zwei Messungen einhalten. Alle Intervalle sollen gleich lang sein und genau in die vier Minuten passen. Wähle die längste zulässige Schrittweite. Start und Ende zählen als Messwerte.",
    paint({ctx,p,model}){
      dial(ctx,p,210,182,124,model.done?2/60:0,{ticks:60,readout:model.done?"2 Sekunden":"60 Sekunden je Runde"});
      label(ctx,"4 min = 240 s",550,128,{size:36,color:p.ink,face:"Fraunces"});
      label(ctx,"n Intervalle",550,210,{size:30,color:p.other});
      label(ctx,model.done?"121 Messwerte":"? Messwerte",550,269,{size:30,color:p.ink});
    },alt:"Eine Umdrehung entspricht sechzig Sekunden. Vier Minuten sind 240 Sekunden.",
    fields:[number("step","Schrittweite",2,{unit:"s",wrong:"Aus n > 100 ergibt sich für die Dauer 240/n < 2,4 Sekunden."}),
      number("count","Streifen bei dieser Schrittweite",120),number("values","Benötigte Messwerte",121,{wrong:"Zwei angrenzende Streifen teilen sich eine Grenze. Der Anfang braucht eine eigene Messung."})],
    hint:"Ein Streifen darf weniger als 240/100 Sekunden dauern. Teile dann die Gesamtzeit durch die ganze Schrittweite.",
    solution:"Zwei Sekunden passen 120-mal in 240 Sekunden. Drei Sekunden ergäben nur 80 Streifen. Die Messungen bei 0, 2, 4, …, 240 s ergeben 121 Werte."},
  {tag:"Auftrag",title:"Was kannst du versprechen?",question:"Die Auftraggeberin kennt nur Anfang, Ende und Monotonie. Sie meint, damit sei auch die Wassermenge klar. Formuliere eine Empfehlung und beurteile ihre Aussage.",
    paint:possible,paper:"meadow",alt:"Eine Gerade und ein später ansteigender Bogen zwischen denselben Endwerten.",
    fields:[number("limit","Abstand beider Randsummen bei 120 Streifen",String(goal.difference(120)),{unit:"l"}),
      writing("advice","Messplan, Garantie und Grenze der Aussage")],
    hint:"Vergleiche, welche der beiden Kurven im Inneren höher liegt. Was bleibt gleich und was ändert sich?",
    criteria:["Ich nenne den 2-Sekunden-Takt und begründe die strenge Schranke.","Ich begründe die Einschließung durch die Monotonie.","Ich erkläre anhand zweier möglicher Verläufe, weshalb die Menge weitere Messwerte verlangt."],
    solution:"Alle zwei Sekunden messen. Bei 120 Streifen beträgt der Abstand 1/6 l < 0,2 l. Die Rate liegt auf jedem Streifen zwischen den Randraten. Daher schließen die beiden Summen die Menge ein. Die Gerade liegt im Innern höher als der Bogen und liefert mehr Wasser. Für die beiden konkreten Summen brauchen wir auch die inneren Messwerte."}
]});
