import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { bellSketch,bellBand } from "../../shared/math/tasks/bell.js";
import { normalTable } from "../../shared/math/tasks/normal-table.js";
import { normal } from "../../shared/math/models/normal.js";
import { plane } from "../../shared/math/models/plane.js";
import { changeOfScale } from "../../shared/math/models/change-of-scale.js";
import { bell } from "../../shared/math/view/bell.js";
import { chart } from "../../shared/math/view/chart.js";
import { label } from "../../shared/math/view/draw.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";

const law=normal(40,3),change=changeOfScale(law),band=change.interval(37,46);
const axes={marks:[28,31,34,37,40,43,46,49,52],dy:.05,unit:"cm"};
const sketch=bellSketch({axes,grid:plane([28,52],[0,.225],[86,58,620,237]),
  mean:{key:"center",label:"Mitte",min:35,max:45,start:37},
  sd:{key:"spread",label:"Abstand",min:2,max:6,start:5},
  alt:"Kreis am Gipfel und Quadrat am rechten Wendepunkt. Verschiebe sie waagerecht oder verwende die beiden Regler."});
const interval=bellBand({axes,grid:plane([28,52],[0,.165],[86,63,620,171]),law,paper:"meadow",
  low:{key:"low",label:"Links a",min:28,max:52,start:34},
  high:{key:"high",label:"Rechts b",min:28,max:52,start:43},
  alt:"Markiere das Intervall durch zwei Grenzen. Der schraffierte Bereich liegt unter der Dichte."});

exercise({lead:"Die Länge X eines Halms folgt im Modell einer Normalverteilung mit μ = 40 cm und σ = 3 cm. Welcher Anteil der Halme liegt zwischen 37 und 46 cm?",decoration:false,
  steps:[
    {tag:"Skizze",title:"Gib der Glocke ihre Form",question:"Ziehe den runden Gipfel waagerecht zur Mitte des Modells. Lege mit dem quadratischen Griff den rechten Wendepunkt fest. Die Regler sind gleichwertig. Wo liegt der linke Wendepunkt? Welcher Term gibt die Gipfelhöhe an?",
      widget:sketch.widget,validate:v=>{
        const X=sketch.read(v);
        if(X.mean!==40)return "Der Gipfel gehört an die Stelle des Erwartungswerts. Lies die waagerechte Achse ab.";
        if(X.sd!==3)return "Der Abstand vom Gipfel zum rechten Wendepunkt wird waagerecht gemessen und beträgt eine Standardabweichung.";
      },
      fields:[number("turn","Linke Wendestelle",37,{unit:"cm",wrong:"Ziehe eine Standardabweichung von der Mitte ab."}),
        choice("peak","Dichte bei 40 cm",{a:"1 / (3 · √(2π)) pro cm",b:"3 / √(2π) pro cm",c:"0,5 pro cm"},"a",
          {wrong:"Der Exponentialfaktor ist an der Spitze eins. Wenn die Breite mit σ wächst, muss die Höhe um denselben Faktor abnehmen."})],
      hint:"Die Glocke ist zur Senkrechten durch 40 symmetrisch. Beide Wendestellen haben horizontalen Abstand 3 vom Gipfel.",
      solution:"Die Mitte liegt bei 40 cm und die Wendestellen bei 37 und 43 cm. Die Höhe 1/(3√(2π)) ≈ 0,133 pro cm ist eine Dichte. Die Wahrscheinlichkeit links von 40 ist dagegen 0,5."},
    {tag:"Band",title:"Ein längerer Weg nach rechts",question:"Schraffiere mit den beiden Griffen den Bereich von 37 bis 46 cm. Rechne beide Grenzen mit z = (x − μ)/σ in Standardabweichungen um. Trage die Vorzeichen mit ein.",
      widget:interval.widget,validate:v=>{
        const [a,b]=interval.read(v);
        if(a>b)return "Die beiden Intervallgrenzen sind vertauscht.";
        if(a!==37||b!==46)return "Die Griffe gelten für Zentimeter. Rechts geht das Band über die Wendestelle hinaus.";
      },
      fields:[number("z1","z bei 37 cm",band.lo,{wrong:"Rechne (37 − 40)/3. Links vom Mittelwert ist z negativ."}),
        number("z2","z bei 46 cm",band.hi,{wrong:"Wie viele Schritte der Länge drei trennen 46 von 40?"}),
        choice("bound","Ändert das Weglassen beider Randwerte die Chance?",{yes:"Ja, es fehlen zwei ganze Klassen.",no:"Nein. Beide einzelnen Messmarken haben Wahrscheinlichkeit null."},"no",
          {wrong:"X hat eine Dichte. Welche Breite hat eine einzelne Messmarke?"})],
      hint:"Markiere die ursprünglichen Längen. Miss anschließend beide Abstände von 40, jeweils geteilt durch 3.",
      solution:"Links führt (37 − 40)/3 auf −1, rechts (46 − 40)/3 auf 2. Die Schraffur reicht eine Standardabweichung nach links und zwei nach rechts. Beide einzelnen Grenzwerte tragen keine Wahrscheinlichkeit."},
    {tag:"Fläche",title:"Nutze die digitale Tabelle",question:"Gib in der Tabelle die z-Grenzen zu 37 und 46 cm ein. Welche beiden Werte der Verteilungsfunktion werden subtrahiert? Runde sie auf fünf Nachkommastellen und die Wahrscheinlichkeit auf zwei Nachkommastellen in Prozent.",
      ...illustrated({widget:normalTable(null)},{paper:"night",height:340,
        alt:"Standardnormaldichte von minus vier bis vier mit der Schraffur zwischen minus eins und zwei.",
        paint({ctx,p}){
          const g=plane([-4,4],[0,.46],[84,59,612,205]);
          chart(ctx,p,g,{dx:1,dy:.1,yTitle:"Dichte φ",xTitle:"z"});
          bell(ctx,p,g,change.Y,{lo:band.lo,hi:band.hi});
          label(ctx,"Φ(b) − Φ(a)",690,32,{color:p.mark,size:26,align:"right"});
        }}),
      fields:[rounded("a","Φ an der linken z-Grenze","0,15866",{wrong:"Nimm die erste Angabe der Tabelle bei z = −1. Das ist die Fläche links von −1."}),
        rounded("b","Φ an der rechten z-Grenze","0,97725",{wrong:"Bestimme die gesamte Fläche links von z = 2."}),
        rounded("area","Anteil der Halme",(100*band.mass).toFixed(2).replace(".",","),{unit:"%",wrong:"Ziehe die linke Fläche von der rechten ab und multipliziere mit 100."}),
        choice("claim","Was bedeutet das für hundert Halme?",{all:"Immer genau 82 liegen darin.",expect:"Die erwartete Zahl liegt nahe 82. In einer konkreten Gruppe kann sie abweichen."},"expect",
          {wrong:"Eine Modellchance legt nicht die beobachtete Trefferzahl fest."})],
      hint:"Die Eingabefelder der Flächentabelle erwarten die standardisierten Werte. Die letzte Tabellenzeile zeigt die Differenz als Anteil.",
      solution:"Φ(−1) ≈ 0,15866 und Φ(2) ≈ 0,97725. Die Differenz ist rund 0,8185946, also 81,86 %. Auf der Originalskala und der z-Skala ist es dieselbe Wahrscheinlichkeit. Für hundert Halme mit diesem Modell erwartet man etwa 82 im Bereich."}
  ]});
