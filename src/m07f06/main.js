import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { box,label,group } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

function examples({ctx,p,w}){
  for(const [i,n] of [-4,-1,0,3,12].entries()){
    const y=55+i*72;
    group(ctx,{x:w/2,y,angle:0.014*Math.sin(1+i)},()=>{
      box(ctx,-307,-28,614,62,"#14291427",8);
      box(ctx,-310,-31,614,60,p.paper,6);
      const opts={color:p.ink,size:33,face:"Fraunces"};
      for(let j=-1;j<=1;j++){
        const color=j===0?p.mark:p.ink;
        label(ctx,decimal(n+j),-119+j*119,0,{...opts,color});
      }
      label(ctx,"Summe",132,0,{size:23,color:p.other});
      label(ctx,decimal(3*n),237,0,opts);
    });
  }
}
exercise({decoration:false,lead:"Die Summe dreier aufeinanderfolgender ganzer Zahlen ist durch drei teilbar.",
  steps:[
    {tag:"Prüfen",title:"Reichen diese fünf Karten?",paint:examples,paper:"meadow",
     alt:"Die Tripel haben die Mitten −4, −1, 0, 3 und 12. Ihre Summen sind −12, −3, 0, 9 und 36.",
     fields:[choice("case","Was ist mit den fünf Beispielen bewiesen?",{
       signs:"Die Regel gilt immer. Negative, positive und null sind dabei.",
       shown:"Das Ergebnis stimmt für die gezeigten Tripel. Der Schluss auf alle ist noch offen.",
       more:"Erst nach einem sechsten Beispiel wäre die Regel bewiesen."
     },"shown",{wrong:v=>v==="more"?"Was wäre nach sieben oder hundert Tripeln anders? Welche fehlen immer noch?":"Auch innerhalb der positiven Zahlen gibt es unendlich viele Fälle. Wo kommt eine beliebige Mitte vor?"})],
     hint:"Überlege, welche Aussage über die Mitte 73 allein aus diesen fünf Karten folgt.",
     solution:"Die Beispiele zeigen, dass fünf Summen passen. Ein einziger Gegenfall könnte die Vermutung widerlegen. Für den Beweis suchen wir einen Grund, der jede mögliche Mitte erfasst."},
    proof({tag:"Begründen",title:"Was trägt den Beweis?",
      question:"Baue eine Kette von der frei gewählten Mitte bis zur Teilbarkeit. Lege eine überflüssige Aussage zurück. Mit den Pfeilen kannst du die Reihenfolge ändern.",
      hint:"Die Rechnung beginnt mit dem Buchstaben, der für jede ganze Zahl stehen darf.",
      cards:{
        cancel:{text:"In (n − 1) + n + (n + 1) heben sich −1 und +1 auf.",needs:["neighbours"]},
        sample:{text:"Auch 72 + 73 + 74 = 219 ist durch drei teilbar.",error:"Das ist eine richtige Rechnung für die Mitte 73. Streiche sie. Der Beweis muss ohne besondere Mitte auskommen."},
        end:{text:"Die Summe ist 3n. Weil n ganz ist, ist sie ein Vielfaches von drei.",needs:["cancel"]},
        start:{text:"Ich wähle eine beliebige ganze Zahl n als Mitte."},
        neighbours:{text:"Die direkten Nachbarn sind n − 1 und n + 1.",needs:["start"]}
      },
      solution:"Die drei Zahlen sind n−1, n und n+1 mit n ganz. Ihre Summe ist 3n, also durch drei teilbar. Auch mit der ersten Zahl k geht es. k + (k+1) + (k+2) = 3(k+1).",
      criteria:["Mein Argument gilt für alle ganzen Startzahlen, auch negative.","Ich zeige, wie sich die Summe als dreimal eine ganze Zahl schreiben lässt."]})
  ]});
