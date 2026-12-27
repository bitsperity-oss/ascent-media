import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,term } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { group,label,line,box,dot } from "../../shared/math/view/draw.js";
import { moss } from "../../shared/math/material/mosaic.js";
const ground=moss(568);
function paired({ctx,m}){
  ground(ctx);
  const x=86,y=80,u=59;
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    const a=x+i*u,b=y+j*u,corner=i===4&&j===4;
    dot(ctx,a+2,b+6,21,"#0e201f88");
    dot(ctx,a,b,21,corner?"#ffbf6f":"#e7e0b2","#ffeebf",1.3);
    dot(ctx,a-7,b-9,6,"#fff9c6ce");
  }
  for(let j=0;j<2;j++)for(let i=0;i<6;i++){
    const vertical=i===5;
    const a=x+u*(vertical?4:j*2),b=y+u*(vertical?j*2:i);
    group(ctx,{opacity:m.stagger(j*6+i,.17,0,.7)},()=>{
      line(ctx,[[a,b],[a+(vertical?0:u),b+(vertical?u:0)]],"#6b341d",6);
    });
  }
  box(ctx,389,80,330,238,"#143834ed",20);
  label(ctx,"(2k + 1)²",554,143,{size:41,color:"#fff3d4"});
  label(ctx,"= 2 · ? + 1",554,219,{size:38,color:"#f3cd86"});
  group(ctx,{opacity:m.range(2,3)},()=>label(ctx,"25 = 2 · 12 + 1",554,278,{size:28,color:"#e1f4bd"}));
}
exercise({decoration:false,lead:"Eine ganze Zahl ist gerade, wenn sie sich als 2k schreiben lässt. Jede ungerade hat die Form 2k + 1. Dabei darf k auch negativ sein.",
  steps:[{tag:"Paare",title:"Wie viele Paare und ein Rest?",
    question:"Im Quadrat der Seite fünf bleibt ein Stein übrig. Wie viele Paare gibt es? Multipliziere dann (2k + 1)² aus und gib den allgemeinen Term für die Anzahl der Paare an.",
    widget:reveal({paint:paired,paper:"night",alt:"25 Steine in fünf Reihen und fünf Spalten. Eine Ecke ist hervorgehoben.",
      explain:"Die ersten vier Spalten liefern zehn waagerechte Paare, die fünfte zwei senkrechte und einen Rest."}),
    fields:[number("pairs","Paare bei 5²",12,{wrong:"Lass die hervorgehobene Ecke frei. Teile die übrige Zahl durch zwei."}),
      term("amount","Term in k für die Paare","k","2k^2+2k",{wrong:"Ziehe nach dem Ausmultiplizieren die einzelne 1 ab. Teile alle übrigen Summanden durch zwei."})],
    hint:"(2k + 1)² = 4k² + 4k + 1. Was steht in der Klammer, wenn du aus den ersten beiden Summanden 2 ausklammerst?",
    solution:"25 = 2 · 12 + 1. Allgemein ist (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1. Der Klammerwert zählt die Paare. Auch k = −3 ergibt zwölf Paare, denn (−5)² = 25."},
   proof({tag:"Folgerung",title:"Ein gerades Quadrat verlangt eine gerade Grundzahl",
    question:"Begründe die Aussage für alle ganzen n. Beweise zuerst, was bei einer ungeraden Grundzahl passiert. Eine der Karten zeigt nur die umgekehrte Richtung.",
    cards:{
      conclude:{text:"Ist n² gerade, scheidet ein ungerades n aus. Als ganze Zahl muss n also gerade sein.",needs:["odd"]},
      forward:{text:"Bei geradem n ist auch n² gerade. Damit ist der Rückweg automatisch bewiesen.",error:"Das zeigt die umgekehrte Richtung. Du musst ausschließen, dass eine ungerade Zahl ein gerades Quadrat hat."},
      expand:{text:"Ausmultipliziert ist n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.",needs:["start"]},
      start:{text:"Für beliebiges ungerades n gibt es ein ganzes k mit n = 2k + 1."},
      odd:{text:"2k² + 2k ist ganz. Daher lässt n² den Rest 1 bei Division durch 2 und ist ungerade.",needs:["expand"]}
    },
    hint:"Nimm für einen Moment an, die Grundzahl eines geraden Quadrats sei ungerade. Was sagt die erste Aufgabe dann über ihr Quadrat?",
    solution:"Für ungerades n = 2k + 1 gilt n² = 2(2k² + 2k) + 1. Also ist das Quadrat jeder ungeraden ganzen Zahl ungerade. Ein gerades Quadrat kann deshalb nur von einer geraden ganzen Zahl stammen.",
    criteria:["Ich beginne mit einer beliebigen ungeraden ganzen Zahl.","Ich zeige durch Ausmultiplizieren den Rest eins beim Quadrieren.","Ich schließe daraus ausdrücklich auf die Grundzahl eines geraden Quadrats."]})],
  ending:"Das ist eine Kontraposition. Um von geradem n² auf gerades n zu schließen, haben wir von ungeradem n auf ungerades n² geschlossen."});
