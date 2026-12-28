import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { parallelSheet } from "../../shared/math/tasks/parallel-sheet.js";
import { pairedPonds } from "../../shared/math/scenes/paired-ponds.js";
import { filling,orbitOfRule } from "../../shared/math/models/iteration.js";
import { plane } from "../../shared/math/models/plane.js";
import { series,chart } from "../../shared/math/view/chart.js";
import { label,line } from "../../shared/math/view/draw.js";
import { notation,parens,frac } from "../../shared/math/view/notation.js";

const models=[filling(100,.1),filling(100,.5,{logistic:true})];
const ponds=pairedPonds(...models.map(f=>{
  const days=orbitOfRule(f.next,20,5);return {value:n=>days[n]};
}),100);
const dual=parallelSheet({n:5,
 columns:[
   {name:"Lücke",initial:20,expected:"0.9x+10",wrong:"Spalte B muss den bisherigen Bestand behalten und ein Zehntel der noch freien Fläche ergänzen. Ein gleichbleibender Summand 8 reicht nur am ersten Tag."},
   {name:"Produkt",initial:20,expected:"x+0,5x(1-x/100)",wrong:"Spalte C braucht die halbe bisherige Fläche mal freien Anteil als Zuwachs. Addiere diesen zum bisherigen Bestand."}
 ],
 mark:"Markiere links den ersten Tag mit verschiedenen Flächen",marked:i=>i===2,
 wrongRow:"Beginne mit dem ersten Tag nach dem Start. Wo unterscheiden sich beide Vorhersagen zum ersten Mal?"});
exercise({decoration:false,
 lead:"Zwei Teiche mit je 100 m² starten an Tag 0 mit 20 m² Grün. Der tägliche Zuwachs ist in A ein Zehntel der freien Fläche. In B ist es die Hälfte der grünen Fläche mal freier Anteil.",
 steps:[
 {tag:"Erster Tag",title:"Eine Messung für zwei Modelle",question:"Berechne für den ersten Tag den Zuwachs beider Teiche und den neuen Stand. Genügt eine Beobachtung von 28 m² am ersten Tag, um die Regel zu erkennen?",
   paper:"tide",alt:"Zwei gleich große Teiche. Beide sind zu Beginn zu einem Fünftel grün.",
   paint({ctx,p,model}){ponds(ctx,p,model.done?1:0);},
   fields:[
     number("a","Zuwachs in A",8,{unit:"m²",wrong:"Von 100 m² sind noch 80 m² frei. Nimm davon ein Zehntel."}),
     number("b","Zuwachs in B",8,{unit:"m²",wrong:"Die Hälfte von zwanzig ist zehn. Multipliziere mit dem freien Anteil 80/100."}),
     number("total","Stand in A nach Tag 1",28,{unit:"m²",wrong:"Behalte den alten Bestand und addiere den Zuwachs."}),
     choice("same","Ist die Regel damit bestimmt?",{yes:"Ja, die erste Messung legt die ganze Folge fest.",no:"Nein. Beide Regeln können hier zugleich passen."},"no",{wrong:"Setze bei beiden Regeln dieselbe Anfangsfläche ein."})],
   hint:"Der freie Anteil ist 1 − 20/100. Vergleiche 0,1 · 80 mit 0,5 · 20 · 0,8.",
   solution:"Beide Zuwächse sind 8 m², beide neuen Stände 28 m². Eine einzelne Übereinstimmung legt die Rechenvorschrift für die Zukunft nicht fest."},
 {tag:"Fortführen",title:"Führe beide Vorhersagen fort",question:"Teich A steht in Spalte B, Teich B in Spalte C. Beginne mit = und nutze jeweils den vorigen Stand B2 oder C2. Schreibe * für Mal und / für Geteilt. Fülle bis Tag 5 aus, markiere links den ersten unterschiedlichen Tag und gib beide Stände dieses Tages an. Die Tabelle zeigt m² auf zwei Stellen gerundet und rechnet ungerundet weiter.",
  ...dual,fields:[
    number("first","Lückenmodell am markierten Tag","35.2",{unit:"m²",wrong:"Gehe vom gemeinsamen Stand 28 aus. Die Lücke beträgt jetzt 72."}),
    number("second","Produktmodell am markierten Tag","38.08",{unit:"m²",wrong:"Rechne 28 + 0,5 · 28 · 0,72."})],
  hint:"In B3 addierst du zu B2 den Term 0,1*(100-B2). In C3 kommt zu C2 der Term 0,5*C2*(1-C2/100) hinzu.",
  solution:"=B2+0,1*(100-B2) und =C2+0,5*C2*(1-C2/100) liefern am zweiten Tag 35,20 und 38,08 m². Die Messung an diesem Tag könnte die Vorhersagen unterscheiden. Ihre Differenz ist 2,88 m²."},
 {tag:"Messung",title:"Was könnte eine Messung entscheiden?",question:"Am zweiten Tag werden 38,0 m² gemeldet. Die festgelegte Messtoleranz ist ±0,2 m². Welches Modell passt zu dieser Messung? Welche Aussage bleibt offen?",
   paper:"linen",alt:"Die Kurven verbinden nur die Tagesstände. Beide starten bei 20 und treffen sich bei 28. Am zweiten Tag liegen sie bei 35,2 und 38,08.",
   paint({ctx,p}){
     const g=plane([0,5],[0,80],[62,56,507,275]);
     chart(ctx,p,g,{yTitle:"Fläche in m²",xTitle:"Tag",dy:20});
     for(const [i,f] of models.entries()){
       const v=orbitOfRule(f.next,20,5);
       const ink=i?p.other:p.mark;
       series(ctx,p,g,v.map((q,j)=>[j,q]),{ink,dash:i?[8,7]:[],r:i?4:8});
       label(ctx,i?"Produkt":"Lücke",648,g.y(v[5]),{size:25,color:ink});
     }
     line(ctx,[g.point(2,0),g.point(2,38)],p.ink,2.4,[4,5]);
   },
   fields:[
     number("diff","Abstand der Vorhersagen","2.88",{unit:"m²",wrong:"Subtrahiere die kleinere von der größeren Vorhersage."}),
     choice("test","Prüfung",{a:"Nur die Lückenregel liegt im Messintervall.",b:"Nur das Produktmodell liegt darin. Weitere Messungen könnten es ebenfalls widerlegen.",c:"Das Produktmodell ist für immer bewiesen."},"b",{wrong:"Das Messintervall reicht von 37,8 bis 38,2. Prüfe jede Vorhersage einzeln."})],
   hint:"Vergleiche bei beiden Modellen den Betrag der Differenz zu 38,0 mit 0,2.",
   solution:"38,08 − 35,20 = 2,88. Die Abweichungen zur Messung sind 0,08 und 2,80 m². Nur das Produktmodell passt zur Toleranz. Andere Daten oder andere Regeln können das Urteil ändern."},
 {tag:"Leerer Start",title:"Ein Teich ohne jedes Grün",question:"Stelle dir einen neuen Start mit null grünen Quadratmetern vor. Berechne beide nächsten Stände. Bei welchen Beständen zwischen 0 und 100 einschließlich der Ränder bleibt der Stand im Produktmodell unverändert? Trenne mehrere Werte durch ein Semikolon.",
   paper:"meadow",alt:"Die Zuwächse lauten 0,1 mal (100 minus x) und 0,5 mal x mal (1 minus x durch 100).",
   paint({ctx,p}){
     notation(ctx,p,["0,1",parens("100 − x")],380,103,{size:45,ink:p.mark});
     notation(ctx,p,["0,5x",parens(["1 −",frac("x",100)])],380,278,{size:45,ink:p.other});
   },
   fields:[
     number("bareA","Lückenmodell nach einem Tag",10,{unit:"m²",wrong:"Bei Start null ist die ganze Fläche frei."}),
     number("bareB","Produktmodell nach einem Tag",0,{unit:"m²",wrong:"Einer der Faktoren im Produkt ist null."}),
     solutionSet("fixed","Feste Stände des Produktmodells",[0,100],{wrong:"Der Zuwachs muss null sein. Prüfe, wann jeweils einer der Faktoren verschwindet."})],
   hint:"Unterscheide den neuen Stand vom Zuwachs. Ein Fixpunkt liegt genau dann vor, wenn kein Zuwachs entsteht.",
   solution:"A wächst sofort auf 10 m². B bleibt leer. Im Produktmodell ist der Zuwachs bei 0 und 100 null. Dazwischen sind beide Faktoren positiv."}],
 ending:"Mit der Frage nach einem leeren Teich legst du eine Modellannahme offen. Muss schon etwas da sein, damit etwas dazukommt?"});
