import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { bellBand } from "../../shared/math/tasks/bell.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { normal } from "../../shared/math/models/normal.js";
import { plane } from "../../shared/math/models/plane.js";
import { brassRule } from "../../shared/math/material/brass-rule.js";

const law=normal(0,2);
const band=bellBand({law,grid:plane([-8,8],[0,.24],[87,61,618,171]),
  axes:{unit:"mm",dx:2,dy:.05},paper:"tide",step:.25,
  low:{key:"lo",label:"Links a",min:-24,max:0,start:-12},
  high:{key:"hi",label:"Rechts b",min:0,max:24,start:12},
  alt:"Dichte eines Messfehlers. Beide Grenzen des Bandes lassen sich bis zur Mitte verschieben."});
const ruler=brassRule(0,2,{major:.2});
shortTest({decoration:false,lead:"Ein Messfehler X in Millimetern ist normalverteilt mit μ = 0 und σ = 2.",
  steps:[{title:"Genau null",question:"Ziehe beide Grenzen des Bandes immer näher an null, bis nur der einzelne Wert null bleibt. Wie groß ist P(X = 0)? Was ändert sich, wenn ein Gerät auf ganze Millimeter rundet?",
    widget:band.widget,validate:v=>{
      const [a,b]=band.read(v);
      if(a!==0||b!==0)return "Die beiden Grenzen liegen noch "+String(b-a).replace(".",",")+" mm auseinander. Stelle nur die Marke null dar.";
    },
    fields:[number("point","P(X = 0)",0,{wrong:"Auch am Gipfel der Glocke ist die Breite eines einzelnen Punkts null."}),
      choice("why","Grund",{symmetry:"Wegen der Symmetrie liegt genau die Hälfte bei null.",width:"Die Grenzen des Integrals fallen zusammen. Die Fläche verschwindet.",peak:"Der Gipfel ist am höchsten, deshalb hat null die größte positive Punktwahrscheinlichkeit."},"width",
        {wrong:"Trenne die Höhe am Gipfel von der Fläche über dem Punkt."}),
      choice("display","Anzeige 0 mm",{single:"Sie hat dieselbe Chance wie der exakte Punkt.",band:"Sie fasst ein Intervall positiver Breite zusammen und hat daher in diesem Modell positive Wahrscheinlichkeit."},"band",
        {wrong:"Was zeigt ein auf ganze Millimeter rundendes Gerät bei einem Fehler von 0,2 mm?"})],
    hint:"Wo liegen die beiden Grenzen einer einzelnen Marke? Überlege anschließend, wie weit du den Zeiger bewegen kannst, ohne die gerundete Anzeige zu verändern.",
    solution:"Das Integral von 0 bis 0 ist null, also P(X = 0) = 0. Die Anzeige 0 mm gehört dagegen zu Werten zwischen −0,5 und 0,5 mm. Über diesem Intervall ist die Dichte positiv. Die Behandlung der einzelnen Randwerte ändert die Wahrscheinlichkeit nicht."}]},
  {title:"Eine feinere Skala",question:"Y ist normalverteilt mit μ = 1 mm und σ = 0,5 mm. Ein Gerät rundet zu den nächsten Vielfachen von 0,2 mm, bei Gleichstand nach oben. Bestimme P(Y = 1,4 mm) sowie die Grenzen des Bereichs für die Anzeige 1,4 mm.",
    widget:reveal({paper:"night",duration:2.2,alt:"Eine Skala mit Hauptmarken im Abstand 0,2 mm. Bei einem Zeigerwert 1,46 erscheint 1,4.",
      explain:"Die Anzeige umfasst die Werte von 1,3 bis unter 1,5 mm.",
      paint({ctx,m,model}){
        const half=model.show ? .1*m.range(0,1.8):0;
        ruler.paint(ctx,380,205,1.46,{lo:1.4-half,hi:1.4+half,readout:"1,4 mm",caption:"Messwert   1,46 mm"});
      }}),
    fields:[number("point","Exakte Punktwahrscheinlichkeit",0,{wrong:"Gilt das Argument mit der Breite auch abseits des Gipfels?"}),
      number("low","Linke Grenze","1,3",{unit:"mm",wrong:"Wo liegt die Mitte zwischen 1,2 und 1,4?"}),
      number("high","Rechte Grenze","1,5",{unit:"mm",wrong:"Mit welchem Wert ist die nächste Anzeige 1,6 genauso nah wie 1,4?"}),
      choice("edge","Welcher Rand gehört zur Anzeige?",{both:"Beide",right:"Nur der rechte",left:"Nur der linke"},"left",
        {wrong:"Im Zweifelsfall gilt die größere Marke. Runde beide Grenzwerte einzeln."})],
    hint:"Gehe von der Anzeige in beide Richtungen um eine halbe Schrittweite. Unterscheide diesen Bereich von der einen exakten Position.",
    solution:"Der Einzelwert 1,4 mm hat Wahrscheinlichkeit null. Eine halbe Schrittweite beträgt 0,1 mm. Die Anzeige 1,4 mm erhalten wir für 1,3 ≤ Y < 1,5 in Millimetern. Das linke Ende rundet auf 1,4, das rechte auf 1,6."});
