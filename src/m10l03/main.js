import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { lids } from "../../shared/math/material/lids.js";
import { firstPair } from "../../shared/math/models/forecast.js";

const render=lids();
const {step,factor,linearNext,geometricNext}=firstPair(8,12);
exercise({decoration:false,
  lead:"Im Modell für den Farn sind die ersten beiden Flächen exakt. Tag 0 hat 8 cm², Tag 1 hat 12 cm². Alle Messungen erfolgen im Abstand eines Tages.",
  steps:[{tag:"Prognosen",title:"Bevor du den Deckel hebst",
    question:"Modell L hat einen festen täglichen Zuwachs. Modell E hat einen festen täglichen Faktor. Gib für beide die Regel als Zahl und die Prognose für Tag 2 an.",
    ...sealed({alt:"Unter den ersten Deckeln liegen 8 und 12 Quadratzentimeter. Die dritte Messung ist verdeckt.",
      explain:"Die dritte Messung liegt bei 15 Quadratzentimetern mit einer Unsicherheit von 0,2 Quadratzentimetern.",
      checkLabel:"Beide Prognosen festhalten",
      paint({ctx,m,model}){
        render(ctx,[["Tag 0",8],["Tag 1",12],["Tag 2",model.open?"15 ± 0,2":null]],{open:[1,1,m.range(0,1.9)]});
      }}),
    fields:[number("step","L · Zuwachs je Tag",step,{unit:"cm²",wrong:"Berechne die Differenz der ersten beiden Flächen."}),
      number("add","L · Fläche an Tag 2",linearNext,{unit:"cm²",wrong:"Addiere deinen Tageszuwachs zur Fläche an Tag 1."}),
      number("factor","E · Faktor je Tag",factor,{wrong:"Teile die Fläche an Tag 1 durch den Startwert. Gefragt ist der gesamte Faktor."}),
      number("mul","E · Fläche an Tag 2",geometricNext,{unit:"cm²",wrong:"Multipliziere die zweite Messung mit demselben Faktor wie beim ersten Schritt."})],
    hint:"Addiere bei L noch einmal 12 − 8. Multipliziere bei E noch einmal mit 12/8. Beide Regeln beginnen beim selben Messpaar.",
    solution:"Das lineare Modell steigt um 4 cm² pro Tag und sagt 12 + 4 = 16 cm² voraus. Das exponentielle Modell verwendet den Faktor 12/8 = 1,5 und sagt 12 · 1,5 = 18 cm² voraus. Unter dem dritten Deckel steht 15 ± 0,2 cm². Prüfe als Nächstes, ob eine der beiden Prognosen mit dieser Messung vereinbar ist."}]
});
