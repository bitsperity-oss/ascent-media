import { exercise } from "../../shared/math/tasks/exercise.js";
import { harvestBoard } from "../../shared/math/tasks/harvest.js";
import { number } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { distribution } from "../../shared/math/models/distribution.js";

const target=[1,3,6];
const {mean,variance,sd}=distribution([0,1,2],target,{counts:true});
exercise({
  decoration:false,lead:"An einer Sorte tragen 10 % der Pflanzen keine Frucht, 30 % genau eine und 60 % genau zwei. Wir ziehen eine Pflanze zufällig, alle sind gleich wahrscheinlich.",
  steps:[{tag:"Anordnen",title:"Wo muss die Stütze hin?",
    question:"Verteile alle zehn Gewichte passend zum Modell. Jedes steht für 10 %. Berechne die Lage der Stütze μ, dann die Varianz und die Standardabweichung σ. Runde nur σ auf drei Nachkommastellen.",
    widget:harvestBoard({units:n=>(10*n)+" %"}),
    validate({loads=[]}){
      if(loads.reduce((a,b)=>a+b,0)<10)return "Verteile das ganze Gewicht von 100 %. Auch Pflanzen ohne Frucht haben einen Anteil.";
      const i=loads.findIndex((v,i)=>v!==target[i]);
      return i<0?null:"Prüfe Schale "+i+". Hier sollen "+10*target[i]+" % des Gesamtgewichts liegen.";
    },
    fields:[number("mean","Erwartungswert μ",mean,{unit:"Früchte",wrong:"Multipliziere jeden Schalenwert mit seinem Anteil. Verwende 0,1 statt 10 für zehn Prozent."}),
      number("variance","Varianz",variance,{unit:"Früchte²",wrong:"Quadriere jede Differenz x − μ vor dem Gewichten. Für x = 0 ist das Quadrat größer als für x = 2."}),
      measured("sd","Standardabweichung σ",sd,{unit:"Früchte",tolerance:.0005,wrong:"Ziehe die Wurzel aus der Varianz. Du kannst sqrt(...) eingeben."})],
    hint:"Schalen 0, 1, 2 erhalten die jeweiligen Häufigkeiten von zehn Modellpflanzen. Für μ lässt sich die Summe aller Früchte durch zehn teilen. Rechne danach Σ (x − μ)² · P(X = x).",
    solution:"Auf den Schalen liegen 1, 3 und 6 Gewichte. Also μ = (3 + 12)/10 = 1,5. Die Varianz ist 0,1 · 2,25 + 0,3 · 0,25 + 0,6 · 0,25 = 0,45. Ihre Wurzel ist σ ≈ 0,671. Die Pflanzen mit keiner Frucht liefern die Hälfte der Varianz, obwohl ihr Anteil nur 10 % ist."}]
});
