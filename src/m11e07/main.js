import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { bankGarden } from "../../shared/math/scenes/bank-garden.js";
import { plane } from "../../shared/math/models/plane.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { chart } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,dot,line } from "../../shared/math/view/draw.js";

const garden=bankGarden(20),area=quadratic(-2,20,0);
const format=n=>decimal(n/2)+" m";
const widget=handles({paper:"linen",axes:"y",alt:"Uferbeet aus zwanzig Metern Zaun. Stelle die Tiefe mit dem mittleren Griff der dritten Zaunseite ein.",
  controls:[{key:"depth",label:"Tiefe",min:0,max:20,start:6,format}],
  describe:({depth})=>"Tiefe "+format(depth)+", Breite "+decimal(garden.layout(depth/2).width)+" m.",
  points:({depth})=>[{at:[380,garden.layout(depth/2).y],pick:(x,y)=>({depth:2*(y-garden.bank)/garden.unit})}],
  paint({ctx,model}){garden.draw(ctx,model.positions.depth/2,{grip:true});}});
exercise({decoration:false,
  lead:"Ein rechteckiges Beet liegt an einer geraden Schilfwand. Diese ersetzt eine ganze Seite. Die übrigen drei Seiten teilen sich genau 20 m Zaun. Anfangs ist das Ufer lang genug. Die zwei gleichen Tiefen heißen x, die Breite parallel zum Ufer heißt b.",
  steps:[
    {tag:"Modell",title:"Wohin verschwinden die Meter?",question:"Gib die Breite b und die Fläche A als Terme in x an. Welche größte Tiefe erlaubt das Modell, wenn du auch die Grenzfälle ohne Fläche zulässt?",
      paper:"linen",alt:"Rechteck von oben, die zwei Seiten senkrecht zum Ufer sind mit x und die dritte Zaunseite mit b beschriftet.",
      paint({ctx}){garden.draw(ctx,4,{symbolic:true});},
      fields:[term("b","b(x)","x","20−2x",{unit:"m",wrong:"Zwei gleich lange Zaunstücke verbrauchen jeweils x Meter. Die Uferseite kostet keinen Zaun."}),
        term("a","A(x)","x","x*(20-2x)",{unit:"m²",wrong:"Multipliziere die Tiefe mit der gesamten verbleibenden Breite. Setze eine Klammer."}),
        number("max","Größte Tiefe im Modell",10,{unit:"m",wrong:"Im Grenzfall ohne Breite teilen sich die beiden Tiefen den ganzen Zaun."})],
      hint:"Verfolge den Zaun vom linken zum rechten Uferkontakt. Er besteht aus x, b und noch einmal x. Beide Maße müssen mindestens null sein.",
      solution:"x + b + x = 20 liefert b = 20 − 2x und A(x) = x(20 − 2x) = 20x − 2x². Aus x ≥ 0 und b ≥ 0 folgt 0 ≤ x ≤ 10. Die Endpunkte entsprechen entarteten Rechtecken. Für ein wirkliches Beet gilt 0 < x < 10."},
    {tag:"Entwurf",title:"Setze den Zaun an die beste Stelle",question:"Bilde A′ und finde die innere Stelle mit Steigung null. Schiebe den goldenen Griff senkrecht zum Ufer oder nutze den Regler zum Einstellen dieser Tiefe. Gib Breite und Fläche deines besten Entwurfs an.",
      widget,validate:({depth=6})=>{
        const x=depth/2;
        if(x!==area.h)return "Dein Entwurf hat eine Tiefe von "+decimal(x)+" m. Bei dieser Tiefe ist 20 − 4x noch "+(x<5?"positiv. Gehe tiefer.":"negativ. Gehe näher ans Ufer.");
      },
      fields:[term("d","A′(x)","x","20-4x",{wrong:"Beim Ableiten von −2x² kommt der Exponent 2 als weiterer Faktor hinzu."}),
        number("width","Breite beim Maximum",garden.layout(5).width,{unit:"m",wrong:"Ziehe zweimal die optimale Tiefe von den 20 m ab."}),
        number("area","Größte Fläche",area.k,{unit:"m²",wrong:"Multipliziere Tiefe und Breite. Die Länge am Ufer ist kein zusätzliches Beet."})],
      hint:"Bei 20 − 4x = 0 liegt der Scheitel der Flächenparabel. Die Wahl der Tiefe legt die anderen beiden Angaben fest.",
      solution:"A′(x) = 20 − 4x. Die einzige innere Stelle mit A′ = 0 ist x = 5 m. Zum Entwurf gehören 10 m Breite und 50 m² Fläche. Die Längenprobe lautet 5 + 10 + 5 = 20 m."},
    {tag:"Beweis",title:"Auch zwischen den Strichen des Reglers?",question:"Die Zeichnung erlaubt halbe Meter, das Modell alle reellen Längen zwischen 0 und 10 m. Bestimme beide Randflächen und begründe das Maximum für das ganze Intervall.",
      paper:"meadow",alt:"Flächengraph der nach unten geöffneten Parabel für Tiefen zwischen null und zehn Metern.",
      paint({ctx,p,model}){
        const g=plane([0,10],[0,56],[81,58,601,263]);
        chart(ctx,p,g,{dx:1,dy:10,xTitle:"Tiefe in m",yTitle:"Fläche in m²"});
        parabola(ctx,p,g,area,{axis:true,vertex:true,fill:p.glow+"53"});
        for(const x of [0,10])dot(ctx,...g.point(x,0),7,p.mark,p.paper,2.1);
        if(model.done)line(ctx,[g.point(0,50),g.point(10,50)],p.other,3,[6,6]);
      },
      fields:[number("left","A(0)",0,{unit:"m²",wrong:"Die Tiefe verschwindet."}),number("right","A(10)",0,{unit:"m²",wrong:"Die Breite verschwindet."}),
        choice("proof","Welches Argument reicht aus?",{sample:"Alle anderen halben Meter ergeben kleinere Flächen.",sign:"A′ ist vor 5 positiv und danach negativ. Beide Randflächen sind kleiner als 50 m².",zero:"A′(5) = 0. Das sichert für sich allein ein globales Maximum."},"sign",{wrong:"Die Zeichnung prüft nur ausgewählte Längen. Eine waagerechte Tangente allein kann auch an einem Tief- oder Wendepunkt liegen."})],
      hint:"Untersuche das Vorzeichen von 20 − 4x auf jedem der beiden offenen Teilintervalle. Vergleiche zusätzlich die Endpunkte.",
      solution:"Die Fläche steigt bis x = 5 streng und fällt danach streng. Die Randwerte 0 m² sind beide kleiner. Direkt folgt auch A(x) = 50 − 2(x − 5)² ≤ 50 mit Gleichheit genau bei x = 5. Der Beleg erfasst jede reelle Tiefe."},
    {tag:"Kurzes Ufer",title:"Und wenn nur acht Meter frei sind?",question:"Ein Baum begrenzt das gerade Uferstück auf höchstens 8 m. Alle 20 m Zaun werden weiterhin verwendet. Wie tief muss das Beet jetzt mindestens sein? Welche Breite und Fläche hat der beste zulässige Entwurf?",
      paper:"tide",alt:"Flächengraph. Nur Breiten von höchstens acht Metern sind erlaubt.",
      paint({ctx,p,model}){
        if(model.done){garden.draw(ctx,6);return;}
        const g=plane([0,10],[0,56],[81,68,601,253]);
        chart(ctx,p,g,{dx:1,dy:10,xTitle:"Tiefe in m",yTitle:"Fläche in m²"});
        parabola(ctx,p,g,area,{vertex:true});
        label(ctx,"20 − 2x ≤ 8",520,37,{size:31,color:p.mark});
      },
      fields:[number("min","Kleinste zulässige Tiefe",6,{unit:"m",wrong:"Löse 20 − 2x ≤ 8. Beim Teilen durch eine negative Zahl dreht sich das Zeichen um."}),
        number("w","Optimale Breite bei kurzem Ufer",8,{unit:"m",wrong:"Rechts vom Scheitel fällt die Fläche. Nimm die kleinste jetzt erlaubte Tiefe."}),
        number("new","Neue maximale Fläche",48,{unit:"m²",wrong:"Multipliziere die neue Tiefe mit der zulässigen Breite."}),
        choice("where","Lage des Maximums",{inside:"Weiterhin am Scheitel",edge:"Am linken Rand des neuen Bereichs",right:"Am rechten Rand bei x = 10"},"edge",{wrong:"Welche zulässige Tiefe liegt dem bisherigen Scheitel am nächsten?"})],
      hint:"Der Scheitel mit Breite 10 m ist ausgeschlossen. Welcher Teil des Flächengraphen bleibt bei 20 − 2x ≤ 8 übrig?",
      solution:"20 − 2x ≤ 8 erzwingt x ≥ 6. Auf [6, 10] fällt A streng. Am linken Rand ergeben 6 m Tiefe und 8 m Breite das neue Maximum von 48 m². Dort ist A′(6) = −4. Ein Randmaximum braucht keine waagerechte Tangente."}
  ]});
