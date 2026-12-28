import { shortTest } from "../../shared/math/tasks/short-test.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { growSquare } from "../../shared/math/view/figurate.js";
import { group,label } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { ceramic } from "../../shared/math/material/mosaic.js";

const task=proof({title:"Vom Rand zur allgemeinen Summe",
  question:"Zeige durch Induktion für alle ganzen n ≥ 1, dass 1 + 3 + … + (2n − 1) = n² gilt. Lege eine vollständige Beweiskette oder schreibe selbst. Ein Bild für eine feste Größe allein genügt nicht.",
  cards:{
    corner:{text:"Die nächste ungerade Zahl ist 2(n + 1) − 1 = 2n + 1."},
    same:{text:"Es kommt noch einmal 2n − 1 hinzu.",error:"Das ist der letzte alte Summand. Der nächste Rand hat zwei Steine mehr."},
    sum:{text:"Mit der Annahme wird die neue Summe zu n² + 2n + 1.",needs:["assume","corner"],early:"Nenne die alte Summe und begründe, welcher Summand hinzukommt."},
    base:{text:"Bei n = 1 steht auf beiden Seiten 1."},
    picture:{text:"Das Bild reicht als Beweis, weil bei 5 die Fläche 25 entsteht.",error:"Ein einzelner Zahlenwert zeigt keinen Übergang für ein beliebiges n."},
    assume:{text:"Sei n ≥ 1 beliebig und ganz. Die Summe bis 2n − 1 sei n²."},
    square:{text:"Nach der binomischen Formel ist das (n + 1)². Damit stimmt die Aussage für n + 1.",needs:["sum"]},
    all:{text:"Mit Anfang und Übergang gilt die Gleichung für alle positiven ganzen n.",needs:["base","square"]}
  },
  hint:"Ein nächster Rand besteht aus zwei Armen zu je n Steinen und einer Ecke. Ordne diese drei Teile der ersten binomischen Formel zu.",
  solution:"Für n = 1 stimmt 1 = 1². Sei die Summe bis 2n − 1 für beliebiges ganzes n ≥ 1 gleich n². Der nächste Summand ist 2(n + 1) − 1 = 2n + 1. Die Summe wird also n² + 2n + 1 = (n + 1)². Damit gilt die Aussage durch vollständige Induktion für alle n ≥ 1.",
  criteria:["Ich zeige den Anfang bei 1.","Ich formuliere die Annahme für ein beliebiges n.","Ich addiere die nächste ungerade Zahl und begründe die binomische Formel.","Ich nenne den Schluss für alle positiven ganzen Zahlen."]});
const evens=reveal({paper:"linen",duration:3.6,alt:"Ein Rechteck aus vier Reihen zu je fünf Steinen. Farbige Ränder zeigen 2, 4, 6 und 8 Steine.",
  explain:({done})=>done?"Der neue Rand hat 2(n + 1) Steine. Aus n mal (n + 1) wird (n + 1) mal (n + 2).":"Bei n = 4 kommen zehn Steine hinzu. Beide Seiten wachsen um eins.",
  paint({ctx,p,m,model}){
    const s=59,colors=["pearl","blue","amber","jade","amber"],last=model.show?5:4;
    for(let k=1;k<=last;k++){
      const cells=[...Array.from({length:k+1},(_,x)=>[x,k-1]),...Array.from({length:k-1},(_,i)=>[k,k-2-i])];
      for(const [i,[x,y]] of cells.entries()){
        const t=k===5?m.stagger(i,.2,.1,.7):1;
        if(t<=0)continue;
        group(ctx,{x:64+x*s,y:52+y*s-34*(1-t),opacity:t},()=>
          ceramic(ctx,[[0,0],[s,0],[s,s],[0,s]],{mode:colors[k-1],shadow:0,seam:1.6}));
      }
    }
    label(ctx,"4 · 5",585,112,{size:48,color:p.ink});
    if(model.show)label(ctx,"+ 10",585,190,{size:42,color:p.mark});
    if(model.done)label(ctx,"= 5 · 6",585,266,{size:48,color:p.ink});
  }});
shortTest({decoration:false,lead:"Erinnere dich an die Steine im Abendlicht. Was ändert sich, wenn aus einem Quadrat mit Seite n eines mit Seite n + 1 wird?",
  steps:[illustrated(task,{paper:"linen",alt:"Ein 4-mal-4-Quadrat und ein Rand aus zweimal vier Steinen und einer Ecke.",
    paint({ctx,p}){
      growSquare(ctx,5,{scale:60,center:[272,200]});
      label(ctx,"4²",581,155,{size:55,color:p.ink});
      label(ctx,"+ 4 + 4 + 1",581,240,{size:35,color:p.mark});
    }})]},
  {title:"Nun die geraden Zahlen",widget:evens,question:"Beweise 2 + 4 + … + 2n = n(n + 1). Fülle den Start und den Übergang für ein beliebiges ganzes n ≥ 1 aus. Verwende n in deinen Termen.",
    fields:[number("base","Gemeinsamer Wert bei n = 1",2,{wrong:"Die Reihe beginnt mit 2. Setze 1 auch in die rechte Seite ein."}),
      term("plus","Neuer Summand bei n + 1","n","2(n+1)",{wrong:"Ersetze im letzten Summanden 2n das n durch n + 1."}),
      term("result","Neue Summe nach Einsetzen der Annahme","n","(n+1)(n+2)",{wrong:"Ergänze n(n + 1) um den neuen Summanden."}),
      choice("why","Was rechtfertigt den Schluss?",{long:"Die ersten drei Werte stimmen.",all:"Der Start stimmt. Aus der Annahme für beliebiges n folgt die Formel bei n + 1.",circular:"Wir nehmen die Formel für n + 1 an und setzen sie ein."},"all",{wrong:"Prüfe, was du annehmen darfst und was du erst zeigen musst."})],
    hint:"Addiere 2(n + 1) zur alten Summe n(n + 1). Klammere n + 1 aus.",
    solution:"Der Anfang lautet 2 = 1 · 2. Mit der Annahme für n ergibt sich n(n + 1) + 2(n + 1) = (n + 1)(n + 2). Das ist die Formel für n + 1. Der Schluss gilt für alle positiven ganzen n."});
