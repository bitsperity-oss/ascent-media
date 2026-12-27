import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { rowLab } from "../../shared/math/tasks/row-lab.js";
import { rowBoard } from "../../shared/math/view/gauss.js";
import { gauss,profile } from "../../shared/math/models/gauss.js";
import { label } from "../../shared/math/view/draw.js";
import { notation } from "../../shared/math/view/notation.js";

const rows=[[1,1,1,6],[1,-1,0,0],[0,1,1,4]];
const result=gauss(rows);
const lab=rowLab(rows,{paper:"meadow"});
function useWork({ctx,p}){
  const own=profile(lab.read()).echelon;
  label(ctx,own?"Deine Stufenform":"Beispiel für eine Stufenform",380,45,{color:p.ink,size:31,face:"Fraunces"});
  rowBoard(ctx,p,own?lab.read():result.rows,{leading:result.pivots,view:[40,83,680,284]});
}
function check({ctx,p,model}){
  for(const [i,s] of ["x + y + z = 6","x − y = 0","y + z = 4"].entries()){
    notation(ctx,p,model.done?["2 + 2 + 2 = 6","2 − 2 = 0","2 + 2 = 4"][i]:s,380,92+110*i,{size:49,ink:i===1?p.mark:p.ink});
  }
}
exercise({decoration:false,lead:"x + y + z = 6,   x − y = 0   und   y + z = 4",steps:[
  {tag:"Umformen",title:"Schaffe Platz unter der Diagonalen",
    question:"Wähle die Zielzeile. Zum Addieren gibst du an, mit welchem Faktor die Quelle hinzukommt. Auch negative Zahlen und Brüche sind möglich. Erzeuge eine Treppe mit Nullen unter der Diagonalen und prüfe dein Protokoll.",
    widget:lab.widget,validate:lab.validate,
    fields:[choice("reason","Warum bleibt die Lösungsmenge erhalten?",{
      right:"Die Umformungen sind umkehrbar und nehmen die rechte Seite mit.",zero:"Jede Zahl null unter der Diagonalen beweist die Gleichwertigkeit.",
      once:"Solange eine alte Lösung passt, kann keine neue hinzukommen."},"right",{wrong:"Auch nach einer verlorenen Zeile kann eine alte Lösung passen. Was sichert den Rückweg?"})],
    hint:"Zum Start kannst du II durch II − I ersetzen. Wähle als Quelle I und gib −1 ein. Dann steht in der zweiten Zeile bei y eine −2. Wie verschwindet damit die 1 darunter?",
    solution:"Ein möglicher Weg ist II ← II − I, dann III ← III + 1/2 · II. Das ergibt als letzte Zeile (0, 0, 1/2 | 1). Die hervorgehobenen Einträge deiner Matrix können andere Werte haben."},
  {tag:"Rückwärts",title:"Bei der letzten Zeile anfangen",question:"Lies unten den Wert von z ab oder teile durch seinen Koeffizienten. Setze zuerst z in Zeile II und danach y und z in Zeile I ein.",
    paint:useWork,get alt(){
      const own=profile(lab.read()).echelon;
      return (own?"Deine Stufenform. ":"Beispiel. ")+"Spalten x, y, z. "+
        (own?lab.read():result.rows).map(row=>row.slice(0,-1).join(", ")+", rechts "+row.at(-1)).join(". ");
    },
    fields:[number("z","Aus der dritten Zeile folgt z",String(result.origin[2]),{wrong:"Auch ein Bruch vor z zählt. Teile die rechte Seite durch den z-Koeffizienten."}),
      number("y","Dann y",String(result.origin[1]),{wrong:"Setze z ein und bringe den ganzen z-Term auf die rechte Seite."}),
      number("x","Schließlich x",String(result.origin[0]),{wrong:"In der ersten Ausgangsgleichung ist x = 6 − y − z."})],
    hint:"Wenn rechts 1 und links z/2 steht, musst du beide Seiten verdoppeln. Für andere Stufenformen gilt dieselbe Regel mit deinem jeweiligen Faktor.",
    solution:"Im Beispiel z/2 = 1, also z = 2. Dann folgt aus −2y − 2 = −6 zunächst −2y = −4 und y = 2. Damit x = 6 − 2 − 2 = 2."},
  {tag:"Probe",title:"Erfüllt der Punkt alles?",question:"Setze (2 | 2 | 2) in die drei ursprünglichen linken Seiten ein. Wodurch ist außerdem belegt, dass es keine zweite Lösung gibt?",
    paint:check,paper:"tide",alt:"Ursprüngliche Gleichungen. Summe sechs, Differenz null, Summe von y und z vier.",
    fields:[number("a","Zeile I ergibt",6),number("b","Zeile II ergibt",0),number("c","Zeile III ergibt",4),
      choice("unique","Eindeutigkeit",{three:"Drei Gleichungen für drei Unbekannte reichen immer aus.",test:"Die Probe gelingt für diesen Punkt.",steps:"Beim Rückwärtseinsetzen bestimmt jede Stufe genau eine weitere Unbekannte."},"steps",{wrong:"Die Probe belegt die Existenz. Was lässt keinen Spielraum für weitere Lösungen?"})],
    hint:"Kannst du z frei wählen? Bleibt beim Einsetzen für y oder x eine Wahl?",
    solution:"2+2+2 = 6, 2−2 = 0 und 2+2 = 4. Das bestätigt den Punkt. Die drei umkehrbar gewonnenen Stufen legen z, y und x nacheinander eindeutig fest."}
]});
