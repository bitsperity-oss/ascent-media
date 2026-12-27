import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { hesseEquation } from "../../shared/math/tasks/hesse.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { spacePlane } from "../../shared/math/models/space-plane.js";
import { rationalLength } from "../../shared/math/models/rational-length.js";
import { planeFoot } from "../../shared/math/view/plane-foot.js";
import { fieldTent } from "../../shared/math/scenes/field-tent.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const E=spacePlane([2,-1,2,6]),T=planeFoot(E,[3,1,2]),tent=fieldTent(T);
exercise({decoration:false,lead:"Ein Modellzelt steht auf der Ebene E mit 2x − y + 2z = 6. Die Spitze liegt bei P(3 | 1 | 2). Gemessen wird in Metern. Die Ansicht ist so gedreht, dass der Zeltboden waagerecht erscheint.",
  steps:[
    {tag:"Maßstab",title:"Gib der Normalen Länge eins",
      question:"Bestimme die Länge von n = (2 | −1 | 2). Schreibe dann die normierte Gleichung in x, y und z. Verwende Brüche, etwa (x + 2y)/3.",
      paper:"linen",paint:({ctx,p})=>tent(ctx,p),alt:"Sechseckiges Zelt. Die Spitze steht über der Mitte der Grundfläche.",
      fields:[number("length","Länge von n",String(rationalLength(E.n)),{wrong:"Quadriere alle drei Einträge. Der mittlere Beitrag ist (−1)² = 1. Ziehe aus der Summe die Wurzel."}),
        hesseEquation("eq","Hesse-Normalform",E)],
      hint:"Die Länge von n ist die Wurzel aus 4 + 1 + 4. Teile die gesamte Gleichung durch die Länge, auch die rechte Seite.",
      solution:"|n| = √9 = 3. Die Einheitsnormale ist (2/3 | −1/3 | 2/3). Damit gilt (2x − y + 2z)/3 = 2 oder (2x − y + 2z − 6)/3 = 0."},
    {tag:"Abstand",title:"Was misst die drei?",
      question:"Eine Gruppe misst 3 m, weil sie die rechte Seite abgezogen hat. Berechne die drei Größen getrennt und finde den fehlenden Schritt.",
      widget:reveal({paper:"meadow",alt:"Zelt mit geschlossenem Stoff.",explain:"Der Stoff wird durchsichtig. Das Lot von P zur Mitte F steht senkrecht auf der Grundfläche.",
        paint({ctx,p,m,model}){const k=model.show?m.range(0,2.4):0;tent(ctx,p,{cut:k,turn:k});}}),
      fields:[number("left","2x − y + 2z bei P",9,{wrong:"Rechne 2 · 3 − 1 + 2 · 2."}),
        number("r","Rest nach Abziehen von 6",String(E.residual(T.P)),{wrong:"Ziehe vom Wert der linken Seite sechs ab."}),
        number("d","Abstand zur Ebene",Math.abs(T.d),{unit:"m",wrong:"Teile den Betrag des Rests durch die Länge der Normalen."}),
        choice("why","Warum muss man den Rest normieren?",{same:"Nur dann bleibt das Ergebnis gleich, wenn man die ganze Gleichung etwa verdoppelt.",area:"Eine Ebene hat zwei Dimensionen. Darum muss man immer halbieren.",z:"Es reicht, die z-Koordinate von P als Höhe zu nehmen."},"same",{wrong:"Verdopple versuchsweise alle vier Zahlen der Ebene. Was passiert mit dem Rest und was mit der Normalenlänge?"})],
      hint:"Ein doppelt so langer Normalenpfeil liefert einen doppelt so großen Rest, obwohl sich die Zeltspitze nicht bewegt hat.",
      solution:"Die linke Seite ergibt 6 − 1 + 4 = 9. Der Rest ist 9 − 6 = 3. Da |n| = 3 gilt, beträgt der Abstand |3|/3 = 1 m."},
    {tag:"Probe",title:"Wo steht die Zeltstange?",
      question:"Die kürzeste Stange reicht von P zum Lotfuß F. Nutze die Einheitsnormale in Richtung (2 | −1 | 2). Gib F an. Welche gerichtete Höhe hätte P bei umgekehrter Orientierung der ganzen Gleichung?",
      paper:"tide",alt:"Der Weg von P zum Fußpunkt ist die negative gerichtete Höhe mal der Einheitsnormalen.",
      paint({ctx,p,m,model}){
        if(!model.done){
          notation(ctx,p,"F = P − h ê",380,119,{size:52});
          notation(ctx,p,["ê =",frac(1,3),"· (2 | −1 | 2)"],380,266,{size:40});
        }else mathLines(ctx,p,m,[[0,"F = (7/3 | 4/3 | 4/3)"],[0,[frac(14,3),"−",frac(4,3),"+",frac(8,3),"= 6"]]]);
      },
      fields:[tripleField("F","F als x | y | z",T.solution.foot,{wrong:"Ziehe (2/3 | −1/3 | 2/3) von (3 | 1 | 2) ab. Beim mittleren Eintrag kommt ein Drittel hinzu."}),
        number("h","Gerichtete Höhe bei Gegenrichtung",-1,{unit:"m",wrong:"Die Länge bleibt gleich. Das Vorzeichen wechselt, wenn die positive Seite wechselt."})],
      hint:"Der Abstand beträgt einen Meter. Gehe genau eine Einheit entgegen der vorgegebenen Normalen. Setze das Ergebnis probeweise in E ein.",
      solution:"F = (7/3 | 4/3 | 4/3). Die Probe ergibt 14/3 − 4/3 + 8/3 = 6. Bei umgekehrter Orientierung ist die gerichtete Höhe −1 m. Der Abstand bleibt 1 m und der Fußpunkt bleibt derselbe."}
  ]});
