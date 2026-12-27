import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { histRange } from "../../shared/math/tasks/hist-range.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { massView } from "../../shared/math/view/cumulative.js";
import { decimal } from "../../shared/math/view/plot.js";
import { line,box,label } from "../../shared/math/view/draw.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";

const law=binomialLaw(10,.2),tray=seedTray(2),other=binomialLaw(2,.27);
const small=massView(other,{max:.6});
function tails({ctx,p,model}){
  const half=375,w=590,left=half-w/2;
  for(const [i,k] of [2,3].entries()){
    const y=95+i*162,mass=law.from(k).number();
    label(ctx,"P(X ≥ "+k+")",left,y-39,{size:31,color:p.ink,align:"left"});
    box(ctx,left,y,w,52,p.grid,5);
    for(let j=10;j>=k;j--){
      const x=left+law.from(j+1).number()*w;
      box(ctx,x,y,w*law.groups[j].mass.number(),52,j===2?p.mark:p.other);
    }
    if(model.done)label(ctx,decimal(mass,5),left+w,y-39,{color:p.ink,size:30,align:"right"});
  }
  line(ctx,[[half,65],[half,334]],p.ink,3,[4,6]);
  label(ctx,"0,5",half,357,{color:p.ink,size:25});
  label(ctx,"0",left,357,{color:p.ink,size:25});
  label(ctx,"1",left+w,357,{color:p.ink,size:25});
}
exercise({lead:"Zehn Samen keimen unabhängig mit p = 0,2. X zählt die Keimlinge.",steps:[
  {tag:"Vorhersage",title:"Die letzte mögliche Grenze",question:"Gesucht ist das größte ganze k mit P(X ≥ k) ≥ 0,5. Setze den Griff. Welche Säulen musst du zusammen betrachten?",
    widget:histRange(law,{low:{key:"start",label:"Grenze k",start:6},paper:"meadow",
      alt:"Die höchsten Säulen liegen bei 1 und 2 mit ungefähr 0,27 und 0,30. Wähle den Beginn des rechten Bereichs."}),
    fields:[choice("side","Maßgeblich ist …",{one:"die Höhe der Säule k.",more:"die Fläche aller Säulen rechts von k, ohne k.",all:"die Fläche ab k, einschließlich der Säule k."},"all",{wrong:"Das Gleichheitszeichen schließt den Grenzwert ein. Größere Trefferzahlen zählen ebenfalls."})],
    validate:({start=6})=>start>2?"Deine Säulen tragen zusammen weniger als die Hälfte. Verschiebe die Grenze nach links.":start<2?"Es bleibt noch eine größere Grenze möglich. Vergleiche mit der nächsten Säule.":null,
    hint:"Die gesamte Fläche ist 1. Lass links so viel wie möglich weg, ohne rechts unter die Hälfte zu fallen.",
    solution:"Die Markierung beginnt bei 2. Die Skizze gibt einen guten Anhaltspunkt. Jetzt brauchen wir einen Nachweis."},
  {tag:"Nachweis",title:"Weshalb genügen zwei Rechnungen?",question:"Berechne die beiden Chancen auf mindestens drei Dezimalstellen. Die zusätzliche Fläche im oberen Streifen gehört zu genau zwei Keimlingen.",
    paint:tails,paper:"tide",alt:"Zwei Streifen für die Chancen ab 2 und ab 3. Nur der erste reicht über die Hälfte.",
    fields:[number("two","P(X ≥ 2)",law.from(2).number(),{tolerance:.0005,wrong:"Ziehe von 1 die Chance für 0 oder 1 ab. Die Zwei bleibt erhalten."}),
      number("three","P(X ≥ 3)",law.from(3).number(),{tolerance:.0005,wrong:"Jetzt fällt zusätzlich die Chance für genau zwei weg. Für die zwei Plätze gibt es 45 Paare."}),
      choice("next","Was schließt jedes größere k aus?",{mean:"Größere Werte liegen über dem Mittelwert.",nested:"Für k ≥ 3 ist jede zulässige Folge schon bei X ≥ 3 mitgezählt.",max:"Bei k = 2 ist die Säule am höchsten."},"nested",{wrong:"Vergleiche die Mengen von Folgen, die mindestens drei, vier oder fünf Keimlinge zeigen."})],
    hint:"P(X=0) = 0,8¹⁰ und P(X=1) = 10 · 0,2 · 0,8⁹. Für P(X=2) nutze 45 · 0,2² · 0,8⁸.",
    solution:"1 − 0,8¹⁰ − 10 · 0,2 · 0,8⁹ ≈ 0,62419. Nach Abzug von P(X=2) ≈ 0,30199 bleiben 0,32220. Jede weitere Verschärfung kann die Chance nur verkleinern. Somit ist 2 maximal."},
  {tag:"Gegenprobe",title:"Genügt Runden?",question:"Zwei neue Samen keimen unabhängig mit p = 0,27. Ihr Mittelwert 0,54 rundet sich auf 1. Berechne die Chance, dass mindestens einer keimt. Welches größte k erfüllt die alte Bedingung?",
    paper:"linen",alt:"Zwei Samen in einer Anzuchtschale. Gesucht ist die Chance auf mindestens einen Keimling.",
    paint({ctx,p,model}){
      if(model.done){small.paint(ctx,p,{pick:k=>k>=1,title:"Mindestens einer",step:.2});return;}
      tray(ctx,380,168,370,[0,0],{known:0});
      label(ctx,"2 · 0,27 = 0,54",380,320,{size:36,color:p.ink});
    },
    fields:[number("one","Chance ab 1, exakt",String(other.from(1)),{wrong:"Beide bleiben mit Chance 0,73² ungekeimt."}),
      number("k","Größtes k",0,{wrong:"Falls selbst ein einziger Keimling zu viel verlangt ist, bleibt noch die garantierte Untergrenze."})],
    hint:"Der Fall X ≥ 0 umfasst jede mögliche Reihe.",
    solution:"1 − 0,73² = 0,4671 < 0,5. Nur die Untergrenze 0 erreicht unter den nichtnegativen Grenzen mindestens die Hälfte. Der gerundete Erwartungswert 1 wäre falsch."}
]});
