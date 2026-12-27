import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { lineFamily } from "../../shared/math/tasks/line-family.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { path3 } from "../../shared/math/view/line-window.js";
import { gauss } from "../../shared/math/models/gauss.js";
import { rowBoard } from "../../shared/math/view/gauss.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { notation } from "../../shared/math/view/notation.js";

const rows=[[1,1,0,4],[0,1,1,5],[1,0,-1,-1]],solved=gauss(rows);
const line=spaceLine(solved.origin,solved.basis[0]);
function picture({ctx,p,m,model}){
  if(!model.show){rowBoard(ctx,p,rows);return;}
  const t=m.range(0,1);
  rowBoard(ctx,p,rows,{view:[42,10,676,270],focus:[0,1]});
  notation(ctx,p,t<1?"I − II":"(x + y) − (y + z) = 4 − 5",380,338,{size:35});
}
const modes={point:"Genau ein Punkt",line:"Eine ganze Gerade",empty:"Keine Lösung"};
shortTest({lead:"x + y = 4,    y + z = 5,    x − z = −1",
  steps:[{title:"Wie viel legt die dritte Zeile fest?",question:"Entscheide über die Lösungsmenge. Wähle die Zeilenrechnung, die deine Beurteilung erklärt.",
    widget:reveal({paint:picture,paper:"tide",alt:"Erweiterte Matrix der drei Bedingungen.",
      explain:"Ziehe y + z = 5 von x + y = 4 ab. Dadurch fällt y weg."}),
    fields:[choice("op","Welche Rechnung ergibt links genau x − z?",{plus:"I + II",minus:"I − II",reverse:"II − I"},"minus",{wrong:"Prüfe auch das Vorzeichen von x. Es muss in der neuen Zeile positiv sein."}),
      choice("set","Schnitt",modes,"line",{wrong:"Zähle unabhängige Bedingungen und achte darauf, ob der Unterschied rechts stimmt."}),
    ],
    hint:"Was bleibt beim Subtrahieren der ersten zwei Zeilen?",
    solution:"I − II ergibt x − z = −1. Die dritte Bedingung bringt keine neue Einschränkung. Die ersten beiden sind unabhängig. Der Schnitt ist eine Gerade."},
  {tag:"Alle Punkte",title:"Gib die ganze Gerade an",question:"Trage drei lineare Terme in einem reellen Parameter t ein, getrennt durch |. Wähle selbst, wie du die Gerade durchläufst.",
    paper:"linen",alt:"Drei Ebenen und ihre gemeinsame Gerade. Jeder Punkt der Geraden erfüllt alle Bedingungen.",
    paint({ctx,p}){
      const c=spaceFrame({box:[[-1,6],[-1,6],[-1,6]],yaw:2.26,pitch:.32,view:[40,18,680,364]});
      glassPlanes(ctx,c,rows.map((row,i)=>({row,ink:[p.mark,p.other,"#78639d"][i]})));
      path3(ctx,c,lineWindow(line,c.box),p.ink);
    },
    fields:[lineFamily("path","Alle Lösungen (x | y | z) für t ∈ ℝ",line,{start:"Prüfe bei t = 0 sowohl x + y = 4 als auch y + z = 5."})],
    hint:"Setze eine Koordinate, zum Beispiel y, gleich t.",
    solution:"I − II ergibt x − z = −1. Die dritte Bedingung bringt keine neue Einschränkung. Bei y = t folgen x = 4 − t und z = 5 − t. Jedes (4 − t | t | 5 − t) passt, und umgekehrt erhältst du so jeden Punkt des Schnitts."}]},
  {title:"Eine andere Kombination",question:"Jetzt gilt I  x − 2y = 1, II  y + z = 4, III  x + 2z = 7. Welche Zahl k entfernt in I + k · II das y? Gib die neue rechte Seite an und beurteile das ganze System.",
    paper:"meadow",paint:({ctx,p})=>rowBoard(ctx,p,[[1,-2,0,1],[0,1,1,4],[1,0,2,7]]),
    alt:"Die drei Zeilen mit rechten Seiten 1, 4 und 7.",
    fields:[number("k","Faktor k",2,{wrong:"Löse −2 + k · 1 = 0."}),
      number("right","Rechte Seite von I + k · II",9,{wrong:"Multipliziere auch die 4 mit dem Faktor k."}),
      choice("set","Schnitt",modes,"empty",{wrong:"Vergleiche die entstehende Gleichung mit III. Muss derselbe Ausdruck zwei verschiedene Zahlen ergeben?"})],
    hint:"Sobald links x + 2z steht, vergleiche die beiden rechten Seiten.",
    solution:"−2 + k = 0 erzwingt k = 2. Die ersten beiden Zeilen verlangen x + 2z = 1 + 2 · 4 = 9. III verlangt 7. Die Differenz führt zum Widerspruch 0 = 2. Es gibt keinen gemeinsamen Punkt."});
