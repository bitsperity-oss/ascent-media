import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { slice } from "../../shared/math/view/sector.js";
import { label } from "../../shared/math/view/draw.js";
import { notation,frac } from "../../shared/math/view/notation.js";

shortTest({decoration:false,lead:"Ein Mittelpunktswinkel von π/3 gehört zu einem Kreis mit Radius 6 cm.",
 steps:[{title:"Zwei Maße eines Sektors",question:"Wie lang ist der äußere Bogen und wie groß die Sektorfläche? Gib auch den Anteil am Kreis an. Verwende exakte Werte mit π oder pi.",
   paper:"clay",alt:"Ein Kreissektor mit dem Winkel π/3 und dem Radius sechs Zentimeter.",
   paint({ctx,p}){
     slice(ctx,p,[230,201],166,Math.PI/3,{start:Math.PI/6,opacity:.31,weight:7});
     notation(ctx,p,frac("π",3),314,201,{size:31});
     label(ctx,"r = 6 cm",563,172,{size:34,color:p.ink});
     label(ctx,"s und A",563,250,{size:33,color:p.mark});
   },
   fields:[number("part","Anteil der Drehung","1/6",{wrong:"Setze den Winkel ins Verhältnis zu 2π."}),
      piTerm("arc","Bogenlänge","2π",{unit:"cm",wrong:"Multipliziere den Radius mit π/3. Die beiden geraden Seiten zählen nicht zum Bogen."}),
      piTerm("area","Flächeninhalt","6π",{unit:"cm²",wrong:"Die ganze Kreisfläche wäre 36π cm². Nimm davon den gesuchten Anteil."})],
   hint:"Welcher Anteil einer vollständigen Umdrehung ist das? Die ganze Drehung misst 2π.",
   solution:"(π/3) : (2π) = 1/6. Ein Sechstel des Umfangs 12π cm ergibt 2π cm. Ein Sechstel der Fläche 36π cm² ergibt 6π cm²."}]},
 {title:"Der Radius fehlt",question:"Ein anderer Sektor hat eine Bogenlänge von 5π cm und eine Fläche von 10π cm². Nutze A = rs/2 und s = rα. Bestimme Radius und Winkel im Bogenmaß. Wie groß ist der Anteil am Vollkreis?",
   fields:[number("radius","Radius",4,{unit:"cm",wrong:"Stelle zuerst A = rs/2 nach r um. Teile die doppelte Fläche durch die Bogenlänge."}),
     piTerm("angle","Winkel im Bogenmaß","5π/4",{unit:"rad",wrong:"Teile s durch r. Der Winkel darf auch größer als π sein."}),
     number("share","Anteil am Kreis","5/8",{wrong:"Vergleiche den Winkel mit 2π oder die Sektorfläche mit der ganzen Kreisfläche."})],
   hint:"r = 2A/s. Dabei kürzt sich π. Für den Winkel α = s/r bleibt das π erhalten.",
   solution:"Der Radius beträgt 2 · 10π/(5π) cm = 4 cm. Das Bogenmaß ist 5π/4, also 5/8 der ganzen Drehung. Gegenprobe mit der Fläche des Kreises ergibt 10π/(16π) = 5/8."});
