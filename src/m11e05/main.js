import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { signStrips } from "../../shared/math/tasks/sign-strips.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { pencilLines } from "../../shared/math/tasks/pencil-lines.js";
import { equation } from "../../shared/math/tasks/equation.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { derivative } from "../../shared/math/models/derivative.js";
import { signChart } from "../../shared/math/models/sign-chart.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve,shade } from "../../shared/math/view/plot.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { label } from "../../shared/math/view/draw.js";

const f=schoolPolynomial("x³−3x"),d=derivative(f),dd=derivative(d);
const chart=signChart(dd,[0]),grid=plane([-2.4,2.4],[-5,5],[64,56,618,280]),axes={dx:.5,dy:1,size:20};
function profile({ctx,p}){
  curve(ctx,grid,f.value,p.ink,{width:5});
}
function difference({ctx,p,model}){
  if(model.done){
    for(const [a,b,c] of [[-1.6,0,p.other],[0,1.6,p.mark]])shade(ctx,grid,f.value,a,b,c+"41",x=>-3*x);
  }
  profile({ctx,p});
}
const pencil=pencilLines({grid,axes,anchor:[0,0],step:.5,
  targets:[{name:"T",id:"t",coeffs:[3,1,0],offset:[-21,23],wrong:"Nutze Δy = −3·Δx. Auch ein zweiter Punkt auf der anderen Seite der Wende ist erlaubt."}],
  alt:"Zeichne durch den Wendepunkt P im Ursprung eine Gerade. Die x-Achse reicht von −2,4 bis 2,4, die y-Achse von −5 bis 5.",
  background:difference,paper:"tide"});
exercise({decoration:false,
  lead:"Das Profil f(x) = x³ − 3x aus der Gipfelaufgabe ist auf ganz ℝ definiert. Jetzt untersuchen wir, wie sich die Steigung selbst ändert.",
  steps:[
    {tag:"Ableiten",title:"Zwei Ableitungen, zwei Fragen",question:"Bilde beide Ableitungen. Wo ist die zweite Ableitung null? Gib die Stelle als Zahl an.",
      paper:"linen",alt:"Vom Profil zur Steigung und von der Steigung zu ihrer Änderung.",
      paint({ctx,p,model}){
        for(const [j,t] of [["f(x) =",pow("x",3),"− 3x"],model.done?"f′(x) = 3x² − 3":"f′(x) = ?",model.done?"f″(x) = 6x":"f″(x) = ?"].entries()){
          notation(ctx,p,t,226,76+124*j,{size:42,width:390,ink:j===2?p.mark:p.ink});
          label(ctx,["Höhe","Steigung","Änderung von f′"][j],582,76+124*j,{size:27,color:p.other,max:279});
        }
      },
      fields:[term("first","f′(x)","x","3x²-3",{wrong:"Der Term −3x trägt die konstante Steigung −3 bei."}),
        term("second","f″(x)","x","6x",{wrong:"Leite die Steigung noch einmal ab. Der konstante Summand fällt dabei weg."}),
        number("site","Lösung von f″(x) = 0",0,{wrong:"Löse 6x = 0. Die Extremstellen aus der vorigen Aufgabe erfüllen eine andere Gleichung."})],
      hint:"Die Steigung ist eine Parabel. Ihre eigene Ableitung ist eine Gerade.",
      solution:"f′(x) = 3x² − 3, f″(x) = 6x. Der einzige Kandidat für eine Wende ist hier x = 0. Wir müssen noch die beiden Seiten vergleichen."},
    {tag:"Biegung",title:"Wo dreht die Tangente nach links?",question:"Stelle für jedes Intervall das Vorzeichen von f″ durch Tippen ein. Beschreibe die Krümmung von links nach rechts.",
      ...signStrips({name:"f″",labels:["−∞","0","∞"],signs:[-1,1].map(chart.at),
        alt:"Vorzeichen der zweiten Ableitung 6x für x kleiner null und x größer null.",
        explain:["Multipliziere eine negative Zahl mit sechs.","Sechs mal eine positive Zahl ist positiv."],
        top({ctx,p}){
          notation(ctx,p,"f″(x) = 6x",380,59,{size:42});
          label(ctx,"Vorzeichen der zweiten Ableitung",380,128,{size:28,color:p.other});
        }}),
      fields:[choice("bend","Reihenfolge",{up:"Erst linksgekrümmt, dann rechtsgekrümmt.",down:"Erst rechtsgekrümmt, dann linksgekrümmt.",same:"Beidseits rechtsgekrümmt, weil der Weg nahe null fällt."},"down",{wrong:"Eine abnehmende Steigung bedeutet rechtsgekrümmt. Vergleiche dafür die Werte von f′ oder die Vorzeichen von f″."})],
      hint:"f″ ist negativ, wo sich die Tangente im Uhrzeigersinn dreht. Es geht um den Drehsinn und nicht um das bloße Vorzeichen der Steigung.",
      solution:"Für x < 0 gilt f″ < 0. Die Steigung nimmt ab. Für x > 0 gilt f″ > 0. Die Steigung nimmt zu. Der Vorzeichenwechsel sichert die Wende. Dabei ist f′ nahe 0 auf beiden Seiten negativ."},
    {tag:"Wendepunkt",title:"Knick oder glatte Wende?",question:"Markiere den Wendepunkt P im Profil durch Tippen oder als x | y. Wie groß ist die Steigung dort?",
      widget:coordinates({grid,axes,targets:[{name:"P",id:"place",offset:[-25,-19]}],step:.5,paper:"linen",underlay:profile,alt:"Kubischer Graph mit einem Hochpunkt bei −1 und einem Tiefpunkt bei 1."}),
      fields:[point("place","Wendepunkt P",[0,0],{wrong:"Die x-Koordinate liefert der Krümmungswechsel. Bestimme die Höhe mithilfe der Ausgangsfunktion."}),
        number("slope","Steigung in P",d.value(0),{wrong:"Setze null in die erste Ableitung ein. Die zweite Ableitung beantwortet hier eine andere Frage."})],
      hint:"Setze die gefundene Stelle einmal in f und einmal in f′ ein.",
      solution:"P = (0 | 0) mit f′(0) = −3. Die Steigung ist beidseits stetig und hat hier ein Minimum. Es gibt keinen Knick. Der Graph fällt im Wendepunkt."},
    {tag:"Tangente",title:"Eine Gerade mitten durch die Wende",question:"Lege die Wendetangente T durch einen zweiten Punkt im Bild fest. Gib auch ihre Gleichung in x und y sowie den gerichteten Höhenunterschied f(x) − T(x) an.",
      widget:pencil.widget,
      fields:[...pencil.fields,equation("line","Gleichung von T","y=-3x",{wrong:"Die Gerade hat die Steigung −3 und verläuft durch den Ursprung."}),
        term("gap","f(x) − T(x)","x","x³",{wrong:"Subtrahiere die ganze Gerade. Die linearen Teile heben sich auf."})],
      hint:"Von P aus kannst du eine Einheit nach rechts und drei nach unten gehen. Oder kehre beide Richtungen um.",
      solution:"T hat die Gleichung y = −3x. Auf der Tangente liegen zum Beispiel (1 | −3) und (−1 | 3). Der Unterschied f(x) − T(x) ist x³. Links von P liegt der Graph unter der Tangente, rechts darüber."}
  ]});
