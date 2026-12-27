import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { commitment } from "../../shared/math/tasks/commitment.js";
import { waveSketch } from "../../shared/math/tasks/wave-sketch.js";
import { quarterWave } from "../../shared/math/models/quarter-wave.js";
import { plane } from "../../shared/math/models/plane.js";
import { waveWindow,wavePlot } from "../../shared/math/view/wave.js";
import { dot,line,label } from "../../shared/math/view/draw.js";

const sin=quarterWave([0,1,0,-1]),cos=quarterWave([1,0,-1,0]);
const rate=waveSketch({name:"Steigung",prefix:"d",source:sin,sourceName:"sin x",range:2,alt:"Gestrichelte Sinuskurve und eigene Skizze der Ableitung."});
const one=waveSketch({name:"A",prefix:"a",source:cos,sourceName:"Steigung cos x",alt:"Steigung cos x gestrichelt. Zeichne dazu die erste mögliche Ausgangskurve."});
const two=source=>waveSketch({name:"B",prefix:"b",source,sourceName:"Deine Kurve A",paper:"tide",alt:"Erste Kurve gestrichelt. Die zweite muss andere Höhen und dieselben Steigungen haben."});
const undo=commitment({first:one.widget,key:"copy",fix:"A festhalten",change:"A überarbeiten",clear:two().keys,
  accept:v=>one.read(v),second:heights=>two(quarterWave(heights)).widget});
function check(f,name){
  if(f.cos||f.double)return "Prüfe "+name+". Bei 0 und π müssen die Höhen übereinstimmen. Dort geht es jeweils durch die Mittellinie. Auch die beiden Ausschläge müssen sich ausgleichen.";
  if(f.sin!==1)return "Prüfe "+name+". Wie weit muss es vom Start bis zum ersten Hochpunkt nach oben gehen, damit die Steigung am Start eins ist?";
}
exercise({decoration:false,
  lead:"Ziehe die Punkte oder nutze die vier Regler. Der letzte Punkt wiederholt den ersten. Die Zeichenhilfe verbindet die vier Höhen mit einer Mischung aus Konstante, sin x, cos x und cos(2x). Nur in dieser Familie legen sie den ganzen Graphen fest.",
  steps:[
    {tag:"Ableiten",title:"Die zweite Pinselspur",question:"Gestrichelt siehst du sin x. Zeichne darunter oder darüber die jeweilige Steigung an derselben Stelle x ein. Welche Form entsteht?",
      widget:rate.widget,validate:v=>{
        const f=rate.wave(v);
        if(f.value(0)!==1)return "Der Sinus steigt am Anfang mit Steigung eins. Wähle diese Höhe für deine Steigungskurve am linken Rand.";
        if(f.sin||f.double||f.mid||f.cos!==1)return "Vergleiche Hochpunkt und Tiefpunkt der Vorlage mit deiner Nulllinie. Auf halbem Weg durch die Periode fällt der Sinus am steilsten.";
      },
      fields:[choice("shape","Meine Ableitung",{negative:"−cos x",cos:"cos x",sin:"sin x"},"cos",{wrong:"Gesucht ist eine Welle mit ihrem Hochpunkt bei 0 und ihrem Tiefpunkt bei π."})],
      hint:"Die Steigung am Hoch- und Tiefpunkt ist null. Bei π fällt der Sinus mit Steigung −1.",
      solution:"Die vier Höhen der Ableitung sind 1, 0, −1, 0. Bei 2π beginnt die Folge von vorn. Die zweite Spur ist cos x."},
    {tag:"Zurückzeichnen",title:"Eine Steigung, zwei Originale",question:"Die Steigung soll überall cos x sein. Zeichne eine mögliche Ausgangskurve A und halte sie fest. Konstruiere dazu ein anderes Original B mit derselben Steigung. Was darf sich ändern?",
      widget:undo,validate:v=>{
        if(!v.copy)return "Zeichne zuerst A und halte sie fest. Zeichne dann eine zweite Ausgangskurve B.";
        const a=quarterWave(v.copy),b=two().wave(v);
        const issue=check(a,"A")??check(b,"B");
        if(issue)return issue;
        if(a.mid===b.mid)return "Deine Kurven liegen genau übereinander. Ändere die Startposition von B und halte den Abstand für den ganzen Umlauf gleich.";
      },
      fields:[choice("move","Was bleibt beim Ableiten unsichtbar?",{scale:"Eine Streckung aller Höhen um den Faktor zwei.",slide:"Eine Verschiebung um einen festen Betrag nach oben oder unten.",phase:"Eine Verschiebung um π/2 nach rechts."},"slide",{wrong:"Bei einer Streckung wachsen die Höhenunterschiede mit. Bei einer Vierteldrehung verschieben sich die Stellen der waagerechten Tangenten."})],
      hint:"Setze bei 0 mit einer beliebigen ganzen Höhe zwischen −2 und 2 an. Steige bis π/2 um eins, kehre zur Starthöhe zurück und gehe noch eins darunter. Beginne für B auf einer anderen Höhe.",
      solution:"Jede Kurve sin x + c hat die Ableitung cos x. Zum Beispiel liefern sin x − 1 und sin x + 2 verschiedene Höhen. Bei jeder Differenz zweier Funktionswerte verschwindet das jeweilige c. Die Ableitung kennt also die absolute Höhe nicht."},
    {tag:"Messpunkt",title:"Ein einziger Nagel",question:"Eine der Kurven F(x) = sin x + c geht durch (π/2 | −0,5). Bestimme c und die Höhe nach einer weiteren halben Umdrehung. Hier darf die Verschiebung gebrochen sein.",
      paper:"linen",alt:"Ein markierter Punkt bei π/2 und −0,5. Gesucht ist seine Welle.",
      paint({ctx,p,model}){
        const g=plane([0,2*Math.PI],[-3,1],[72,59,615,265]);
        waveWindow(ctx,p,g,{dy:.5});
        if(model.done)wavePlot(ctx,p,g,quarterWave([-1.5,-.5,-1.5,-2.5]));
        const q=g.point(Math.PI/2,-.5);
        line(ctx,[g.point(0,-.5),q,g.point(Math.PI/2,-3)],p.other,2.4,[8,5]);
        dot(ctx,...q,9,p.glow,p.ink,3.8);
        label(ctx,"F(π/2) = −0,5",380,29,{size:29,color:p.mark});
      },
      fields:[number("c","Verschiebung c",-1.5,{wrong:"Bei π/2 ist der Sinus eins. Löse 1 + c = −0,5."}),
        number("next","F(3π/2)",-2.5,{wrong:"Nach einer halben Umdrehung liegt ein Tiefpunkt vor. Er liegt zwei Einheiten unter dem Hochpunkt."})],
      hint:"Setze den bekannten Punkt in F(x) = sin x + c ein. Der Abstand zur Mittellinie bleibt eins.",
      solution:"1 + c = −0,5 liefert c = −1,5. Damit ist F(3π/2) = −1 − 1,5 = −2,5. Der Punkt legt in der vorgegebenen Familie genau eine Kurve fest."}
  ]});
