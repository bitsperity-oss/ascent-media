import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { group,label } from "../../shared/math/view/draw.js";
import { fraction } from "../../shared/math/view/algebra.js";
exercise({decoration:false,lead:"Wir rechnen mit nichtnegativen Zahlen. Prüfe, wann ein Wurzelzeichen über zwei Zahlen dasselbe ergibt wie zwei getrennte Wurzeln.",
  steps:[
    {tag:"Plus",title:"Flächen oder Längen addieren?",
      question:"Berechne beide Werte getrennt. Was kommt beim Quadrieren von √9 + √16 zusätzlich zur Flächensumme 9 + 16 hinzu?",
      widget:reveal({paper:"linen",alt:"Ein Quadrat mit Seite 3 und eines mit Seite 4 liegen an gegenüberliegenden Ecken einer großen quadratischen Platte.",
        explain:"Ergänzt man beide zum Quadrat der Seite 7, kommen zwei Rechtecke der Größe 3 mal 4 hinzu.",
        paint({ctx,p,m}){
          const u=42,x=57,y=346;
          const part=(a,b,w,h,mode,caption,opacity=1)=>mosaic(ctx,p,{x:x+a*u,y:y-b*u,w,h,mode,caption,opacity,unit:u,grid:true,size:25});
          part(0,0,3,3,"blue","9");
          part(3,3,4,4,"jade","16");
          part(0,3,3,4,"amber","12",m.range(.1,1.3));
          part(3,0,4,3,"amber","12",m.range(1.3,2.6));
          label(ctx,"√(9 + 16)",556,104,{size:35,color:p.other});
          label(ctx,"√9 + √16",556,209,{size:35,color:p.ink});
          group(ctx,{opacity:m.range(2.3,3.2)},()=>label(ctx,"25 + 24 = 49",556,308,{size:32,color:p.mark}));
        }}),
      fields:[number("one","√(9 + 16)",5,{wrong:"Addiere zuerst die Flächen. Welche positive Zahl ergibt beim Quadrieren 25?"}),
        number("two","√9 + √16",7,{wrong:"Ziehe beide Wurzeln getrennt. Addiere dann die Seitenlängen."}),
        number("extra","Zusätzlicher Flächeninhalt",24,{wrong:"Wie groß sind die zwei fehlenden Rechtecke zusammen?"})],
      hint:"Die Summe der Seitenlängen ist 3 + 4. Nutze das binomische Quadrat oder ergänze das Bild gedanklich zu einem Quadrat der Seite sieben.",
      solution:"Die Wurzel aus 25 ist 5. Die beiden Wurzeln ergeben 3 + 4 = 7. Deren Quadrat umfasst 49 Flächeneinheiten. Gegenüber 25 kommen zwei Rechtecke zu je 3 · 4 hinzu."},
    {tag:"Mal",title:"Gilt dasselbe beim Produkt?",
      question:"Berechne beide Ausdrücke mit 9 und 16. Wähle die Begründung, die für alle nichtnegativen a und b trägt.",
      paper:"meadow",alt:"Rechteck mit drei Reihen zu je vier Einheitsflächen.",
      paint({ctx,p}){
        mosaic(ctx,p,{x:58,y:303,w:4,h:3,unit:70,mode:"jade",grid:true});
        label(ctx,"√16",198,57,{size:28,color:p.ink});
        label(ctx,"√9",379,197,{size:28,color:p.ink});
        label(ctx,"√(9 · 16)",578,147,{size:35,color:p.other});
        label(ctx,"√9 · √16",578,243,{size:35,color:p.ink});
      },
      fields:[number("one","√(9 · 16)",12,{wrong:"Suche die nichtnegative Zahl mit dem Quadrat 144."}),
        number("two","√9 · √16",12),
        choice("why","Warum allgemein?",{example:"Die Gleichheit bei 9 und 16 beweist alle Fälle.",square:"Das Produkt der Wurzeln ist nichtnegativ und hat das Quadrat ab.",sum:"Die gleiche Regel gilt bei jeder Summe."},"square",{wrong:"Ein Beispiel allein beweist keine allgemeine Regel. Nutze die Definition der Wurzel."})],
      hint:"Quadriere das Produkt und ordne die vier Faktoren neu.",
      solution:"9 · 16 = 144, also √144 = 12. Auch 3 · 4 ergibt 12. Allgemein ist (√a · √b)² = ab und √a · √b ≥ 0."},
    {tag:"Geteilt",title:"Und wenn unten eine Wurzel steht?",
      question:"Berechne die Wurzel aus 9/16 und prüfe die passende Regel für nichtnegative a und b.",
      paper:"linen",alt:"Vergleiche √(9/16) mit dem Bruch √9 geteilt durch √16.",
      paint({ctx,p}){
        label(ctx,"√(9/16)",207,190,{size:46,color:p.ink});
        label(ctx,"?",387,190,{size:44,color:p.mark});
        fraction(ctx,"√9","√16",554,190,p,45);
      },
      fields:[number("result","√(9/16)","3/4",{wrong:"Quadriere deinen Bruch oben und unten."}),
        choice("limit","Für √(a/b) = √a / √b gilt …",{all:"auch b = 0.",positive:"b muss positiv sein. Das Quadrat des Quotienten ist dann a/b.",none:"die Regel nie, weil der Nenner eine Wurzel ist."},"positive",{wrong:"Was geschieht mit dem Nenner für b = 0?"})],
      hint:"Eine Teilung durch null ist ausgeschlossen. Prüfe das Vorzeichen des Quotienten und sein Quadrat.",
      solution:"√9 / √16 = 3/4 ist nichtnegativ und hat das Quadrat 9/16. Für a ≥ 0 und b > 0 gilt entsprechend (√a / √b)² = a/b."}],
  ending:"Das gemischte Produkt beim Quadrieren erklärt, warum sich die Wurzel über Plus im Allgemeinen nicht verteilen lässt."});
