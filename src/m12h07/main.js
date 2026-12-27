import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { rowLab } from "../../shared/math/tasks/row-lab.js";
import { lineFamily } from "../../shared/math/tasks/line-family.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { gauss } from "../../shared/math/models/gauss.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { endView } from "../../shared/math/models/plane-window.js";
import { label,dot } from "../../shared/math/view/draw.js";
import { float3 } from "../../shared/math/models/triple.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { path3 } from "../../shared/math/view/line-window.js";
import { rowBoard } from "../../shared/math/view/gauss.js";
import { notation } from "../../shared/math/view/notation.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { group } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const rows=[[1,1,0,3],[0,1,1,4],[1,2,1,7]],solve=gauss(rows);
const g=spaceLine(solve.origin,solve.basis[0]),lab=rowLab(rows,{paper:"meadow"});
function plot({ctx,p,m,model},wrong=false){
  const k=model.show?m.range(.1,2.4):0;
  const end=endView([1,-1,1]);
  const c=spaceFrame({box:[[-1,5],[-1,5],[-1,5]],yaw:1.75+(end.yaw-1.75)*k,
    pitch:.35+(end.pitch-.35)*k,view:[40,20,680,304],target:[2-k,2,2],
    unit:model.show?41+127*m.range(1.7,3.15):41});
  ctx.save();
  ctx.beginPath();ctx.rect(13,9,734,316);ctx.clip();
  glassPlanes(ctx,c,rows.map((row,i)=>({row:i===2&&wrong?[1,2,1,8]:row,ink:[p.mark,p.other,"#784f83"][i],
    dash:i===2?[8,7]:[],alpha:.24,stroke:2.4+1.6*k})),{shine:true});
  group(ctx,{opacity:k},()=>{
    path3(ctx,c,lineWindow(g,c.box),p.ink,{width:5});
    dot(ctx,...c.project(float3(g.point(2))),9,p.ink,p.paper,2.4);
  });
  ctx.restore();
  group(ctx,{opacity:k},()=>{
    label(ctx,"Blick entlang der Schnittgeraden von I und II",380,363,{size:25,color:p.ink});
  });
}
const kind={single:"Genau ein Punkt",line:"Eine ganze Gerade",empty:"Keine Lösung"};
exercise({decoration:false,lead:"I   x + y = 3,    II   y + z = 4,    III   x + 2y + z = 7. Eine Mitschülerin meint, drei Ebenen im Raum müssten sich in genau einem Punkt treffen.",
  steps:[
    {tag:"Vermutung",title:"Entscheide vor der Rechnung",question:"Was bringen diese drei Bedingungen zusammen? Prüfe die Vermutung an den Koeffizienten und an den rechten Seiten.",
      paper:"linen",paint:({ctx,p})=>rowBoard(ctx,p,rows),alt:"Erweiterte Matrix mit den drei Gleichungen in der Reihenfolge x, y, z und rechte Seite.",
      fields:[choice("set","Schnittmenge",kind,"line",{wrong:"Addiere I und II. Schränkt III die Lösungen dieser beiden Gleichungen weiter ein?"}),
        choice("why","Welche Begründung trägt?",{count:"Drei Unbekannte und drei Gleichungen garantieren Eindeutigkeit.",same:"Die ersten zwei Gleichungen sind unabhängig. Ihre Summe ergibt III, einschließlich der rechten Seite.",zero:"Weil in Zeile I eine Null steht, kann das System nicht lösbar sein."},"same",
          {wrong:"Eine einzelne fehlende Koordinate bedeutet nur, dass diese Zeile sie nicht festlegt. Vergleiche die ganze dritte Zeile mit der Summe."})],
      hint:"Die Koeffizienten vor x in I und II sind eins und null. Bei z ist es umgekehrt. Prüfe nun die Summe aller vier Spalten.",
      solution:"I und II haben nicht proportionale Normalen und schneiden sich in einer Geraden. Wer beide Gleichungen erfüllt, erfüllt bereits ihre Summe III. Der dritte Schnitt nimmt keinen Punkt weg."},
    {tag:"Zeilen",title:"Mache die Abhängigkeit sichtbar",question:"Erzeuge eine Stufenform. Für den kürzesten Weg ziehst du zweimal eine andere Zeile von III ab. Gib zusätzlich an, was die Kombination I + II − III rechts ergibt.",
      widget:lab.widget,validate:lab.validate,
      fields:[number("rhs","Rechts bei I + II − III",0,{wrong:"Addiere 3 und 4. Ziehe anschließend die 7 ab."}),
        choice("zero","Wofür steht die Nullzeile?",{a:"Für eine neue Forderung x = y = z = 0.",b:"Für 0 = 0. Die Bedingung ist schon erfüllt.",c:"Für einen Widerspruch."},"b",{wrong:"Die Einträge stehen jeweils vor den Variablen. Multipliziere sie gedanklich aus."})],
      hint:"Ersetze III zunächst durch III − I. Vergleiche das Ergebnis mit II. Bei einer Addition mit Faktor −1 wird subtrahiert.",
      solution:"III − I ist (0, 1, 1 | 4), also II. Ziehst du II ab, bleibt null. Umgekehrt ist I + II − III ebenfalls die Nullzeile. Zwei Bedingungen bleiben bestehen."},
    {tag:"Alle Punkte",title:"Rekonstruiere den ganzen Schnitt",question:"Gib die Lösungsgerade mit drei linearen Termen in t an. Wähle eine Koordinate frei. Prüfe zusätzlich den Punkt auf der Geraden mit y = −1.",
      widget:reveal({paper:"tide",paint:f=>plot(f),alt:"Die drei Ebenen als räumliche Ausschnitte.",
        explain:"Die Schnittgerade der ersten beiden Ebenen liegt auch in der gestrichelt umrandeten Ebene III."}),
      fields:[lineFamily("all","Lösungen (x | y | z) für t ∈ ℝ",g,{start:"Prüfe für t = 0, ob x + y = 3 und y + z = 4 gelten.",
        direction:"Alle Startwerte passen. Bei einer Zunahme von y müssen x und z jeweils um genau denselben Betrag fallen."}),
        tripleField("point","Punkt mit y = −1",[4,-1,5],{wrong:"Setze −1 für y in I und II ein. Subtrahierst du eine negative Zahl, erhöhst du das Ergebnis."})],
      hint:"Setze zum Beispiel y = t. Löse I nach x und II nach z auf. Die dritte Bedingung kannst du als Kontrolle nutzen.",
      solution:"Für jedes reelle t ist (3 − t | t | 4 − t) eine Lösung, denn 3 − t + 2t + 4 − t ist stets 7. Jede Lösung entsteht so mit t = y. Für y = −1 folgt (4 | −1 | 5)."},
    {tag:"Gegenfall",title:"Nur die letzte Zahl ändert sich",question:"Ersetze III durch x + 2y + z = 8. I und II bleiben. Berechne die rechte Seite von III − I − II und entscheide neu.",
      widget:reveal({paper:"linen",paint:f=>plot(f,true),alt:"Die dritte Ebene ist parallel verschoben.",
        explain:"Die alte Schnittgerade von I und II bleibt vollständig außerhalb der dritten Ebene."}),
      fields:[number("last","Rechte Seite von III − I − II",1,{wrong:"Rechne in der angegebenen Reihenfolge 8 − 3 − 4."}),
        choice("set","Neuer Schnitt",kind,"empty",{wrong:"Kann derselbe Ausdruck gleichzeitig 7 und 8 ergeben?"})],
      hint:"Die Koeffizienten bleiben unverändert. Links entsteht also weiterhin null.",
      solution:"Es bleibt 0 = 1. Kein Punkt erfüllt diese Bedingung. Die alte Schnittgerade liegt parallel zur neuen Ebene III und außerhalb von ihr."}
  ]});
