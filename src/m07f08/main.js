import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { box,line,label,brace } from "../../shared/math/view/draw.js";
import { pebble } from "../../shared/math/material/stone.js";
import { decimal } from "../../shared/math/view/plot.js";

function first(v) {
  try {
    const k=polynomial(v)[0];
    if(k.d===1n && k.n>=-999n && k.n<=999n) return k.number();
  } catch { /* An incomplete entry keeps the example in place. */ }
}
function stacks({ctx,p,model}){
  const k=first(model.values.k)??1;
  for(let i=0;i<4;i++){
    const x=125+170*i, count=k+i;
    box(ctx,x-67,53,134,229,p.soft,18);
    if(k>=0&&k<=5) {
      for(let j=0;j<count;j++){
        const a=count>4?x-29+58*(j%2):x;
        const b=count>4?Math.floor(j/2):j;
        pebble(ctx,i*7+j,a,249-b*54,28);
      }
    }else label(ctx,decimal(count),x,166,{color:p.ink,size:40,face:"Fraunces"});
    label(ctx,decimal(count),x,320,{color:p.ink,size:37,face:"Fraunces"});
  }
  if(model.done){
    brace(ctx,184,568,349,18,p.mark);
    label(ctx,"Rest 2",376,385,{color:p.mark,size:24});
  }
}
function balance({ctx,p,model}){
  line(ctx,[[380,59],[314,321],[446,321],[380,59]],p.ink,6);
  line(ctx,[[100,111],[660,111]],p.mark,9);
  for(const x of [180,580]){
    line(ctx,[[x-116,278],[x,111],[x+116,278]],p.ink,2.4);
    box(ctx,x-133,277,266,16,p.ink,9);
  }
  for(let i=0;i<3;i++){
    box(ctx,74+i*55,198,49,76,p.soft,5,p.ink);
    label(ctx,"x",98+i*55,231,{size:35,color:p.ink});
  }
  for(let j=0;j<2;j++) pebble(ctx,j,263,253-j*49,26);
  label(ctx,"14",580,231,{color:p.ink,size:54,face:"Fraunces"});
  label(ctx,model.done?"Was hält die Waage im Gleichgewicht?":"3x + 2 = 14",380,365,{size:30,color:p.other,face:"Fraunces"});
}

exercise({lead:"Ändere die Zahl der Stapel. Wie weit trägt die Idee mit der Mitte?",steps:[
  {tag:"Vier",title:"Gilt es immer?",
   question:"Ist die Summe von vier aufeinanderfolgenden ganzen Zahlen immer durch vier teilbar? Teste eine eigene erste Zahl und begründe dein Urteil.",
   paint:stacks,paper:"clay",alt:"Vier aufeinanderfolgende Zahlen ab deiner gewählten Startzahl.",
   fields:[
     number("k","Startzahl von −999 bis 999",null,{prefix:"k =",check:v=>first(v)!==undefined||"Verwende eine ganze Zahl im angegebenen Bereich."}),
     number("sum","Summe deiner vier Zahlen",null,{check:(s,v)=>{
       const k=first(v.k);
       return k!==undefined&&polynomial(s)[0].equals(4*k+6)||"Addiere k und seine drei Nachfolger. Beachte die Vorzeichen.";
     }}),
     number("rest","Nichtnegativer Rest beim Teilen durch 4",2,{wrong:"Welches Vielfache von vier liegt direkt unter deiner Summe?"}),
     choice("judge","Urteil",{true:"Immer wahr.",false:"Mein Beispiel widerlegt die Aussage.",maybe:"Ein Beispiel kann hier nichts entscheiden."},"false",{wrong:"Eine Behauptung über alle Zahlen scheitert bereits an einem einzigen Gegenbeispiel."})
   ],hint:"Nimm 1, 2, 3 und 4. Prüfe, ob ihr Mittelwert ganzzahlig ist.",
   solution:"Zum Beispiel ist 1+2+3+4 = 10. Das ergibt bei Division durch vier den Rest zwei. Damit ist „immer“ widerlegt. Die Mitte liegt hier zwischen zwei ganzen Zahlen."},
  proof({tag:"Fünf",title:"Die Mitte kehrt zurück",
    question:"Ist die Summe von fünf aufeinanderfolgenden ganzen Zahlen immer durch fünf teilbar? Lege einen Beweis. Eine Karte enthält nur ein Beispiel.",
    cards:{
      pair:{text:"Die beiden Gegenpaare −2 und +2 sowie −1 und +1 ergeben zusammen null.",needs:["five"]},
      five:{text:"Die fünf Zahlen sind n−2, n−1, n, n+1 und n+2.",needs:["center"]},
      example:{text:"Die Summe 1+2+3+4+5 ist 15 und durch fünf teilbar.",error:"Ein Beispiel kann ein „immer“ widerlegen, aber hier haben wir nur einen passenden Fall."},
      finish:{text:"Übrig bleibt fünfmal die ganze Mitte n. Die Summe ist durch fünf teilbar.",needs:["pair"]},
      center:{text:"Sei n die beliebige ganze Zahl in der Mitte."}
    },hint:"Bilde Paare mit gleichem Abstand zur Mitte.",
    solution:"Für jede ganze Mitte n gilt (n−2)+(n−1)+n+(n+1)+(n+2)=5n. Weil n ganz ist, ist 5n ein Vielfaches von fünf.",
    criteria:["Ich rechne mit einer beliebigen Mitte oder Startzahl.","Meine Summe hat die Form fünf mal eine ganze Zahl."]}),
  {tag:"Vertiefung",title:"Bei vier vielleicht doch einmal?",
   question:"Ergänze die Rechnung für jede Startzahl k. Entscheide, was der Rest über alle Vierergruppen sagt. Die Waage gibt einen Ausblick auf 7G.",
   paint:balance,paper:"meadow",alt:"Ausblick auf die nächste Frage. Drei gleiche Portionen und zwei Steine gleichen vierzehn aus.",
   fields:[number("r","k + (k+1) + (k+2) + (k+3) = 4(k+1) + □",2,{wrong:"Links steht viermal k plus sechs. Wie viel steckt bereits in 4(k+1)?"}),
    choice("scope","Was folgt?",{a:"Für ein besonderes k kann der Rest verschwinden.",b:"Für jedes ganze k bleibt Rest zwei."},"b",{wrong:"4(k+1) ist schon ein Vielfaches von vier. Welcher Teil hängt noch von k ab?"})],
   hint:"Vergleiche 4k+6 mit 4k+4.",
   solution:"4k+6 = 4(k+1)+2. Keine dieser Summen ist durch vier teilbar. Bei ungerader Anzahl bleibt eine ganze Mitte, bei gerader eine halbe."}
],ending:"Bisher hast du auf beiden Seiten dieselbe Menge unterschiedlich gezählt. Wie findest du jetzt heraus, wie viel in jeder verdeckten Portion steckt?"});
