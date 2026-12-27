import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { chainOrder } from "../../shared/math/tasks/chain-order.js";
import { stretchBy,squareStep } from "../../shared/math/models/chain.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { pow,parens } from "../../shared/math/view/notation.js";

const stages={d:{...stretchBy(2),label:"Verdoppeln",stamp:"2x"},s:{...squareStep,label:"Quadrieren",stamp:pow("x",2)}};
function route(first){
  const expected=first?["d","s"]:["s","d"];
  const {widget,output,validate}=chainOrder({stages,initial:expected.slice().reverse(),expected,input:2,
    wrong:first?"Lies von links nach rechts. Die Eingabe soll zuerst doppelt so groß werden.":"Die erste Tafel soll jetzt die Zahl mit sich selbst multiplizieren."});
  return {tag:first?"g nach f":"f nach g",title:first?"Erst strecken":"Erst quadrieren",
    question:first?"Ordne die Tafeln so, dass zuerst verdoppelt und dann quadriert wird. Gib den Term für eine beliebige Zahl x sowie Zwischenwert und Ergebnis für die Eingabe 2 an.":
      "Tausche die Tafeln für den Weg in der anderen Reihenfolge. Jetzt wird zuerst quadriert. Gib den Term und wieder beide Werte für x = 2 an.",
    widget,validate,
    fields:[term("formula",first?"g(f(x))":"f(g(x))","x",first?"(2x)^2":"2x^2",
      {wrong:first?"Das Quadrat gilt für den gesamten ersten Ausdruck. Was passiert mit der 2 vor dem x?":"Verdopple erst das Ergebnis des Quadrierens. Dabei wird der Faktor 2 nicht mit quadriert."}),
      number("mid","Nach der ersten Tafel",output.values[1],{wrong:first?"Setze 2 in f ein.":"Setze 2 in g ein."}),
      number("end","Nach beiden Tafeln",output.value,{wrong:first?"Quadriere den Zwischenwert.":"Verdopple den Zwischenwert."})],
    hint:"Bei g(f(x)) steht die erste Rechenregel innen. Auf den Tafeln läuft derselbe Weg von links nach rechts.",
    solution:first?"g(f(x)) = (2x)² = 4x². Der Weg ist 2 → 4 → 16. Die zweite Tafel quadriert das ganze Zwischenergebnis.":
      "f(g(x)) = 2x². Der Weg ist 2 → 4 → 8. Dass der erste Zwischenwert bei 2 derselbe ist, liegt an 2 · 2 = 2²."};
}
exercise({lead:"f(x) = 2x und g(x) = x². Setze zwei Rechenschritte zusammen. Die Tafeln im Bild liest du von links nach rechts. Tippe zwei Tafeln an, um sie zu tauschen.",decoration:false,
  steps:[route(true),route(false),{tag:"Vergleich",title:"Gleiche Ausgabe?",question:"Prüfe beide Wege bei −1. Bei welchen reellen Eingaben stimmen die Endwerte überhaupt überein?",
    alt:"Die beiden fertigen Wege schreiben sich als Quadrat von 2x und als das Doppelte von x zum Quadrat.",paper:"linen",
    paint({ctx,p,m}){
      mathLines(ctx,p,m,[[0,["g(f(x))","=",pow(parens("2x"),2)]],[0,["f(g(x))","=","2",pow("x",2)]]],{y:52,h:289,size:54});
    },
    fields:[number("gf","g(f(−1))",4,{wrong:"Bei −1 steht vor dem Quadrieren der Wert −2."}),
      number("fg","f(g(−1))",2,{wrong:"Das Quadrat von −1 ist 1. Welcher Schritt folgt?"}),
      choice("equal","Gleiche Endwerte",{some:"Bei 0 und 2, da dort bereits der erste Schritt übereinstimmt.",none:"Nie, denn die Terme sind verschieden.",zero:"Genau bei 0, denn 4x² − 2x² = 2x² verschwindet nur dort."},"zero",
        {wrong:"Vergleiche die fertigen Funktionen. Wann ist ihre Differenz null?"})],
    hint:"Setze 4x² und 2x² gleich. Ziehe 2x² ab. Teile nicht durch x², sonst verlierst du eine mögliche Lösung.",
    solution:"Für −1 führt der erste Weg über −2 zur 4. Der zweite führt über 1 zur 2. Die Gleichung 4x² = 2x² ist genau bei x = 0 erfüllt. Die Reihenfolge ist also für die zusammengesetzte Funktion entscheidend."}]});
