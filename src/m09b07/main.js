import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { slopeByLength,incline } from "../../shared/math/models/trig.js";
import { landscape } from "../../shared/math/material/valley.js";
import { spruce } from "../../shared/math/material/spruce.js";
import { quadrant } from "../../shared/math/material/quadrant.js";
import { ramp,slopeTriangle } from "../../shared/math/view/trig.js";
import { line,box,label,polygon } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const path=slopeByLength(18,12);
const rounded=incline(17.61,3.74);
const sky=landscape(),pine=spruce(12);
const slope=ramp(57,289,path.run,path.rise,31);
function summit({ctx,p,model}){
  sky(ctx,760,400,"lake",481);
  const {A,B}=slope;
  for(const [x,h] of [[509,53],[574,77],[626,109],[665,88],[729,115]])pine(ctx,x,302-(x-57)*path.tangent,h);
  polygon(ctx,[[0,280],A,B,[760,151],[760,400],[0,400]],"#1a493b");
  box(ctx,68,61,258,84,"#16352f",12);
  label(ctx,"18 m   ·   12°",197,103,{size:35,face:"Fraunces",color:p.ink});
  slopeTriangle(ctx,p,slope,{angle:"",radius:112,angleColor:p.ink,fill:"#264437",
    height:model.done?"3,74 m":"h",base:model.done?"17,61 m":"x",
    colors:{height:p.other,side:p.mark,base:p.ink},heightOffset:19});
  label(ctx,"12°",216,271,{size:23,color:p.ink});
  for(const [x,y] of [A,B]){
    line(ctx,[[x,y],[x,y-53]],"#633d26",5);
    line(ctx,[[x,y-49],[x,y-38]],"#d66528",7);
    line(ctx,[[x,y-38],[x,y-30]],"#ffecbf",7);
  }
}
function returnTrip({ctx,p,model}){
  quadrant(ctx,[82,331],251,rounded.angle);
  for(const [i,t] of ["3,74 m","17,61 m",model.done?"≈ "+decimal(rounded.angle,2)+"°":"α = ?"].entries())
    label(ctx,t,566,104+89*i,{color:i===2?p.mark:p.ink,size:37,face:"Fraunces"});
  line(ctx,[[457,148],[675,148]],p.ink,3);
}
exercise({decoration:false,lead:"Ein gerader Bergpfad ist 18 m lang. Er steigt gleichmäßig unter 12° zur Waagerechten. Eine Karte zeigt den Blick senkrecht von oben.",
 steps:[
 {tag:"Profil",title:"Wie lang erscheint der Pfad auf der Karte?",question:"Gib die beiden Strecken in der Natur auf Zentimeter genau an. Du kannst im Gradmodus direkt rechnen, etwa mit sin(30), cos(30) oder tan(30). Ein Malzeichen schreibst du als *.",
  paper:"night",paint:summit,alt:"Der 18 Meter lange Weg liegt als Hypotenuse über x, seiner waagerechten Projektion. Der senkrechte Höhengewinn heißt h. Der Winkel unten beträgt zwölf Grad.",
  fields:[measured("x","Waagerechte Strecke x",path.run,{unit:"m",tolerance:.005,wrong:"Die 18 m sind die Hypotenuse. Suche den Quotienten aus der Ankathete x und der Hypotenuse."}),
    measured("h","Höhengewinn h",path.rise,{unit:"m",tolerance:.005,wrong:"Die Höhe liegt dem Winkel gegenüber. Überlege, ob du durch die waagerechte Strecke oder durch die Weglänge teilst."})],
  hint:"x/18 = cos(12°), h/18 = sin(12°), wenn wir alle Längen in Metern einsetzen. Runde erst nach der Multiplikation.",
  solution:"Auf der Karte entspricht die Strecke x = 18 m · cos(12°) ≈ 17,61 m. Der Höhengewinn beträgt h = 18 m · sin(12°) ≈ 3,74 m."},
 {tag:"Rückweg",title:"Wieso steht da nicht genau 12°?",question:"Verwende jetzt genau 3,74 m und 17,61 m. Berechne den Winkel auf Hundertstelgrad und die Weglänge auf Millimeter genau. Deine Felder kennen arctan(…), arcsin(…), arccos(…) und sqrt(…) für die Quadratwurzel.",
  paper:"night",paint:returnTrip,alt:"Ein Messingzeiger und der Bruch 3,74 m geteilt durch 17,61 m. Der gesuchte Winkel ist spitz.",
  fields:[measured("a","Winkel aus den gerundeten Längen",rounded.angle,{unit:"°",tolerance:.005,wrong:"Der Quotient aus Höhe und waagerechter Strecke ist der Tangens. Kehre diese Zuordnung mit arctan um. Benutze genau die beiden gerundeten Zahlen."}),
    measured("s","Weglänge aus denselben Längen",rounded.distance,{unit:"m",tolerance:.0005,wrong:"Bilde die Summe der beiden Kathetenquadrate und ziehe die Wurzel. Die drei Nachkommastellen machen den Unterschied sichtbar."}),
    choice("why","Was erklärt diese Abweichungen?",{wrong:"Pythagoras gilt am Hang nur ungefähr.",map:"Die Projektion lässt den rechten Winkel verschwinden.",round:"Beide Katheten wurden vor der Rückrechnung gerundet."},"round",{wrong:"Prüfe, welche Zahlen bei der Rechnung durch kürzere Dezimalzahlen ersetzt wurden."})],
  hint:"Probiere arctan(3,74/17,61) und sqrt(3,74² + 17,61²).",
  solution:"arctan(3,74/17,61) ≈ 11,99°. Die Länge √(3,74² + 17,61²) m ist rund 18,003 m. Wir haben ein geringfügig anderes Dreieck berechnet."}],
 ending:"Mit ungerundeten Katheten erhältst du wieder 12° und 18 m. Für den Winkel genügt das Verhältnis. Für die tatsächliche Länge brauchst du auch den Maßstab."});
