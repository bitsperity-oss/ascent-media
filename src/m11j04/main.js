import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { rowLab } from "../../shared/math/tasks/row-lab.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { endView } from "../../shared/math/models/plane-window.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { rowBoard } from "../../shared/math/view/gauss.js";
import { label,line } from "../../shared/math/view/draw.js";

const rows=[[1,1,1,6],[1,1,1,5]];
const lab=rowLab(rows,{test:(r,{conflict})=>{
  if(conflict<0)return "Die Bedingung ist noch nicht isoliert. Gib als Faktor −1 ein, um eine Zeile von der anderen abzuziehen.";
  if(!r[conflict][3].equals(1))return "Ein Widerspruch ist schon da. Bringe die rechte Seite noch auf 1. Bei −1 genügt der Faktor −1.";
  return null;
}});
const side=endView([1,-1,0]);
function wall({ctx,p,m,model}){
  const k=model.show?m.range(.1,2.7):0;
  const c=spaceFrame({box:[[0,4],[0,4],[0,4]],yaw:side.yaw+1.48*(1-k),pitch:.6*(1-k),view:[51,20,658,298]});
  glassPlanes(ctx,c,rows.map((row,i)=>({row,ink:i?p.other:p.mark,stroke:2.5+k*3})));
  for(const [i,t] of ["x + y + z = 6","x + y + z = 5"].entries()){
    const x=197+i*366,ink=i?p.other:p.mark;
    line(ctx,[[x-129,361],[x-76,361]],ink,5);
    label(ctx,t,x+32,361,{color:ink,size:30});
  }
}
exercise({lead:"Zum System mit x + y + z = 6 kommt die Bedingung x + y + z = 5 hinzu. Wir betrachten zuerst nur diese beiden Zeilen.",steps:[
  {tag:"Subtraktion",title:"Darf die Zeile weg?",question:"Mira sagt, nach dem Subtrahieren heben sich alle Variablen auf und wir könnten die Zeile streichen. Prüfe ihre Aussage. Erzeuge an der Tafel eine Zeile mit drei Nullen links und einer Eins rechts.",
    widget:lab.widget,validate:lab.validate,
    fields:[choice("claim","Dein Urteil",{yes:"Streichen, weil keine Variable mehr vorkommt.",new:"Die Zeile bestimmt eine Variable mit Wert 1.",no:"Behalten. Sie zeigt, dass kein Tripel beide Bedingungen erfüllt."},"no",{wrong:"Setze zum Test irgendein Tripel ein. Ändert sich die Null auf der linken Seite?"})],
    hint:"Wähle I als Ziel, II als Quelle und −1 als Faktor. Auch 6 − 5 gehört zur Rechnung.",
    solution:"I − II liefert 0x + 0y + 0z = 1. Das fordert 0 = 1. Kein einziger Punkt kann das erfüllen."},
  {tag:"Ansicht",title:"Die Farben liegen übereinander",question:"Warum sieht es aus, als hätten die Ebenen gemeinsame Punkte? Entscheide vor dem Schwenk, was die Ansicht von der Kante zeigen wird.",
    widget:reveal({paint:wall,paper:"tide",alt:"Zwei farbige Flächen im Schrägbild, beide durch dieselben Koeffizienten mit verschiedenen rechten Seiten bestimmt.",
      explain:"Die Ansicht von der Kante zeigt zwei getrennte parallele Spuren. Beim Blick von schräg oben können zwei verschiedene Punkte dasselbe Bild haben."}),
    fields:[choice("view","Kantenbild",{equal:"Nur eine Linie, weil die linken Seiten übereinstimmen.",parallel:"Zwei getrennte parallele Linien. Dieselbe Koordinatensumme soll zwei verschiedene Werte haben.",meet:"Zwei Linien mit einem Schnittpunkt, denn die Flächen überlappen sich."},"parallel",{wrong:"Ein und dieselbe Summe kann nicht 6 und 5 sein. Im Schrägbild können verschiedene Tiefen auf denselben Bildpunkt fallen."}),
      choice("extra","Kann eine dritte Gleichung den Widerspruch aufheben?",{yes:"Ja, wenn sie von beiden unabhängig ist.",no:"Nein. Jeder gemeinsame Punkt müsste schon die beiden ersten Bedingungen erfüllen."},"no",{wrong:"Eine zusätzliche Bedingung schränkt die zulässigen Punkte weiter ein."})],
    hint:"Gleiche Koeffizienten geben die gleiche Ausrichtung vor. Durch Änderung der rechten Seite verschiebt sich die Ebene parallel.",
    solution:"Die Ebenen sind parallel und verschieden. Im Schrägbild können Punkte auf demselben Sehstrahl liegen. Mit einer weiteren Gleichung bleibt die Lösungsmenge leer."},
  {tag:"Abgrenzung",title:"Wann wäre Streichen erlaubt?",question:"Ersetze die zweite Gleichung durch 2x + 2y + 2z = 12. Berechne die rechte Seite von II − 2 · I und deute die neue Zeile.",
    paint({ctx,p,model}){
      rowBoard(ctx,p,[[1,1,1,6],model.done?[0,0,0,0]:[2,2,2,12]],{view:[41,48,678,257],focus:[1]});
      label(ctx,"II ← II − 2 · I",380,351,{size:31,color:p.mark});
    },paper:"meadow",alt:"Von Zeile zwei wird zweimal die erste Zeile abgezogen.",
    fields:[number("rhs","Neue rechte Seite",0),choice("kind","Folge für diese beiden Gleichungen",{all:"Jeder Punkt des Raums passt.",single:"Jeder Punkt der ersten Ebene passt.",none:"Kein Punkt passt."},"single",{wrong:"Die erste Zeile bleibt bestehen. Sie schränkt die zulässigen Punkte nach wie vor ein."})],
    hint:"Eine Zeile 0 = 0 wäre von jedem Punkt erfüllt. Prüfe, welche andere Bedingung übrig bliebe.",
    solution:"12 − 2 · 6 = 0. Die Nullzeile 0 = 0 darf weg. Beide ursprünglichen Zeilen beschreiben hier dieselbe Ebene. Genau ihre Punkte lösen das Paar."}
]});
