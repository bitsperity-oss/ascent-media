import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { curveMarks } from "../../shared/math/tasks/curve-marks.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { stockPanels } from "../../shared/math/view/stock-pair.js";
import { decimal } from "../../shared/math/view/plot.js";
import { arrow,box,label,line } from "../../shared/math/view/draw.js";

const water=quadraticStock([6,4,-1],0,3);
const board=stockPanels(water,{stockRange:[5,11],rateRange:[-2,4]});
const format=unit=>(t,y)=>decimal(t,1)+" min · "+decimal(y,2)+" "+unit;
function streams({ctx,p,model}){
  box(ctx,268,148,224,186,p.other,4);
  line(ctx,[[268,92],[268,334],[492,334],[492,92]],p.ink,6);
  arrow(ctx,[86,122],[330,122],p.other,14,30);
  arrow(ctx,[438,294],[684,294],p.mark,14,30);
  label(ctx,"Zulauf",164,70,{size:28,color:p.ink});
  label(ctx,model.done?"3 l/min":"?",164,172,{size:model.done?31:40,color:p.ink});
  label(ctx,"Ablauf",596,242,{size:28,color:p.ink});
  label(ctx,"3 l/min",596,344,{size:31,color:p.ink});
  label(ctx,"V′(2) = 0",380,240,{size:35,face:"Fraunces",color:p.paper});
}
exercise({decoration:false,
  lead:"„Am höchsten Pegel ist der Nettozufluss am stärksten.“ Prüfe das für V(t) = 6 + 4t − t² in Litern auf 0 ≤ t ≤ 3 min. Nettozufluss heißt Zufluss minus Abfluss.",
  steps:[
    {tag:"Markieren",title:"Zwei Rekorde",question:"Ziehe jede Marke an den höchsten Punkt ihres Graphen. Gib die Rate an, die zum höchsten Bestand gehört. Beachte auch die Randzeiten.",
      widget:curveMarks({paper:"tide",alt:"Oben die Wasserparabel, unten die Gerade ihrer Ableitung. Verschiebe die beiden Zeitmarken getrennt.",
        lanes:[{key:"a",label:"Bestand",grid:board.upper,value:water.stock.value,steps:30,start:10,format:format("l")},
          {key:"b",label:"Rate",grid:board.lower,value:water.rate.value,steps:30,start:20,format:format("l/min")}],
        background({ctx,p},r){
          board.paint(ctx,p,r.a.x,{tangent:1,areas:0,markRate:false,guides:false,showValue:false});
        }}),
      validate:v=>v.a!==20?"Oben suchst du die höchste Stelle der Parabel. Wo verläuft ihre Tangente waagerecht?":
        v.b!==0?"Unten suchst du den größten Wert der fallenden Geraden. Der linke Rand gehört dazu.":null,
      fields:[number("at","Nettozufluss beim Höchststand",0,{unit:"l/min",wrong:"Lies die untere Höhe zur Zeit der oberen Marke ab. Die beiden Höchstwerte dürfen zu verschiedenen Zeiten gehören."})],
      hint:"Die Steigung oben bestimmt die Höhe unten. Suche erst den Gipfel der Parabel, dann den höchsten Punkt der Geraden.",
      solution:"Nach 2 min steht der Pegel bei 10 l. Dort ist V′(2) = 0. Die Rate hat ihren Höchstwert von 4 l/min schon zu Beginn. Die beiden Zeitmarken fallen auseinander."},
    proof({tag:"Begründen",title:"Gilt das für alle Zwischenzeiten?",question:"Die Marken rasten in Zehntelminuten ein. Widerlege die Aussage nun für das gesamte Intervall, einschließlich aller Zwischenzeiten.",
      cards:{
        right:{text:"V′ fällt auf [0, 3] streng. Das Maximum ist V′₊(0) = 4 l/min am linken Rand.",needs:["derivative"]},
        peak:{text:"Das Quadrat ist nicht negativ und nur bei t = 2 null. Genau dort ist V maximal.",needs:["square"]},
        mistake:{text:"V′(2) = 0 beweist für sich allein ein Maximum von V.",error:"Eine waagerechte Tangente allein reicht nicht aus. Denke an x³ im Ursprung."},
        derivative:{text:"V′(t) = 4 − 2t, an den Rändern jeweils einseitig."},
        finish:{text:"V′(2) = 0 < 4. Am höchsten Pegel ist der Nettozufluss also kleiner als am Anfang.",needs:["peak","right"]},
        square:{text:"Quadratische Ergänzung ergibt V(t) = 10 − (t − 2)²."}
      },
      criteria:["Ich habe ein globales Maximum von V auf dem ganzen Intervall belegt.","Ich habe das Maximum der Rate mit der einseitigen Anfangssteigung bestimmt.","Meine Widerlegung vergleicht dieselbe Größe zu zwei Zeiten."],
      hint:"Ergänze zum Quadrat. Untersuche die Rate separat als fallende Gerade.",
      solution:"V(t) = 10 − (t − 2)² ≤ 10 mit Gleichheit genau bei 2. Die Rate 4 − 2t wird auf [0, 3] bei 0 am größten. Die Anfangsrate 4 l/min ist größer als die Rate 0 beim höchsten Pegel."}),
    {tag:"Deuten",title:"Ist die Pumpe aus?",paper:"meadow",paint:streams,alt:"Ein Becken mit Zulauf und Ablauf. Der Ablauf beträgt 3 Liter pro Minute, der Zulauf ist unbekannt.",question:"Bei Minute 2 fließen durch einen Ablauf genau 3 l/min ab. Es gibt nur einen Zulauf und diesen Ablauf. Wie viel muss der Zulauf jetzt liefern? Was wäre ohne die Angabe zum Ablauf bekannt?",
      fields:[number("inlet","Zulauf",3,{unit:"l/min",wrong:"Der Nettozufluss ist null. Was muss in jeder Zeiteinheit nachströmen, um den Verlust auszugleichen?"}),
        choice("know","Nur aus V′(2) = 0 folgt",{off:"Beide Ströme sind null.",same:"Die Ströme sind gleich groß, ihre Größe bleibt offen.",half:"Der Zufluss ist halb so groß wie der Abfluss."},"same",{wrong:"Auch bei zwei gleich großen, laufenden Strömen ändert sich der Wasserstand momentan nicht."})],
      hint:"Setze V′(2) = Zulauf − Ablauf ein.",
      solution:"0 = Zulauf − 3 liefert einen Zulauf von 3 l/min. Ohne die Angabe zum Ablauf passen alle gleich großen Paare, auch 0 und 0 oder 7 und 7. Der Pegel allein verrät die einzelnen Ströme nicht."}
  ]});
