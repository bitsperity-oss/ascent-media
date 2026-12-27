import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { dock } from "../../shared/math/scenes/dock.js";
import { line,box,label } from "../../shared/math/view/draw.js";
import { interpolate } from "../../shared/math/models/plane.js";

const bridge=dock(4,3,{sky:"lake"});
const names={height:"Senkrechter Höhenunterschied",side:"Schräge Rampe",base:"Waagerechte Strecke"};
function test({ctx,p,model}){
  const key=model.values.which;
  const {A,B,C}=bridge(ctx,p,0);
  const piece={base:[A,C],side:[A,B],height:[B,C]}[key];
  if(piece){
    const [u,v]=piece;
    line(ctx,[interpolate(u,v,.02),interpolate(u,v,.98)],"#15302c",8);
    line(ctx,[interpolate(u,v,.02),interpolate(u,v,.98)],p.ink,5,[13,8]);
  }
  box(ctx,39,35,281,71,"#11352e",12);
  label(ctx,model.done?"sin α = 3/5":"sin α = 3/4 ?",180,71,{size:35,face:"Fraunces",color:p.ink});
}
exercise({decoration:false,lead:"„Der Steg steigt drei Meter auf vier Meter waagerechte Strecke. Dann ist der Sinus des Winkels bestimmt 3/4.“",
 steps:[{tag:"Steg",title:"Passt diese Aussage?",question:"Markiere die Seite gegenüber dem rechten Winkel. Berechne die Länge der Rampe und prüfe die Behauptung mit zwei Brüchen.",
  paper:"night",paint:test,alt:"Eine gerade Rampe über dem See. Der Winkel α liegt unten zwischen der Rampe und der vier Meter langen Waagerechten. Der Höhenunterschied beträgt drei Meter.",
  fields:[choice("which","Welche Seite ist die Hypotenuse?",names,"side",{wrong:"Das kleine Quadrat liegt an der Ecke zwischen der waagerechten und der senkrechten Seite. Welche Strecke berührt diese Ecke gar nicht?"}),
    number("path","Länge der Rampe",5,{unit:"m",wrong:"Addiere 3² und 4². Das Ergebnis ist das Quadrat der Rampenlänge."}),
    number("s","sin α","3/5",{wrong:"Für den Sinus teilst du die Höhe durch die Länge des schrägen Wegs. Verwende die eben berechnete Länge."}),
    number("t","tan α","3/4",{wrong:"Beim Tangens stehen die beiden Katheten im Verhältnis. Wie viele Höhenmeter kommen auf einen waagerechten Meter?"})],
  hint:"Der Zähler 3 stimmt für beide Brüche. Für den Nenner brauchst du bei einem Bruch die Hypotenuse, beim anderen die Ankathete.",
  solution:"Die Rampe liegt dem rechten Winkel gegenüber. Ihre Länge ist √(3² + 4²) m = 5 m. Der Sinus ist 3/5, der Tangens 3/4. Die Behauptung verwechselt die Nenner."}]});
