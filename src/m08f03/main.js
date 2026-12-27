import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { mosaic,crystal } from "../../shared/math/view/root-tiles.js";
import { group,label,line } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
exercise({decoration:false,lead:"Eine quadratische Fliese mit 2 cm² Fläche hat die Seite √2 cm. Im Mosaik liegen sechs Reihen mit je sechs solchen Fliesen.",
  steps:[
    {tag:"Mosaik",title:"Der kurze Weg zu √72",
      question:"Wie groß ist die Fläche des Mosaiks? Vereinfache die Maßzahl √72 seiner Seitenlänge so weit wie möglich. Schreibe zum Beispiel 2√3 als 2*sqrt(3). Welche Quadratzahl mal 2 entsteht in der Probe?",
      widget:reveal({paper:"linen",alt:"Ein Quadrat aus sechs mal sechs Fliesen. Eine Fliese ist zwei Quadratzentimeter groß.",
        explain:"Eine ganze Reihe misst sechsmal die Seitenlänge √2 cm. Die Probe multipliziert 36 mit 2.",
        paint({ctx,p,m}){
          mosaic(ctx,p,{x:72,y:343,w:6,unit:47,mode:"blue",grid:true});
          label(ctx,"2",95.5,319,{size:25,color:p.ink});
          line(ctx,[[72,53],[72,44],[354,44],[354,53]],p.ink,2.4);
          label(ctx,"√72 cm",213,24,{size:25,color:p.ink});
          label(ctx,"1 Fliese",555,96,{size:28,color:p.ink});
          label(ctx,"2 cm²",555,150,{size:37,color:p.other});
          for(let i=0;i<6;i++)group(ctx,{opacity:m.stagger(i,.32,0,.4)},()=>{
            line(ctx,[[74+i*47,349],[117+i*47,349]],p.mark,7);
          });
          group(ctx,{opacity:m.range(1.7,2.8)},()=>{
            label(ctx,"6 · √2 cm",555,251,{size:35,color:p.mark});
            label(ctx,"6² · (√2)²",555,319,{size:31,color:p.ink});
          });
        }}),
      fields:[number("area","Flächeninhalt",72,{unit:"cm²",wrong:"Zähle alle Fliesen. Jede trägt zwei Quadratzentimeter bei."}),
        radical("length","Seitenlänge",6,2,{unit:"cm",placeholder:"… * sqrt(…)",wrong:"Wie viele Kanten der Länge √2 liegen nebeneinander? Das Ergebnis ist positiv."}),
        number("square","Quadratzahl vor dem Faktor 2",36,{wrong:"Beim Quadrieren wird auch der Faktor vor dem Wurzelzeichen quadriert."})],
      hint:"Die Seite ist sechsmal so lang wie die einer Fliese. Ihr Quadrat ist 6 · 6 · √2 · √2.",
      solution:"Die Fläche beträgt 6 · 6 · 2 = 72 cm². Die Seite ist 6√2 cm lang. Die Probe ergibt (6√2)² = 6² · (√2)² = 36 · 2 = 72. Damit ist 6√2 die positive Wurzel aus 72."},
    {tag:"Würfel",title:"Ein Achtelliter",
      question:"Eine würfelförmige Dose fasst genau 0,125 l. Gib ihre innere Kantenlänge in Dezimetern und in Zentimetern an. Wie viele dieser Innenräume füllen einen Würfel von 1 dm Kantenlänge ohne Lücken?",
      widget:reveal({paper:"tide",alt:"Würfel aus zwei Lagen mit je zwei mal zwei gleich großen kleinen Würfeln. Zusammen 1 dm³.",
        explain:"Zwei kleine Kanten entlang jeder großen Kante ergeben acht Würfel von je einem Achtelliter.",
        paint({ctx,p,m}){
          crystal(ctx,{n:2,scale:92,separation:.64*m.range(0,2.4),center:[205,193]});
          label(ctx,"1 dm³ = 1 l",548,108,{size:36,color:p.ink});
          label(ctx,"0,125 dm³",548,195,{size:33,color:p.other});
          group(ctx,{opacity:m.range(1,2.4)},()=>label(ctx,"½ · ½ · ½ = ⅛",548,292,{size:32,color:p.mark}));
        }}),
      fields:[number("edge","Innenkante","1/2",{unit:"dm",wrong:"Drei gleiche Faktoren sollen 1/8 ergeben. Probiere einen halben Dezimeter."}),
        number("cm","Dieselbe Länge",5,{unit:"cm",wrong:"Ein Dezimeter sind zehn Zentimeter."}),
        number("n","Anzahl kleiner Würfel",8,{wrong:"Wie viele passen pro Lage und wie viele Lagen brauchst du?"})],
      hint:"1 Liter ist 1 dm³. Unterteile jede Kante in zwei gleiche Stücke. Die Dose wird über ihren Innenraum modelliert.",
      solution:"0,125 l sind 0,125 dm³. Die dritte Wurzel aus 0,125 ist 0,5. Probe mit 0,5 · 0,5 · 0,5 = 0,125. Die Kante misst 0,5 dm oder 5 cm. 2 · 2 · 2 = 8 solche Würfel füllen einen Liter."}],
  ending:"Das Bild bestimmt die Probe. Für die Quadratseite multiplizieren wir zwei gleiche Längen, für den Würfel drei."});
