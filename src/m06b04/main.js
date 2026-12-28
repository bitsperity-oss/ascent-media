import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { equalParts } from "../../shared/math/models/equal-parts.js";
import { pondRope } from "../../shared/math/scenes/pond-rope.js";

const point=equalParts(7,4);
const {left,right,max,show}=pondRope(point.parts);
const place=(start,from)=>pointer({
  left,right,max,start,key:"at",paper:"tide",label:"Ring am Seil",
  describe:n=>n===0?"Ring am Anfang":n===1?"Ring einen Schritt ab Null":"Ring "+n+" Schritte ab Null",
  alt:"Von 0 über 1 nach 2, jeweils vier gleich lange Schritte."+(from?" Der kleine weiße Ring liegt bei sieben Vierteln.":""),
  paint({ctx,p,model}){
    const text=model.done?(from?"5/4 = 1 + 1/4":"7/4 = 1 + 3/4"):from?"ein halbes Ganzes zurück":"Ziel bei 7/4";
    show(ctx,p,{pos:model.pos,from,text});
  }
});
exercise({decoration:false,steps:[
  {title:"Knoten zwischen den Pfählen",tag:"Teilen",
    question:"Vom ersten Pfahl bei 0 bis zum zweiten bei 1 liegt ein Ganzes. Für Viertel brauchst du vier gleich lange Schritte. Wie viele zusätzliche Markierungen gehören zwischen diese beiden Pfähle?",
    widget:reveal({paper:"tide",duration:3.5,
      alt:"Drei Pfähle mit den Werten 0, 1 und 2 stehen in gleichen Abständen.",
      explain:"Drei Markierungen teilen den Weg von 0 bis 1 in vier gleiche Strecken. Rechts wiederholt sich das Muster.",
      paint({ctx,p,m,model}){
        show(ctx,p,{t:m.t,text:model.show?"Vier gleich lange Schritte":"Von 0 bis 1",
          notches:i=>model.show?m.stagger(i-1,.38,.2,.4):0});
      }}),
    fields:[number("marks","Markierungen zwischen 0 und 1",point.parts-1,
      {wrong:v=>v==="4"?"Der vierte Schritt endet am Pfahl. Dort brauchst du keine neue Markierung.":"Mit einer Marke in der Mitte entstehen bereits zwei Abschnitte. Wie geht es weiter?"})],
    hint:"Zeichne vier kurze Striche direkt hintereinander. Zähle die Stellen, an denen sie aneinanderstoßen.",
    solution:"Drei zusätzliche Markierungen genügen. Die vier Strecken dazwischen sind je ein Viertel lang. Beim Zählen der Schritte ist der Start noch kein Schritt."},
  {title:"Der siebte Schritt",tag:"Über eins",
    question:"Setze den goldenen Ring auf 7/4. Schreibe denselben Ort als gemischte Zahl. Wie viele ganze Einheiten und wie viele Viertel bleiben danach übrig?",
    widget:place(0),
    fields:[number("whole","Ganze Einheiten",point.full,{wrong:"Immer vier Schritte gehören zu einem Ganzen. Wie oft passt eine volle Vierergruppe in sieben?"}),
      number("left","Übrige Viertel",point.left,{wrong:"Ziehe die Schritte für das ganze Stück von sieben ab."})],
    validate:({at},r)=>{if(r.last.pending===-1&&at!==point.count)return "Die beiden Zahlen stimmen. Setze den Ring noch drei Viertelschritte rechts von der Eins."},
    hint:"Nach vier Vierteln erreichst du die 1. Gehe in derselben Richtung weiter.",
    solution:"7/4 liegt drei Viertelschritte rechts von 1. Das sind 1 + 3/4. Die gemischte Zahl schreibt man kurz als 1 ¾. Beide Namen gehören zum selben Ort."},
  {title:"Gegen die Zählrichtung",tag:"Zurück",
    question:"Starte bei 7/4 und gehe ein halbes Ganzes zurück. Verschiebe den Ring und gib den neuen Ort als Bruch an. In welcher Richtung werden die Zahlen auf diesem Seil kleiner?",
    widget:place(point.count,point.count),
    fields:[choice("direction","Richtung",{r:"Nach rechts",l:"Nach links"},"l",
      {wrong:"Vergleiche die Zahlen an zwei benachbarten Pfählen."}),
      number("result","Neuer Ort",point.at(5).toString(),{placeholder:"□/□",wrong:"Eine Hälfte besteht aus zwei Vierteln. Zähle von sieben zwei Schritte zurück."})],
    validate:({at},r)=>{if(r.last.pending===-1&&at!==5)return "Zahl und Richtung passen. Verschiebe auch den Ring an den berechneten Ort."},
    hint:"Die Hälfte des Abstands zwischen zwei Pfählen entspricht zwei der kleinen Schritte.",
    solution:"Nach links werden die Zahlen kleiner. Zwei Schritte von 7/4 zurück führen über 6/4 zu 5/4, also zu 1 ¼. Der Punkt liegt noch rechts von der Eins."}
],ending:"Die Strecke von null bis eins bestimmt, wie groß ein Schritt ist. Du kannst dieselbe Einteilung über die Eins hinaus fortsetzen."});
