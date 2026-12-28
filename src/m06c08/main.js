import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { trimmedBand } from "../../shared/math/scenes/trimmed-band.js";
import { sharedUnit } from "../../shared/math/models/shared-unit.js";

function cut(a,b){
  const {sum,n}=sharedUnit([a,b]),keep=n-sum.count;
  return {widget:reveal(trimmedBand(a,b)),
    fields:[writtenFraction("length","Restlänge in Metern",keep,n,
      {wrong:"Ergeben die beiden abgeschnittenen Stücke und dein Rest zusammen genau einen Meter?"}),
    choice("fits","Für einen Griff von 1/2 m",{more:"Es bleibt sogar etwas übrig.",yes:"Es reicht genau.",no:"Das Band ist zu kurz."},
      keep*2<n?"no":keep*2===n?"yes":"more",{wrong:"Verdopple den Rest. Wäre das weniger als ein Meter, genau ein Meter oder mehr?"})]};
}
shortTest({decoration:false,steps:[
  {title:"Zwei Schnitte am Meterband",
    question:"Von einem 1 m langen Band gehen links 3/8 m und rechts 1/6 m ab. Welcher Bruchteil des Meters bleibt? Reicht das für den Griff?",
    ...cut([3,8],[1,6]),
    hint:"Finde eine Zahl, die sich in Achtel und in Sechstel aufteilen lässt.",
    solution:"Der Meter sind 24/24 m. Die Stücke sind 9/24 m und 4/24 m. Übrig bleiben 11/24 m. Für einen halben Meter bräuchten wir 12/24 m. Es fehlt 1/24 m."}
]},{
  title:"Noch ein Versuch am neuen Band",
  question:"Vom nächsten Meter gehen 1/4 m und 1/5 m ab. Berechne die Restlänge und entscheide wieder, ob es für einen Griff von einem halben Meter reicht.",
  ...cut([1,4],[1,5]),
  hint:"Bei zwanzig gleich langen Teilen lassen sich beide Stücke in ganzen Schritten ablesen.",
  solution:"Von 20/20 m gehen 5/20 m und 4/20 m ab. Übrig sind 11/20 m. Für den Griff brauchen wir 10/20 m. Diesmal bleibt 1/20 m übrig."
});
