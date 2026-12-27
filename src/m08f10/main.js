import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { ceramic,moss } from "../../shared/math/material/mosaic.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { fraction } from "../../shared/math/view/algebra.js";
const ground=moss(164);
exercise({decoration:false,lead:"Ein quadratischer Platz hat 8 m² Fläche. Für eine Skizze brauchen wir die Seitenlänge in Metern. Wir wissen bereits, dass √2 irrational ist.",
  steps:[
    {tag:"Vierteln",title:"Zwei Schnitte durch die Mitte",
      question:"Halbiere beide Seiten und zerlege den Platz so in vier gleiche Quadrate. Finde die Fläche eines Teils und die vereinfachte Seitenlänge des ganzen Platzes. Du kannst √ mit sqrt schreiben.",
      widget:reveal({paper:"night",duration:4,alt:"Quadratischer Platz der Fläche acht. Beide Schnitte verlaufen durch die Mitte und parallel zu den Seiten.",
        explain:"Jedes Teilquadrat hat zwei Quadratmeter Fläche. Entlang der großen Seite liegen zwei Kanten der Länge √2 m.",
        paint({ctx,m}){
          ground(ctx);
          const d=m.range(.1,2.1)*15;
          for(let i=0;i<4;i++){
            const l=i%2,r=Math.floor(i/2);
            const x=230+(l-.5)*(140+2*d),y=201+(r-.5)*(140+2*d);
            ceramic(ctx,[[x-70,y-70],[x+70,y-70],[x+70,y+70],[x-70,y+70]],{mode:l===r?"blue":"pearl"});
            group(ctx,{opacity:m.range(1.7,2.8)},()=>label(ctx,"2 m²",x,y,{color:"#173830",size:30}));
          }
          box(ctx,432,97,262,203,"#113634ec",20);
          label(ctx,"8 m²",563,159,{size:41,color:"#fff2c9"});
          line(ctx,[[466,201],[663,201]],"#cadaab",2.4);
          label(ctx,m.t<2.8?"√8 m":"2√2 m",563,251,{size:34,color:"#f3ffd1"});
        }}),
      fields:[number("part","Fläche eines Teils",2,{unit:"m²",wrong:"Teile acht durch die Anzahl der gleich großen Felder."}),
        radical("length","Seite des ganzen Platzes",2,2,{unit:"m",wrong:"Zwei Seiten der kleinen Felder ergeben die ganze Kante."}),
        choice("scale","Welche Größe halbiert sich beim Schritt vom Ganzen zum Teil?",{area:"Der Flächeninhalt",side:"Die Seitenlänge",both:"Beide"},"side",{wrong:"Wenn beide Längen halbiert werden, wird die Fläche mit ½ · ½ multipliziert."})],
      hint:"Die Seite des kleinen Feldes ist √2 m. Wie viele dieser Seiten passen nebeneinander?",
      solution:"Die vier kleinen Quadrate haben je 2 m² Fläche. Die große Seite ist 2√2 m lang. Ihr Quadrat hat die Maßzahl 4 · 2 = 8."},
    {tag:"Bruchannahme",title:"Halbiere den angenommenen Bruch",
      question:"Angenommen, √8 = p/q mit positiven ganzen Zahlen p und q. Welcher Bruch in p und q wäre dann gleich √2? Schreibe ein Produkt im Nenner mit Klammern.",
      paper:"linen",alt:"Links die Annahme √8 = p/q. Gesucht ist ein Ausdruck für die Hälfte.",
      paint({ctx,p}){
        label(ctx,"√8  =",190,135,{color:p.ink,size:43});
        fraction(ctx,"p","q",306,135,p,43);
        label(ctx,"√2  =  ?",537,135,{color:p.mark,size:43});
        label(ctx,"√8 = 2 · √2",380,290,{color:p.other,size:38});
      },
      fields:[expression("half","Annahme für √2","p/(2q)",{symbols:["p","q"],nonzero:["p","q"],prefix:"√2 =",wrong:"Durch zwei teilen heißt, mit 1/2 zu multiplizieren. Was passiert mit dem Nenner?"}),
        choice("type","Warum wäre das wieder rational?",{even:"p müsste von Anfang an gerade sein.",whole:"p und 2q sind ganze Zahlen und 2q ist ungleich null.",size:"Jede Zahl kleiner als zwei ist rational."},"whole",{wrong:"Die Menge der Bruchzahlen verlangt ganzzahligen Zähler und von null verschiedenen ganzzahligen Nenner."})],
      hint:"Teile beide Seiten der angenommenen Gleichung durch zwei. Kürzen ist für die Behauptung über die Rationalität nicht erforderlich.",
      solution:"Aus √8 = p/q folgt √2 = p/(2q). Das ist ein Quotient ganzer Zahlen mit 2q ≠ 0, also wäre √2 rational."},
    {tag:"Dein Beweis",title:"Schreibe den Widerspruch auf",
      question:"Erkläre in eigenen Worten, warum die Maßzahl in Metern irrational ist. Nenne die Annahme, die Rechnung und den Widerspruch. Vergleiche danach selbst mit den Kriterien.",
      fields:[writing("proof","Mein Beweis")],
      criteria:["Ich begründe √8 = 2√2 mit Geometrie oder der Produktregel.","Ich nehme einen Bruch p/q an und leite einen gültigen Bruch für √2 her.","Ich nutze die bewiesene Irrationalität von √2 und verwerfe die Annahme ausdrücklich."],
      hint:"Eine Zahl darf nicht gleichzeitig rational und irrational sein. Welchen bekannten Satz verletzt die Folgerung?",
      solution:"Wegen 8 = 4 · 2 gilt √8 = 2√2. Wäre √8 rational, ließe sich √8 = p/q mit ganzen Zahlen und q ≠ 0 schreiben. Division durch zwei gäbe √2 = p/(2q). Das widerspricht der Irrationalität von √2. Also ist √8 irrational."}],
  ending:"Das Argument reicht weiter. Jedes von null verschiedene rationale Vielfache einer irrationalen Zahl ist irrational. Durch Division könnte man sonst die ursprüngliche Zahl als Bruch schreiben."});
