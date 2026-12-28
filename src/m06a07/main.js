import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { numeral } from "../../shared/math/tasks/numeral.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { compensate } from "../../shared/math/scenes/compensate.js";
import { throughZero,shareAgain } from "../../shared/math/scenes/column-replay.js";
import { fieldProduct } from "../../shared/math/models/field-product.js";
import { cutBed } from "../../shared/math/scenes/cut-bed.js";
import { bean } from "../../shared/math/material/bean.js";
import { label,box } from "../../shared/math/view/draw.js";
import { unfold } from "../../shared/math/scenes/unfold.js";

const field=fieldProduct([20,6],[10,3]),draw=cutBed(field,{unit:17});
const wrongBook=reveal({requireAnswer:true,duration:4.7,
  alt:"Das Lagerbuch nennt 383 Pflanzen für 13 Reihen zu je 26.",
  explain:"Die zehn langen Reihen tragen 260, die übrigen drei 78. Zusammen sind das 338.",
  paint({ctx,p,m,model}){
    const show=model.show&&m.t>=2;
    draw(ctx,p,{x:61,y:93,gapX:12*m.range(.85,1.66),gapY:15*m.range(.14,.81),
      labels:field.parts.map(({n},i)=>show&&m.t>2+i*.23?n:null)});
    box(ctx,547,64,195,273,"#f7e6bf",10,p.ink);
    label(ctx,show?"Gezählt":"Eintrag",645,119,{size:35,color:p.ink});
    label(ctx,show?field.total:383,645,193,{size:64,weight:580,color:p.mark});
    label(ctx,show?"260 + 78":"26 · 13",645,277,{size:33,color:p.ink,max:178});
  }});
const empty=reveal({...unfold({
  alt:"24 Bohnen liegen ohne einen einzigen Garten bereit.",
  explain:"Kein Anteil kann 24 Bohnen ergeben, wenn er nullmal genommen wird.",
  start:"24 : 0 = ?",finish:"0 · ? = 24",body:225,
  draw({ctx,p,done}){
    for(let i=0;i<24;i++)bean(ctx,65+i%8*53,58+Math.floor(i/8)*57,24,{id:i});
    label(ctx,done?"0 verteilt":"0 Gärten",605,118,{size:39,color:p.ink});
  }}),requireAnswer:true});

exercise({decoration:false,steps:[
  {title:"Zwei Lieferungen zusammen",tag:"Kopf",
    question:"398 Bohnen sind schon da, 247 kommen an. Rechne im Kopf. Du darfst zwei Bohnen aus der neuen Lieferung zur ersten legen. Wie viele sind es zusammen?",
    fields:[numeral("sum","Gesamtzahl",645,{wrong:v=>v==="647"?"Die zwei Bohnen fehlen jetzt rechts. Ziehe sie dort wieder ab.":"Welche runde Zahl liegt nur zwei Schritte über 398?"})],
    widget:reveal({...compensate(398,247,2),requireAnswer:true}),
    hint:"Verschiebe zwei. Erhöhe links um zwei und verkleinere rechts um zwei.",
    solution:"Bei der Addition heißen 398 und 247 Summanden. Verschiebe zwei zwischen ihnen. Die Summe bleibt gleich. 398 + 247 = 400 + 245 = 645. Der Überschlag 400 + 250 = 650 liegt dicht dabei."},
  {title:"Eine leere Spalte",tag:"Minus",
    question:"Von einer anderen Sorte sind noch 402 Bohnen da. 168 gehen an die Gärtnerei. Rechne schriftlich. Was bleibt übrig?",
    fields:[numeral("stock","Übrige Bohnen",234,{wrong:"Liegen schon acht Einer bereit? Tausche zuerst einen der vier Hunderter."})],
    widget:reveal(throughZero(402,168)),
    hint:"Nach dem Umtausch liegen 3 Hunderter, 9 Zehner und 12 Einer da. Ziehe jetzt die 168 ab.",
    solution:"12 − 8 = 4, dann 9 − 6 = 3 und 3 − 1 = 2. So liest du die Subtraktion. Vom Minuenden 402 ziehst du den Subtrahenden 168 ab. Die Differenz ist 234. Probe mit der Umkehrung 234 + 168 = 402."},
  {title:"Stimmt die Bestellung?",tag:"Mal",
    question:"Im Buch stehen 383 Schilder für 13 Reihen zu je 26 Pflanzen. Prüfe zuerst die Grenze. Sogar 14 Reihen hätten nur 364 Pflanzen. Rechne dann die 13 Reihen schriftlich nach.",
    fields:[choice("bound","Wie viele sind es im Vergleich zu 364?",{less:"Weniger",same:"Genau 364",more:"Mehr"},"less",{wrong:"Nimm von 14 Reihen eine weg. In welche Richtung ändert sich die Zahl?"}),
      numeral("count","Benötigte Schilder",field.total,{wrong:v=>v==="383"?"Eine zusätzliche Reihe läge schon unter 383. Prüfe die Reihenfolge der letzten zwei Ziffern.":"Schreibe 3 · 26 und darunter 10 · 26. Stelle Einer genau unter Einer."})],
    widget:wrongBook,hint:"Zehn Reihen geben 260 Schilder. Für die drei weiteren Reihen brauchst du 3 · 26.",
    solution:"Schon 14 Reihen bleiben unter 383. In der Multiplikation sind 26 und 13 die Faktoren. Ihr Produkt ist 260 + 78 = 338. Im Buch haben die letzten beiden Ziffern die Plätze getauscht."},
  {title:"Reicht es für eine weitere Runde?",tag:"Teilen",
    question:"2 477 Bohnen gehen zu gleichen Teilen an 24 Gärten. Verteile so viele ganze Bohnen wie möglich. Schreibe auch die Stellen auf, an denen es für keine Runde reicht.",
    fields:[numeral("each","Je Garten",103,{wrong:v=>v==="13"?"Die erste 1 ist ein Hunderter. Halte den Platz der fehlenden Zehner frei.":"Teile erst 24 Hunderter durch 24. Was passiert mit den sieben Zehnern?"}),
      numeral("left","Rest",5,{wrong:v=>+v>=24?"Davon bekommt jeder Garten noch eine Bohne.":"Wie viel fehlt vom 24-Fachen deines Anteils bis 2 477?"})],
    widget:reveal(shareAgain(2477)),hint:"7 Zehner reichen für keine Runde. Aus ihnen werden mit den letzten 7 Einern zusammen 77 Einer.",
    solution:"Bei der Division teilst du den Vorrat 2 477, den Dividenden, durch 24, den Divisor. Der ganzzahlige Quotient 103 ist der Anteil je Garten. Rest 5. Beide Proben stimmen. 24 · 103 + 5 = 2 477 und 5 ist kleiner als 24."},
  {title:"Und wenn sich kein Garten meldet?",tag:"Null",
    question:"Für 24 Bohnen meldet sich kein einziger Garten. Was bedeutet 24 geteilt durch 0? Prüfe deinen Gedanken mit der Multiplikation.",
    fields:[choice("why","Welche Aussage stimmt?",{zero:"Das Ergebnis ist 0.",same:"Das Ergebnis ist 24.",none:"Keine Zahl mal 0 ergibt 24."},"none",{wrong:"Multipliziere deinen Anteil mit der Anzahl der Gärten. Kann das 24 ergeben?"})],
    widget:empty,hint:"Bei 0 : 24 erhält jeder Garten nichts. Hier stehen die Zahlen andersherum.",
    solution:"24 : 0 hat kein Ergebnis. Jede Zahl mal 0 ergibt 0. Auch 0 : 0 ist nicht definiert. Dort würde jede Zahl zur Probe passen und es gäbe kein eindeutiges Ergebnis."}
],ending:"Die Null kann einen Platz im Ergebnis halten. Als Teiler ist sie nie erlaubt."});
