import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { equation } from "../../shared/math/tasks/equation.js";
import { pencilLines } from "../../shared/math/tasks/pencil-lines.js";
import { radical } from "../../shared/math/view/radical.js";
import { closeUp,localFrame } from "../../shared/math/models/close-up.js";
import { compassLines } from "../../shared/math/view/local-frame.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { rightMark } from "../../shared/math/view/angles.js";

const P=[4,2],frame=localFrame(P,.25);
const grid=closeUp(P,37.5,[80,47,600,300]);
const axes={dx:1,dy:1,size:20};
function curve({ctx,p}){radical(ctx,p,grid,0,{ink:p.ink,width:3.3});}
const plot=pencilLines({anchor:P,grid,axes,step:.5,paper:"linen",background:curve,
  targets:[
    {id:"t",name:"T",coeffs:[1,-4,-4],wrong:"Berechne die Steigung von P zu deinem Punkt. Sie muss der Ableitung bei 4 entsprechen."},
    {id:"n",name:"N",coeffs:[4,1,18],wrong:"Drehe die Richtung der Tangente um 90°. Vorzeichen und Kehrwert gehören zusammen."}],
  alt:"Graph von √x im gleich skalierten Achsenkreuz von −4 bis 12 und −2 bis 6. P ist (4 | 2). Die Tangente ist durchgezogen, die Normale gestrichelt.",
  foreground({ctx,p,model}){
    if(model.done)rightMark(ctx,p,grid.point(...frame.point(1)),grid.point(...P),grid.point(...frame.point(0,1)));
  }});
exercise({decoration:false,
  lead:"Am Punkt P(4 | 2) der Kurve y = √x sind zwei Richtungen gesucht. T steht für die Tangente, N für die Normale. Nutze das Ergebnis aus dem Wurzelbeweis oder leite es neu her.",
  steps:[{tag:"Zeichnen",title:"Zwei Richtungen festlegen",
    question:"Wähle T oder N und tippe einen zweiten Punkt auf das Halbraster. Du kannst auch Koordinaten wie 2 | 1/2 eintippen. Gib für beide Geraden zusätzlich die Steigung an.",
    widget:plot.widget,
    fields:[...plot.fields,
      number("mt","Steigung von T",frame.m,{wrong:"Der gekürzte Differenzenquotient strebt gegen 1/(√4 + 2)."}),
      number("mn","Steigung von N",frame.normalSlope,{wrong:"Das Produkt beider Steigungen muss −1 ergeben."})],
    hint:"Gehe von P vier nach rechts und eins nach oben. Welcher Schritt entsteht, wenn du diese Richtung um eine Vierteldrehung drehst?",
    solution:"Aus f′(4) = 1/(2√4) = 1/4 folgt für die Normale −4. Zum Beispiel erreicht man auf T den Punkt (8 | 3) und auf N den Punkt (3 | 6). Alle anderen von P verschiedenen Punkte auf der jeweiligen Geraden sind ebenso gültig."},
    {tag:"Prüfen",title:"Die Konstruktion in Gleichungen",question:"Gib beide Geradengleichungen mit x und y an. Bestimme den positiven Steigungswinkel von T in Grad auf eine Nachkommastelle. Du kannst auch atan(…) eingeben.",
      paper:"tide",alt:"Im Berührpunkt stehen die Tangente und die gestrichelte Normale senkrecht. Beide Achsen sind gleich skaliert.",
      paint(shot){
        const {ctx,p}=shot;coordinateWindow(ctx,p,grid,axes);curve(shot);
        compassLines(ctx,p,grid,frame,{angle:false});
      },
      fields:[
        equation("tangent","Gleichung von T","y=x/4+1",{wrong:"Setze P in y = x/4 + b ein. Die 2 ist die Höhe bei x = 4, nicht der Achsenabschnitt."}),
        equation("normal","Gleichung von N","y=18-4x",{wrong:"Die Normale geht ebenfalls durch P. Löse 2 = −4 · 4 + b."}),
        measured("alpha","Steigungswinkel von T",frame.angle*180/Math.PI,{unit:"°",tolerance:.05,wrong:"0,25 ist der Tangens des Winkels. Bilde den Arkustangens im Gradmaß."})],
      hint:"Verwende y − 2 = m(x − 4). Den Winkel α zwischen der positiven x-Richtung und T findest du aus tan α = 1/4.",
      solution:"T hat die Gleichung y = x/4 + 1 und N die Gleichung y = −4x + 18. Beide ergeben für x = 4 die Höhe 2. Die Steigungen erfüllen (1/4) · (−4) = −1. Der Winkel ist arctan(1/4) ≈ 14,0°."}
  ]
});
