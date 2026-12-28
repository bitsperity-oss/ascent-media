import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number,writing } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { compareLengths } from "../../shared/math/scenes/compare-lengths.js";
import { flowerBeds } from "../../shared/math/models/flower-beds.js";
import { bedPlan } from "../../shared/math/scenes/flower-beds.js";

const plan=bedPlan();
const title=(i,n)=>"Beet "+i+" mit "+n+" m²";
function construction(largeA){
  const first=largeA?6:8,second=largeA?4:5;
  const read=({a=first,b=second})=>flowerBeds(a,b);
  const target=largeA?"A":"B";
  return {
    title:"Mehr Blütenfläche in "+target,tag:target+" gewinnt",
    question:"Wähle die Größen so, dass Beet A insgesamt kleiner bleibt, und in "+target+" mehr Quadratmeter blühen. Jedes Feld misst 1 m². Wie groß sind die beiden Blütenflächen?",
    widget:adjust({paper:"linen",alt:"A hat zwei blühende Reihen von drei. B hat drei blühende Reihen von fünf.",
      controls:[{key:"a",label:"Ganzes Beet A",min:1,max:12,start:first,format:n=>3*n+" m²"},
        {key:"b",label:"Ganzes Beet B",min:1,max:7,start:second,format:n=>5*n+" m²"}],
      describe:({a,b})=>title("A",3*a)+" und "+title("B",5*b)+".",
      paint({ctx,p,model}){plan(ctx,p,read(model.positions),{show:model.done});}}),
    fields:[
      number("left","In A blühen",0,{unit:"m²",check:(s,v)=>polynomial(s)[0].equals(read(v).left),
        wrong:"Drei Reihen sind das ganze Beet A. Berechne die Größe einer Reihe und nimm zwei davon."}),
      number("right","In B blühen",0,{unit:"m²",check:(s,v)=>polynomial(s)[0].equals(read(v).right),
        wrong:"Teile das ganze Beet B durch fünf und nimm drei dieser Reihen."})],
    validate:(values,r)=>{
      if(r.last.pending!==-1)return;
      const q=read(values);
      if(!q.smaller)return "Die beiden Rechnungen passen. Beet A muss insgesamt kleiner als B sein. Ändere die Größen und rechne neu.";
      if(!q.difference)return "Gleichstand! Beide blühenden Flächen sind gleich groß. Gesucht ist ein Vorsprung für "+target+".";
      if((q.difference>0)!==largeA)return "Die Rechnung stimmt. Gerade liegt das andere Beet vorn. Verändere die ganzen Beete so, dass "+target+" mehr Blütenfläche hat.";
    },
    hint:largeA?"Der Anteil in A ist größer. Nimm zwei fast gleich große Beete. In der Nähe von 25 m² findest du ein Paar.":"Lass B deutlich größer sein als A. Ändere anschließend auch deine beiden Antworten.",
    solution:largeA?"Ein Beispiel ist A mit 24 m² und B mit 25 m². In A blühen 24 : 3 · 2 = 16 m². In B blühen 25 : 5 · 3 = 15 m². Der größere Anteil in A gleicht den kleinen Größenunterschied mehr als aus.":
      "Zum Beispiel A mit 12 m² und B mit 20 m². In A blühen 12 : 3 · 2 = 8 m², in B dagegen 20 : 5 · 3 = 12 m². Hier überwiegt die Größe von B."};
}
exercise({decoration:false,steps:[
  {title:"Erst die Anteile",tag:"Anteile",
    question:"Auf zwei gleich langen Vergleichsbändern markierst du 2/3 und 3/5. Welcher Anteil ist größer? Kannst du damit schon sicher sagen, welche Blütenfläche im Garten größer ist?",
    widget:reveal(compareLengths([2,3],[3,5],"Auf gleich großen Bändern reicht 2/3 etwas weiter als 3/5.")),
    fields:[choice("share","Größerer Anteil",{a:"2/3",b:"3/5",same:"gleich groß"},"a",
      {wrong:"Teile beide Bänder gedanklich in 15 gleiche Stücke. Wie viele davon sind zwei Drittel?"}),
      choice("know","Blütenfläche",{a:"Sicher mehr in A.",b:"Sicher mehr in B.",missing:"Dazu fehlt das Größenverhältnis der Beete."},"missing",
      {wrong:"Die Bänder sind gleich lang, die Beete aber verschieden groß. Könnten sie fast gleich groß oder sehr unterschiedlich groß sein?"})],
    hint:"Zwei Drittel sind zehn Fünfzehntel. Wie viele Fünfzehntel sind drei Fünftel?",
    solution:"2/3 = 10/15 ist größer als 3/5 = 9/15. Die Bezugsflächen der Beete sind verschieden. Wir müssen prüfen, wie stark sich das auswirkt."},
  construction(true),construction(false),
  {title:"Eine Nachricht an die Gärtnerei",tag:"Urteil",
    question:"Ein dritter Garten hat 9 m² in A und 10 m² in B. Wie viele Quadratmeter blühen jeweils? Erkläre der Gärtnerei, welche Angabe auf den Fotos fehlt und warum alle drei Ausgänge möglich sind.",
    paint({ctx,p,model}){plan(ctx,p,flowerBeds(3,2),{show:model.done});},
    alt:"A hat drei Reihen mit je drei Feldern, zwei Reihen blühen. B hat fünf Reihen mit je zwei Feldern, drei Reihen blühen.",
    fields:[number("first","In A blühen",6,{unit:"m²",wrong:"Zwei Reihen mit je drei Quadratmetern."}),
      number("last","In B blühen",6,{unit:"m²",wrong:"Drei Reihen mit je zwei Quadratmetern."}),
      writing("reason","Meine Erklärung")],
    hint:"Vergleiche die beiden Flächen des dritten Gartens und erinnere dich an deine zwei eigenen Beispiele.",
    criteria:["Ich unterscheide den Anteil vom Flächeninhalt in Quadratmetern.",
      "Ich habe mit zwei Zahlenpaaren gezeigt, dass mal A und mal B mehr Blütenfläche hat.",
      "Ich erkläre den Gleichstand und sage, welche Größenangabe für die Entscheidung fehlt."],
    solution:"2/3 von 9 m² und 3/5 von 10 m² sind jeweils 6 m². Bei 24 und 25 m² hat A mit 16 zu 15 m² mehr Blütenfläche, bei 12 und 20 m² hat B mit 12 zu 8 m² mehr. Wir brauchen die Flächen beider Beete oder wenigstens ihr Größenverhältnis."}
],ending:"Die Frage vom Anfang kehrt wieder. Wie viel ein Anteil bedeutet, hängt auch von seinem Ganzen ab."});
