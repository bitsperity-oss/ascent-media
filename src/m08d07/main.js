import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,multi,choice } from "../../shared/math/tasks/answer.js";
import { equation } from "../../shared/math/tasks/equation.js";
import { solvePair } from "../../shared/math/models/system.js";
import { packet } from "../../shared/math/material/packet.js";
import { label,box } from "../../shared/math/view/draw.js";
import { bench } from "../../shared/math/material/bench.js";
const table=bench("dawn",219,{foreground:false});
const sol=solvePair([1,1,5],[3,7,23]);
const options={1:"Beutel 1",2:"Beutel 2",3:"Beutel 3",4:"Beutel 4",5:"Beutel 5"};
const dark={ink:"#794020",tint:"#edb37e"};
function pack({ctx,p,model}){
  const large=model.values.bag??[];
  table(ctx,()=>{
    for(let i=1;i<=5;i++){
      const big=large.includes(String(i));
      packet(ctx,86+(i-1)*147,198,{tag:String(i),n:big?7:3,...(big?dark:{})});
    }
    box(ctx,175,10,410,58,p.paper+"ea",20);
    label(ctx,"Auftrag · 23 Samen",380,39,{color:p.ink,size:30});
  });
}
exercise({decoration:false,lead:"Für fünf Beete brauchen wir genau fünf Beutel mit zusammen 23 Samen. Ein kleiner Beutel enthält drei, ein großer sieben. x zählt kleine und y große Beutel.",
  steps:[
    {tag:"Modell",title:"Zwei Arten zu zählen",question:"Schreibe mit x und y zwei vollständige Gleichungen mit Gleichheitszeichen. Zähle zuerst die Beutel und dann die Samen.",
      paper:"linen",alt:"Ein kleiner Beutel mit drei Samen steht für die Sorte x, ein großer mit sieben für die Sorte y. Beide Zahlen zählen die jeweiligen Beutel.",
      paint({ctx,p}){
        table(ctx,()=>{
          packet(ctx,228,196,{scale:1.04,tag:"klein"});
          packet(ctx,532,167,{n:7,tag:"groß",scale:1.32,...dark});
          for(const [x,t] of [[228,"x Beutel"],[532,"y Beutel"]]){
            box(ctx,x-92,322,184,54,p.paper,17);
            label(ctx,t,x,349,{color:p.ink,size:28});
          }
        });
      },
      fields:[equation("bags","Anzahl der Beutel","x+y=5",{wrong:"Jeder Beutel zählt hier genau einmal. Wie viele brauchen wir für die fünf Beete?"}),
        equation("seeds","Anzahl der Samen","3x+7y=23",{wrong:"Die kleinen Beutel liefern zusammen 3 · x Samen. Wie viele kommen aus den großen dazu?"})],
      hint:"Die Anzahl der Beutel ist die Summe der beiden Stückzahlen. Beim Zählen der Samen brauchst du für jede Sorte einen eigenen Faktor.",
      solution:"Die Beutel ergeben x + y = 5. Die Samen ergeben 3x + 7y = 23. Beide Angaben gehören zu derselben Lieferung."},
    {tag:"Lösung",title:"Ersetze kleine durch große",
      question:"Berechne zuerst x und y. Markiere zur Probe genau die Beutel, die sieben Samen erhalten sollen. Alle übrigen bleiben klein.",
      paint:pack,paper:"meadow",alt:"Fünf nummerierte Beutel. Jede Markierung ersetzt den zugehörigen Dreierbeutel durch einen Siebenerbeutel.",
      fields:[number("x","Kleine Beutel",sol.x),number("y","Große Beutel",sol.y),
        multi("bag","Groß packen",options,[],{check:set=>set.length===sol.y.number()||"Vergleiche die Anzahl deiner Markierungen mit der Anzahl der großen Beutel."})],
      hint:"Fünf kleine Beutel enthalten 15 Samen. Jeder Austausch gegen einen großen bringt vier weitere. Oder ziehe das Dreifache der ersten Zeile von der zweiten ab.",
      solution:"(3x + 7y) − 3(x + y) = 23 − 15 ergibt 4y = 8. Also y = 2 und x = 3. Probe mit fünf Beuteln und 9 + 14 = 23 Samen."},
    {tag:"Grenze",title:"Noch einen Samen dazu?",
      question:"Die neue Bestellung verlangt 24 Samen in fünf Beuteln derselben Größen. Bestimme das rechnerische y auch dann, wenn du es nicht packen kannst. Beurteile das Ergebnis.",
      fields:[number("trial","Wert für y aus den Gleichungen","9/4",{wrong:"Jetzt lautet die Differenz 24 − 15. Teile durch den Gewinn pro Austausch."}),
        choice("possible","Lässt sich genau so packen?",{round:"Ja. Ich runde auf zwei große Beutel ab.",no:"Nein. Die Beutelanzahl muss ganzzahlig sein.",half:"Ja. Ich fülle einen der Beutel teilweise."},"no",{wrong:"Jeder Beutel muss laut Bestellung genau drei oder genau sieben Samen enthalten."})],
      hint:"Schreibe die Gesamtzahl als 15 + 4y. Liegt 24 in dieser Folge für ganze y?",
      solution:"4y = 9 ergibt y = 9/4. Bei zwei großen Beuteln sind es 23 Samen, bei drei schon 27. Die neue Bestellung ist mit diesen Größen unmöglich."}],
  ending:"Das Gleichungssystem hat auch für den zweiten Auftrag eine Lösung über den reellen Zahlen. Die zulässigen Stückzahlen entscheiden, ob sie den Auftrag erfüllt."});
