import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { twoTrials } from "../../shared/math/models/distribution.js";
import { seedLaw } from "../../shared/math/scenes/germination.js";
const trials=twoTrials(.8),diagram=seedLaw(trials);
const feedback=[
  "Kein Samen keimt. Multipliziere beide Gegenwahrscheinlichkeiten und rechne in Prozent um.",
  "Beachte beide Plätze. Nur links und nur rechts liefern je einen Beitrag.",
  "Beide müssen keimen. Multipliziere die Keimchancen."
];
exercise({decoration:false,
  lead:"Im Modell keimt jeder der beiden Samen bis zum siebten Tag mit 80 % Wahrscheinlichkeit, unabhängig vom anderen. X zählt die Keimlinge.",
  steps:[
    {tag:"Verteilung",title:"Drei Säulen für vier Pfade",question:"Gib alle Wahrscheinlichkeiten in Prozent an. Wie groß ist P(X ≥ 1)? Nutze Zahlen oder Rechenterme ohne Prozentzeichen.",
      ...ledger({caption:"Wahrscheinlichkeit nach Anzahl",columns:["x",0,1,2],rows:[
        ["P in %",...trials.law.atoms.map(({p},i)=>number("p"+i,"Für x = "+i,String(p.mul(100)),{wrong:feedback[i]}))]
      ],visual:{paper:"meadow",alt:"Vier Keimmuster. Beide bleiben zu, nur rechts keimt, nur links keimt oder beide keimen. Die drei Säulen beginnen bei null.",
        paint({ctx,p,model}){
          diagram(ctx,p,{showMass:model.done,progress:Array(4).fill(model.done?1:0),totals:model.done});
        }}}),
      fields:[number("any","Mindestens ein Keimling",96,{unit:"%",wrong:"Gibt es auch bei zwei Keimlingen mindestens einen? Betrachte das Gegenereignis."})],
      hint:"Die vier Pfade haben Faktoren 0,2 oder 0,8 an jedem der beiden Plätze. Addiere die Produkte mit derselben Anzahl. Multipliziere jeden Anteil mit 100.",
      solution:"Die vier Produkte sind 0,04, 0,16, 0,16 und 0,64. Das ergibt 4 %, 32 % und 64 %. Zusammen sind das 100 %. Mindestens einer bedeutet einer oder beide. 32 % + 64 % = 96 %, auch 100 % − 4 %."},
    {tag:"Modellgrenze",title:"Die Beregnung fällt gemeinsam aus",question:"In einer anderen Anlage funktioniert die Beregnung mit 80 % Wahrscheinlichkeit. Dann keimen beide Samen sicher. Bei Ausfall keimt keiner. Welche Wahrscheinlichkeit hat jeder Samen einzeln und was wird aus P(X ≥ 1)?",
      fields:[number("seed","Ein einzelner fest gewählter Platz",80,{unit:"%",wrong:"Auf diesem Platz keimt der Samen genau dann, wenn die Beregnung läuft."}),
        number("any","Mindestens einer",80,{unit:"%",wrong:"Welche Ausgänge sind hier überhaupt möglich?"}),
        choice("coupling","Warum änderte sich der Wert?",{same:"Jeder Samen hat jetzt eine andere Einzelchance.",linked:"Beide Erfolge hängen am selben Ereignis. Ein einzelner Keimling ist unmöglich.",sum:"Die beiden Wahrscheinlichkeiten müssen immer addiert werden."},"linked",{wrong:"Wenn der linke Samen keimt, welche Chance hat dann der rechte?"})],
      hint:"Zeichne nur zwei Zweige für die Bewässerung. Trage ein, wie viele Keimlinge an jedem Ende stehen.",
      solution:"Beide Plätze haben weiter 80 % Einzelchance. Jetzt gilt P(X = 0) = 20 %, P(X = 1) = 0 und P(X = 2) = 80 %. Bei einem Erfolg links ist der rechte sicher. Ohne Unabhängigkeit darf man die Einzelchancen hier nicht multiplizieren."}
  ]
});
