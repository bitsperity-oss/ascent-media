import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { exponential } from "../../shared/math/models/exp.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,crosshair } from "../../shared/math/view/chart.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { line,label,dot } from "../../shared/math/view/draw.js";
import { notation,pow } from "../../shared/math/view/notation.js";

function sample(q,target){
  const f=exponential(1,q),time=f.inverse(target),n=Math.ceil(time);
  const a=q>1?"mindestens doppelt so groß":"höchstens halb so groß";
  return {
    alt:"Startwert eins. Zeit t in Tagen. Nach dem Lösen sind die täglichen Messpunkte und der genaue Schnitt mit der Schwelle zu sehen.",
    paper:q>1?"linen":"meadow",
    paint({ctx,p,model}){
      if(!model.done){
        notation(ctx,p,[pow(q>1?"1,2":"0,85","t"),"=",q>1?"2":"0,5"],380,93,{size:60});
        label(ctx,"Tägliche Aufnahmen",380,215,{size:28,face:"Fraunces",color:p.other});
        line(ctx,[[74,285],[686,285]],p.ink,3);
        for(let i=0;i<7;i++){
          dot(ctx,74+102*i,285,8,p.paper,p.ink,3);
          label(ctx,i,74+102*i,334,{color:p.ink,size:31});
        }
        return;
      }
      const g=plane([0,6],[0,q>1?3:1.25],[92,57,597,270]);
      chart(ctx,p,g,{yTitle:"Anteil am Startwert",xTitle:"Tage",dy:q>1?.5:.25});
      expGraph(ctx,p,g,f,{marks:[0,1,2,3,4,5,6],ink:p.other});
      crosshair(ctx,p,g,time,target);
      dot(ctx,...g.point(n,f.value(n)),10,p.mark,p.ink,2.7);
    },
    fields:[measured("t","Zeit t im stetigen Modell",time,{tolerance:.005,unit:"Tage",wrong:"Teile den Logarithmus des Zielanteils durch den des Tagesfaktors. Runde erst am Schluss."}),
      number("n","Erstmals "+a+" an Tag",n,{wrong:"Teste ganze Tage direkt vor und nach der Grenze. Die Aufnahme an Tag null zeigt den Anfang."}),
      choice("rule","Warum liegt die erste passende Aufnahme an diesem Tag?",{
        round:"Ich runde die Modellzeit auf die nächste ganze Zahl nach den üblichen Rundungsregeln.",
        ceiling:"Der Bestand ändert sich streng in Richtung der Schwelle. Wir brauchen den kleinsten ganzen Tag auf oder nach der Modellzeit.",
        floor:"Der ganze Anteil der Zeit zeigt immer die richtige Aufnahme."
      },"ceiling",{wrong:"Beim gewöhnlichen Runden kann die Schwelle noch vor dir liegen. Entscheide, ob die Bedingung tatsächlich erfüllt ist."})]
  };
}
shortTest({decoration:false,lead:"Wir zählen ab Tag 0. Das Modell beschreibt den Verlauf auch zwischen zwei täglichen Fotos. Gib Zeiten auf Hundertstel genau oder als Ausdruck mit ln(…) an.",
 steps:[{...sample(1.2,2),title:"Wann ist es doppelt so viel?",
   question:"Eine positive Menge wächst mit dem Faktor 1,2 pro Tag. Wann ist sie genau doppelt so groß wie am Anfang? An welchem ganzen Tag zeigt ein Foto zum ersten Mal mindestens die doppelte Menge?",
   hint:"Der gesuchte Exponent ist t. Löse 1,2ᵗ = 2 und vergleiche die beiden ganzen Tage direkt um diesen Zeitpunkt.",
   solution:"t = ln(2)/ln(1,2) ≈ 3,80 Tage. An Tag 3 beträgt der Faktor 1,728, an Tag 4 bereits 2,0736. Die erste passende Aufnahme stammt von Tag 4. Das ist die fünfte Aufnahme einschließlich Tag null."}]},
 {...sample(.85,.5),title:"Das Licht verblasst",question:"Ein Leuchtsignal verliert täglich 15 % seiner jeweiligen Stärke. Die Stärke zu Beginn ist positiv. Wann ist sie im stetigen Exponentialmodell genau halbiert? Gib die Zeit auf Hundertstel genau oder als Ausdruck mit ln(…) an. An welchem ganzen Tag ab Tag 0 zeigt der tägliche Messwert erstmals höchstens die Hälfte?",
   hint:"Der Tagesfaktor ist 0,85. Welcher Exponent macht aus diesem Faktor den Zielanteil 0,5?",
   solution:"t = ln(0,5)/ln(0,85) ≈ 4,27 Tage. Gewöhnliches Runden auf ganze Zahlen ergäbe 4. Dann sind aber noch gut 52 % übrig. Erst die Messung an Tag 5 liegt mit rund 44,4 % unter der Grenze."});
