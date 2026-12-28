import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { stepSums } from "../../shared/math/scenes/step-sums.js";
import { box,line,label } from "../../shared/math/view/draw.js";
import { pebble } from "../../shared/math/material/stone.js";
import { decimal } from "../../shared/math/view/plot.js";

function first(v) {
  try {
    const k=polynomial(v)[0];
    if(k.d===1n && k.n>=-999n && k.n<=999n) return k.number();
  } catch { /* An incomplete entry keeps the example in place. */ }
}
const four=stepSums(4),five=stepSums(5);
function example(record){
  const k=first(record.values.k)??1;
  const {value,total}=four.board.divide(k);
  const terms=Array.from({length:4},(_,i)=>decimal(k+i));
  const factor=value<0?"("+decimal(value)+")":decimal(value);
  return {base:decimal(k),terms,common:decimal(value),conclusion:decimal(total)+" = 4 · "+factor+" + 2"};
}
const stacks=reveal({paper:"clay",duration:four.duration,requireAnswer:true,
  alt:r=>"Vier Zahlen ab "+example(r).base+". Jeder Holzstein trägt die Startzahl. Jeder Kiesel erhöht sie um eins.",
  explain:r=>{
    const {common,conclusion}=example(r);
    return "Ein Kiesel wechselt vom letzten zum ersten Fach. Vier Gruppen mit dem Wert "+common+
      " und zwei einzelne Kiesel bleiben. "+conclusion+".";
  },
  paint(frame){four.paint(frame,example(frame.model));}
});
const middle={paper:"clay",duration:five.duration,requireAnswer:true,
  alt:"Fünf Zahlen mit Mitte n. Jedes Fach beginnt mit n − 2. Hinzu kommen null bis vier Kiesel.",
  explain:"Zwei Kiesel wechseln von ganz rechts nach ganz links. Einer wechselt vom vierten ins zweite Fach. Jetzt zählt jedes Fach n.",
  paint(frame){
    five.paint(frame,{base:"n − 2",terms:["n − 2","n − 1","n","n + 1","n + 2"],common:"n",
      conclusion:"5 · (n − 2) + 10 = 5n"});
  }
};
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

exercise({decoration:false,lead:"Ändere die Zahl der Stapel. Wie weit trägt die Idee mit der Mitte?",steps:[
  {tag:"Vier",title:"Gilt es immer?",
   question:"Ist die Summe von vier aufeinanderfolgenden ganzen Zahlen immer durch vier teilbar? Teste eine eigene erste Zahl und begründe dein Urteil.",
   widget:stacks,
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
  illustrated(proof({tag:"Fünf",title:"Die Mitte kehrt zurück",
    question:"Ist die Summe von fünf aufeinanderfolgenden ganzen Zahlen immer durch fünf teilbar? Lege einen Beweis. Eine Karte enthält nur ein Beispiel.",
    cards:{
      pair:{text:"Die beiden Gegenpaare −2 und +2 sowie −1 und +1 ergeben zusammen null.",needs:["five"]},
      five:{text:"Die fünf Zahlen sind n−2, n−1, n, n+1 und n+2.",needs:["center"]},
      example:{text:"Die Summe 1+2+3+4+5 ist 15 und durch fünf teilbar.",error:"Ein Beispiel kann ein „immer“ widerlegen, aber hier haben wir nur einen passenden Fall."},
      finish:{text:"Übrig bleibt fünfmal die ganze Mitte n. Die Summe ist durch fünf teilbar.",needs:["pair"]},
      center:{text:"Sei n die beliebige ganze Zahl in der Mitte."}
    },hint:"Bilde Paare mit gleichem Abstand zur Mitte.",
    solution:"Für jede ganze Mitte n gilt (n−2)+(n−1)+n+(n+1)+(n+2)=5n. Weil n ganz ist, ist 5n ein Vielfaches von fünf.",
    criteria:["Ich rechne mit einer beliebigen Mitte oder Startzahl.","Meine Summe hat die Form fünf mal eine ganze Zahl."]}),middle),
  {tag:"Vertiefung",title:"Bei vier vielleicht doch einmal?",
   question:"Ergänze die Rechnung für jede Startzahl k. Entscheide, was der Rest über alle Vierergruppen sagt. Die Waage gibt einen Ausblick auf 7G.",
   paint:balance,paper:"meadow",alt:"Ausblick auf die nächste Frage. Drei gleiche Portionen und zwei Steine gleichen vierzehn aus.",
   fields:[number("r","k + (k+1) + (k+2) + (k+3) = 4(k+1) + □",2,{wrong:"Links steht viermal k plus sechs. Wie viel steckt bereits in 4(k+1)?"}),
    choice("scope","Was folgt?",{a:"Für ein besonderes k kann der Rest verschwinden.",b:"Für jedes ganze k bleibt Rest zwei."},"b",{wrong:"4(k+1) ist schon ein Vielfaches von vier. Welcher Teil hängt noch von k ab?"})],
   hint:"Vergleiche 4k+6 mit 4k+4.",
   solution:"4k+6 = 4(k+1)+2. Keine dieser Summen ist durch vier teilbar. Bei ungerader Anzahl bleibt eine ganze Mitte, bei gerader eine halbe."}
],ending:"Bisher hast du auf beiden Seiten dieselbe Menge unterschiedlich gezählt. Wie findest du jetzt heraus, wie viel in jeder verdeckten Portion steckt?"});
