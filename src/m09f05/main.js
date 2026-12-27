import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { clearing } from "../../shared/math/material/clearing.js";
import { sprinkler } from "../../shared/math/material/sprinkler.js";
import { slice } from "../../shared/math/view/sector.js";
import { label,box,line } from "../../shared/math/view/draw.js";
import { notation,frac,pow } from "../../shared/math/view/notation.js";

const meadow=clearing(960);
const angle=3*Math.PI/4;
function lawn({ctx,p,m,model}){
  meadow(ctx,m.reduced?0:m.t);
  sprinkler(ctx,p,[380,200],150,angle,{progress:model.show?m.range(0,4.2):0,t:m.t});
  box(ctx,53,142,145,115,"#fff9eede",14);
  label(ctx,"135°",125,180,{size:35,color:"#173d3a"});
  label(ctx,"r = 4 m",125,224,{size:29,color:"#173d3a"});
}
function diagram({ctx,p,model}){
  const c=[200,220];
  const q=slice(ctx,p,c,155,angle);
  const a=q.point(c,0),b=q.point(c);
  label(ctx,"4 m",275,245,{size:27,color:p.ink});
  label(ctx,"135°",234,129,{size:28,color:p.ink});
  if(model.done)line(ctx,[a,c,b],p.mark,5);
  notation(ctx,p,["s","=","rα"],561,87,{size:40,ink:p.mark});
  notation(ctx,p,["A","=",frac([pow("r",2),"α"],2)],561,199,{size:42});
  notation(ctx,p,["U","=",model.done?"s + 2r":"?"],561,317,{size:40});
}
exercise({decoration:false,lead:"Ein Rasensprenger reicht 4 m weit. Sein Strahl überstreicht einen Winkel von 135°. Wir nehmen zunächst einen lückenlos bewässerten Kreisausschnitt an.",
 steps:[{tag:"Anteil",title:"Wie viel von einer Runde?",question:"Berechne den Anteil am Vollkreis und den Winkel im Bogenmaß. Verwende π oder pi, zum Beispiel pi/5.",
  widget:reveal({paper:"meadow",paint:lawn,alt:"Der Sprenger steht im Mittelpunkt. Zwei weiße Strahlen begrenzen den Winkel von 135 Grad.",
    explain:"Der Strahl schwenkt von rechts über die Senkrechte bis schräg nach links oben. Drei von acht gleich großen Kreisausschnitten werden nass.",duration:4.5}),
  fields:[number("part","Anteil als Bruch","3/8",{wrong:"Teile 135 durch den Winkel einer ganzen Umdrehung in Grad."}),
    piTerm("angle","Winkel im Bogenmaß","3π/4",{unit:"rad",wrong:"Multipliziere deinen Anteil mit 2π. Gib einen exakten Wert ein."})],
  hint:"Ein Achtel der vollen Drehung hat 45°. Ein Vollkreis hat das Bogenmaß 2π.",
  solution:"135°/360° = 3/8. Im Bogenmaß ist das (3/8) · 2π = 3π/4. Der Ausschnitt ist größer als ein Viertelkreis und kleiner als ein Halbkreis."},
 {tag:"Beet",title:"Wie viel Band, wie viel Fläche?",question:"Der äußere Bogen soll ein Band bekommen. Berechne seine Länge s und die bewässerte Fläche A. Wie viel Band wäre für den gesamten Rand des Ausschnitts nötig? Gib alle Ergebnisse exakt an.",
  paper:"linen",paint:diagram,alt:"Der Kreisausschnitt hat zwei gerade Seiten mit Länge 4 m und einen Bogen mit dem Winkel 3π/4.",
  fields:[piTerm("arc","Äußerer Bogen s","3π",{unit:"m",wrong:"Setze α = 3π/4 in s = rα ein. Der Radius beträgt 4 m."}),
    piTerm("area","Bewässerte Fläche A","6π",{unit:"m²",wrong:"Berechne die Hälfte von 4² · 3π/4. Oder nimm drei Achtel der ganzen Kreisfläche."}),
    piTerm("perim","Gesamter Rand U","8+3π",{unit:"m",wrong:"Zum Bogen gehören noch die beiden geraden Seiten. Jede ist einen Radius lang."})],
  hint:"Nutze zuerst s = 4 · 3π/4. Die Fläche bekommst du auch als A = rs/2. Fahre für das Band den gesamten Rand ab.",
  solution:"s = 3π m, A = 6π m². Der vollständige Rand ist (3π + 8) m lang. Zur Probe sind 6π genau drei Achtel von 16π."},
 {tag:"Modell",title:"Was, wenn der Fuß trocken bleibt?",question:"Dicht am Sprenger bleibt ein innerer Sektor mit Radius 1 m trocken, sonst gilt das Modell. Welche Fläche wird jetzt wirklich nass? Was kannst du aus dieser Fläche allein schließen?",
  paper:"tide",alt:"Vom großen Sektor wird derselbe Winkel mit nur einem Meter Radius entfernt.",
  paint({ctx,p}){
    const c=[252,234];
    slice(ctx,p,c,180,angle,{ink:p.other,opacity:.38,outline:null,angle:false});
    slice(ctx,p,c,45,angle,{fill:p.paper,opacity:1,outline:null,angle:false,weight:3.3});
    line(ctx,[[284,202],[420,103],[485,103]],p.ink,2);
    label(ctx,"1 m trocken",578,104,{size:28,color:p.ink});
    label(ctx,"4 m",342,261,{size:28,color:p.ink});
  },
  fields:[piTerm("wet","Nasse Fläche","45π/8",{unit:"m²",wrong:"Ziehe drei Achtel des kleinen Kreises von drei Achteln des großen ab. Quadriere beide Radien getrennt."}),
    choice("claim","Was wissen wir?",{even:"Überall fällt dieselbe Wassermenge pro Quadratmeter.",amount:"Die Fläche in m² ist zugleich die Wassermenge in Litern.",only:"Die Fläche ist bekannt. Für die Wassermenge fehlen Angaben zur Beregnung."},"only",{wrong:"Zwei Sprenger können dieselbe Fläche verschieden lange und mit unterschiedlichem Durchfluss beregnen."})],
  hint:"Bei demselben Winkel ist die trockene Fläche (3/8)π · 1². Subtrahiere sie von 6π.",
  solution:"Übrig bleiben (3/8)π · (4² − 1²) = 45π/8 m². Über die Wassermenge oder ihre Verteilung sagt die Geometrie allein nichts aus."}]});
