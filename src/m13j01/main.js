import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { keepHalf } from "../../shared/math/tasks/keep-half.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { halvingLog } from "../../shared/math/models/halving-log.js";
import { measuringBridge,bridgeValue } from "../../shared/math/scenes/measuring-bridge.js";
import { bracketLadder } from "../../shared/math/view/bracket-ladder.js";
import { label } from "../../shared/math/view/draw.js";

const f=schoolPolynomial("x²−2");
const log=halvingLog(f.exact,1,2,3);
const bridge=measuringBridge(log.brackets[0]);
const positions=["Erster Schnitt","Ein kleineres Fenster","Noch einmal näher"];
const decisions=[
  "1,5² − 2 = 1/4 ist positiv. Bei 1 ist der Wert negativ. Behalte das Intervall von 1 bis 1,5.",
  "1,25² − 2 = −7/16 ist negativ. Am rechten Rand bleibt der positive Wert 1/4. Das neue Intervall reicht von 1,25 bis 1,5.",
  "(11/8)² − 2 = (121 − 128)/64 = −7/64. Rechts bleibt f(1,5) = 1/4. Die Wurzel liegt zwischen 1,375 und 1,5."
];
function cut(step,i){
  const {before:{a,b},test}=step;
  return {tag:"Schnitt "+(i+1),title:positions[i],
    question:"Jetzt von a = "+bridgeValue(a.x)+" bis b = "+bridgeValue(b.x)+". Links ist f(a) negativ, rechts f(b) positiv. Berechne die Mitte m und f(m) exakt. Wähle auf dem Steg die Hälfte mit dem Vorzeichenwechsel oder einen genauen Treffer.",
    ...keepHalf(bridge,step),
    fields:[number("m","Mitte m",test.x,{wrong:"Addiere beide Grenzen und halbiere die Summe. Die halbe Breite allein misst nur den Weg ab a."}),
      number("y","Funktionswert f(m)",test.y,{wrong:"Quadriere die gesamte Mitte. Ziehe dann 2 ab. Ein Bruch ist erlaubt."})],
    hint:"Hat f(m) dasselbe Vorzeichen wie f(a), ersetzt m die linke Grenze. Hat es das Vorzeichen von f(b), ersetzt es die rechte. Bei f(m) = 0 bist du fertig.",
    solution:decisions[i]};
}
exercise({decoration:false,lead:"Wir suchen die positive Nullstelle von f(x) = x² − 2. Die Funktion ist stetig. Oben siehst du immer das ganze Intervall von 1 bis 2. Auf dem Steg liegt der gelbe Ausschnitt vergrößert.",
  steps:[...log.steps.map(cut),
    {tag:"Protokoll",title:"Wo würdest du jetzt stehen?",question:"Lies deine letzten beiden Grenzen ab. Gib die Mitte des verbliebenen Intervalls an. Weshalb ist die positive Nullstelle darin eindeutig bestimmt?",
      paper:"meadow",alt:"Vier geschachtelte Abschnitte im selben Maßstab. Die Breite halbiert sich jeweils. Minus und Plus an den Enden bezeichnen die Vorzeichen der Funktionswerte.",
      paint({ctx,p,model}){
        bracketLadder(ctx,p,log.brackets,{center:model.done,showBound:model.done,bottom:275});
        label(ctx,model.done?"23/16     ±     1/16":"Vorzeichen von f an beiden Rändern",380,362,{size:29,color:p.ink});
      },
      fields:[number("a","Neue linke Grenze",log.last.a.x,{wrong:"Der dritte Schnitt hat einen negativen Funktionswert. Er ersetzt den Rand mit dem gleichen Vorzeichen."}),
        number("b","Neue rechte Grenze",log.last.b.x,{wrong:"Der positive Rand aus dem ersten Schritt wurde danach nie ersetzt."}),
        number("center","Mitte nach drei Schnitten",log.last.a.x.add(log.last.b.x).div(2),{wrong:"Die letzte geprüfte Zahl ist jetzt ein Rand. Die neue Mitte liegt zwischen den verbliebenen Grenzen."}),
        choice("unique","Was sichert genau eine Nullstelle?",{small:"In einem so schmalen Intervall gibt es höchstens eine Nullstelle.",
          yes:"Stetigkeit und Vorzeichenwechsel sichern einen Treffer. Für x > 0 wächst x² streng, also gibt es höchstens einen.",
          only:"Der Vorzeichenwechsel allein sichert genau eine Nullstelle."},"yes",
          {wrong:"Trenne Existenz und Eindeutigkeit. Könnte eine stetige Kurve die Achse mehrfach schneiden?"})],
      hint:"Die neue Mitte ist noch gar nicht getestet. Der Abstand von dort zu jedem Rand ist die halbe Restbreite.",
      solution:"Die Grenzen sind 11/8 und 3/2. Die Mitte ist 23/16 = 1,4375. Der Zwischenwertsatz liefert mindestens eine Nullstelle, das strenge Wachstum höchstens eine. Der Fehler der Mitte ist höchstens 1/16, auch ohne die Dezimalstellen von √2 zu kennen."}
  ],ending:"Jeder Schnitt verkleinert die Unsicherheit um denselben Faktor. Die Zahl der richtigen Nachkommastellen wächst dabei nicht bei jedem Schnitt um eins."});
