import { exercise } from "../../shared/math/tasks/exercise.js";
import { collection } from "../../shared/math/tasks/collection.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { windows,verge } from "../../shared/math/scenes/verge.js";
import { statistics } from "../../shared/math/models/chance.js";

const field=verge();
const counts=windows.map(v=>v.count);
const edge=statistics(counts.slice(0,2)).mean,all=statistics(counts).mean;
function pick(){
  return collection({items:[0,1,2,3],label:"Vier gleich große Felder",paper:"meadow",
    position:i=>{const {x,y,w,h}=windows[i];return {x:x+w/2,y:y+h/2,w,h};},
    name:i=>"Feld "+windows[i].id+(i<2?" am Weg":" am Hang"),
    summary:ids=>ids.length?"Gewählt   "+ids.map(v=>windows[v].id).join(", "):"Kein Feld gewählt",
    paint({ctx,model}){field(ctx,{grid:1,titles:1,chosen:model.selected,numbers:true});}});
}
exercise({decoration:false,
  lead:"Unsere Modellwiese besteht aus vier gleich großen Feldern A bis D. Im Bild stehen die Blütenzahlen. Der Weg verläuft am oberen Rand, der Hang liegt unten.",
  steps:[
    {title:"Den ersten Rundgang nachstellen",tag:"Auswahl",widget:pick(),
      question:"Markiere genau die beiden Felder, die direkt am Weg liegen. Berechne die durchschnittliche Blütenzahl pro Feld für den Wegrand und für die ganze Wiese.",
      validate:({picked=[]})=>picked.length===2&&picked.includes(0)&&picked.includes(1)?null:"Nur die beiden Felder mit einer Kante am oberen Weg gehören zum ersten Rundgang.",
      fields:[number("edge","Mittel am Weg",edge,{wrong:"Addiere 8 und 9 und teile durch die Zahl der Felder am Weg."}),
        number("all","Mittel über alle vier",all,{wrong:"Nimm auch die beiden kleinen Zahlen am Hang dazu. Jetzt gibt es vier gleich große Felder."}),
        choice("cause","Weshalb ist die Schätzung vom Weg zu hoch?",{place:"Die Auswahl schließt beide blütenarmen Hangfelder aus.",divide:"Bei zwei Feldern ist ein Mittel grundsätzlich größer als bei vier.",round:"Die halbe Blüte entsteht durch ungenaues Zählen."},"place",{wrong:"Auch zwei Felder am Hang wären eine kleine Stichprobe. In welche Richtung ginge dort der Fehler?"})],
      hint:"Die Tafel zeigt A mit 8, B mit 9, C mit 2 und D mit 1. Vergleiche (A + B)/2 mit (A + B + C + D)/4.",
      solution:"Am Weg ergeben (8 + 9)/2 = 8,5 Blüten pro Feld, über alle vier (8 + 9 + 2 + 1)/4 = 5. Die Auswahl nach Erreichbarkeit überschätzt das Mittel um 3,5. Auch zehn Wiederholungen in A und B lassen den Hang aus."},
    {title:"Zwei Lose statt des Rundgangs",tag:"Prüfplan",widget:pick(),
      question:"In jeder Hälfte wird je ein Feld gleich wahrscheinlich und unabhängig ausgelost. Markiere ein mögliches Paar. Gib das kleinste und größte mögliche Mittel der beiden gewählten Felder an.",
      validate:({picked=[]})=>picked.length===2&&picked.some(i=>i<2)&&picked.some(i=>i>=2)?null:"Wähle ein Feld vom Weg und eines vom Hang.",
      fields:[number("lo","Kleinstes Mittel",4.5,{wrong:"Nimm aus jeder Hälfte den kleineren Wert."}),
        number("hi","Größtes Mittel",5.5,{wrong:"Nimm aus jeder Hälfte den größeren Wert."}),
        choice("plan","Was leistet dieser Plan?",{certain:"Jede einzelne Ziehung trifft das wahre Mittel genau.",fair:"Jede Hälfte zählt wie in der Wiese zur Hälfte. Die einzelne Schätzung kann trotzdem abweichen.",poor:"Für einen fairen Vergleich müssen immer die größten Felder gewählt werden."},"fair",{wrong:"Prüfe, ob die kleinste und die größte Schätzung übereinstimmen."})],
      hint:"Es gibt vier gleich wahrscheinliche Paare. Kombiniere A oder B mit C oder D.",
      solution:"AC ergibt 5, AD ergibt 4,5, BC ergibt 5,5 und BD ergibt 5. Im Mittel der vier Möglichkeiten erhalten wir 5. Ein einzelnes Paar darf davon abweichen. Bei ungleichen Flächenanteilen müssten die Hälften entsprechend gewichtet werden."}
  ]
});
