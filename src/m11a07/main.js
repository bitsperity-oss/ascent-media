import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { growthTerm } from "../../shared/math/tasks/growth-rule.js";
import { lighthouse } from "../../shared/math/material/lighthouse.js";
import { geometric } from "../../shared/math/models/series.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { notation,pow,frac,sub,parens } from "../../shared/math/view/notation.js";
import { box,line,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const light=lighthouse(),blinks=geometric(8,new Q(1,2),1);
const S=blinks.sum,total=blinks.first.div(new Q(1).sub(blinks.ratio));
const rest=n=>total.sub(S(n));
function skyline({ctx}){
  light(ctx);
  for(let n=1;n<=4;n++){
    const a=blinks.term(n).number();
    const x=52+43*S(n-1).number(),w=43*a;
    box(ctx,x,302,w,53,n%2?"#ffe597":"#edb75f",2,"#5e341b");
    label(ctx,a+" s",x+w/2,329,{size:29,color:"#35211a",max:w-6});
  }
  label(ctx,"…",727,332,{color:"#fff3c9",size:32});
}
function magnifier({ctx,p,model}){
  const n=model.done?7:4,origin=S(n).number(),scale=630/rest(n).number();
  label(ctx,"Ausschnitt nach "+n+" Signalen",380,50,{color:p.ink,size:32,face:"Fraunces"});
  for(let k=0;k<8;k++){
    const x=65+scale*(S(n+k).number()-origin),width=scale*blinks.term(n+k+1).number();
    box(ctx,x,154,width,95,k%2?p.other:p.glow,0,p.paper);
    if(k<3)label(ctx,n+k+1,x+width/2,201,{color:k%2?p.paper:p.ink,size:32});
  }
  line(ctx,[[65,141],[65,120],[695,120],[695,141]],p.ink,2.4);
  label(ctx,model.done?"Rest  1/8 s":"gesamter Rest",380,92,{color:p.mark,size:24});
  label(ctx,model.done?"Signal 8 allein · 1/16 s":"Signal 5 nimmt die Hälfte ein",380,319,{color:p.ink,size:31});
}
function shoreClock({ctx,p,model}){
  const k=27.4,x=66,count=model.done?8:4;
  label(ctx,model.done?"Vom ersten bis zum achten Signal":"Zwischen zwei Signalen bleibt es dunkel",380,48,{size:30,face:"Fraunces",color:p.ink});
  line(ctx,[[x,190],[710,190]],p.ink,2);
  for(let n=1;n<=count;n++){
    const from=S(n-1).number()+n-1;
    box(ctx,x+k*from,118,Math.max(2,k*blinks.term(n).number()),70,p.glow,2);
    if(n<4)label(ctx,"1 s",x+k*(S(n).number()+n-.5),219,{size:21,color:p.ink});
  }
  if(!model.done){label(ctx,"…",672,154,{size:40,color:p.ink});label(ctx,"Was zeigt die Uhr?",380,315,{size:31,color:p.mark});return;}
  const light=k*S(8).number();
  box(ctx,x,262,light,50,p.glow,2);
  box(ctx,x+light,262,k*7,50,p.other,2);
  label(ctx,"Licht "+decimal(S(8).number(),4)+" s",x+light/2,345,{size:26,color:p.ink});
  label(ctx,"Pausen 7 s",x+light+k*3.5,345,{size:26,color:p.ink});
}
exercise({decoration:false,
  lead:"Im Modell leuchtet das erste Signal 8 s, jedes weitere halb so lange wie das vorige. Wir addieren nur die hellen Zeiten. Die Streifen zeigen die Dauer, das Bild selbst bleibt ruhig.",
  steps:[{tag:"Modell",title:"Nummer und Dauer",question:"Nummeriere ab n = 1. Gib die Dauer d(n) des n-ten Signals in Sekunden als Produkt mit einer Potenz an, etwa in der Schreibweise a*q^(n−1). Bestimme die Summe der ersten vier Zeiten.",
    paper:"night",paint:skyline,alt:"Ein Leuchtturm und vier Zeitstreifen mit 8, 4, 2 und 1 Sekunde.",
    fields:[
      growthTerm("rule","d(n) in s","n",{a:16,q:.5},{name:"d",wrong:"Prüfe d(1) = 8 und d(2) = 4. Beim ersten Signal wurde noch nicht halbiert."}),
      number("four","Teilsumme T₄",S(4),{unit:"s",wrong:"Addiere alle vier Streifen, nicht nur den letzten."})],
    hint:"Vom ersten bis zum n-ten Signal wird n − 1 Mal halbiert.",
    solution:"d(n) = 8 · (1/2)ⁿ⁻¹ Sekunden. Die ersten vier Signale ergeben 8 + 4 + 2 + 1 = 15 Sekunden."},
  {tag:"Grenzwert",title:"Welche Summe hat kein letztes Glied?",question:"Tₙ ist die Leuchtzeit der ersten n Signale. Nutze die Formel für die endliche geometrische Summe. Wie groß wird die gesamte Leuchtzeit im Grenzwert?",
    paper:"linen",alt:"Tₙ ist achtmal die Summe von 1 bis zur Potenz (1/2) hoch n minus eins.",
    paint({ctx,p,model}){
      const half=parens(frac(1,2));
      notation(ctx,p,[sub("T","n"),"= 8 ·",parens(["1 +",frac(1,2),"+ … +",pow(half,"n − 1")])],380,118,{size:44});
      notation(ctx,p,model.done?["= 16 ·",parens(["1 −",pow(half,"n")])]:["n","Summanden"],380,283,{size:44,ink:p.mark});
    },
    fields:[
      choice("part","Teilsumme in Sekunden",{less:"8 · (1 − (1/2)ⁿ)",early:"16 · (1 − (1/2)ⁿ⁻¹)",good:"16 · (1 − (1/2)ⁿ)"},"good",{wrong:"Setze n = 1 ein. In der Formel gilt außerdem 1 − q = 1/2."}),
      number("time","Gesamte Leuchtzeit",total,{unit:"s",wrong:"Der Potenzterm nähert sich 0. Welcher Faktor bleibt vor der Klammer?"}),
      choice("why","Begründung",{zero:"Wegen 2ⁿ ≥ n + 1 gilt 0 < 1/2ⁿ ≤ 1/(n + 1) → 0.",finish:"Irgendwann ist der letzte Blitz genau null Sekunden lang.",small:"Wenn Glieder gegen null gehen, hat ihre Summe immer einen endlichen Grenzwert."},"zero",{wrong:"Kleine Einzelglieder alleine genügen nicht. Untersuche den Potenzterm in der Teilsumme."})],
    hint:"In Tₙ endet die Liste beim Exponenten n − 1. In der verschobenen Zeile taucht deshalb noch die n-te Potenz auf.",
    solution:"Tₙ = 8(1 − (1/2)ⁿ)/(1 − 1/2). Aus 2ⁿ = (1 + 1)ⁿ ≥ 1 + n folgt, dass der Rest 16/2ⁿ gegen null geht. Die unendliche Summe ist der Grenzwert 16 s der Teilsummen. Kein endliches n liefert schon 16 s."},
  {tag:"Schwelle",title:"Weniger als eine Zehntelsekunde",question:"Nach wie vielen vollständigen Signalen fehlen erstmals zusammen weniger als 0,1 s? Belege die kleinste Anzahl durch die Restzeiten unmittelbar davor und danach.",
    paint:magnifier,alt:"Vergrößerter Rest nach vier Signalen. Das fünfte füllt die Hälfte davon.",paper:"tide",
    fields:[
      number("count","Kleinste Anzahl",8,{wrong:"Unterscheide den nächsten Blitz vom ganzen Rest. Löse 16/2ⁿ < 0,1."}),
      number("before","Rest nach einem Signal weniger",rest(7),{unit:"s",wrong:"Setze den Vorgänger deiner Anzahl in 16/2ⁿ ein."}),
      number("after","Rest nach der gesuchten Anzahl",rest(8),{unit:"s",wrong:"Der verbleibende Rest halbiert sich mit jedem weiteren Signal."})],
    hint:"2ⁿ muss größer als 160 sein. Prüfe zwei aufeinanderfolgende Zweierpotenzen.",
    solution:"Nach sieben Signalen fehlen "+decimal(rest(7).number())+" s, nach acht noch "+decimal(rest(8).number())+" s. Der Rest fällt streng. Erst nach acht Signalen ist er kleiner als 0,1 s. Der nächste Blitz nach sieben allein wäre bereits kurz genug."},
  {tag:"Rückbezug",title:"Was misst die Uhr am Ufer?",paper:"night",paint:shoreClock,alt:"Zeitachse mit vier immer kürzeren Lichtstreifen. Dazwischen liegt jeweils eine Sekunde Dunkelheit.",question:"Nun liegt zwischen zwei Signalen immer 1 s Dunkelheit. Die Stoppuhr läuft vom Beginn des ersten bis zum Ende des achten Signals. Was misst sie, und was geschieht bei beliebig vielen Signalen?",
    fields:[
      number("clock","Bis zum Ende des achten Signals",S(8).add(7),{unit:"s",wrong:"Acht Signale enthalten sieben Pausen. Nutze die Teilsumme, nicht die Grenzzeit."}),
      choice("limit","Grenze für die Stoppuhr",{fixed:"Sie bleibt unter 23 s, denn die Lichtdauer bleibt unter 16 s.",infinite:"Nach n Signalen sind n − 1 Pausen vergangen. Die Uhrzeit wächst unbegrenzt.",pause:"Die Pausen werden zusammen mit den Signalen halbiert."},"infinite",{wrong:"Die Dauer jeder Pause ist fest. Zähle sie getrennt von den Lichtstreifen."})],
    hint:"Von den 16 s Leuchtzeit fehlt noch der Rest nach acht Signalen. Dazu kommen die Pausen zwischen den Signalen.",
    solution:"15,9375 s Licht und 7 s Dunkelheit ergeben 22,9375 s. Bei n Signalen wächst allein die Pausenzeit auf n − 1 Sekunden. Die endliche Summe beschreibt nur die Leuchtzeit im idealisierten Modell. Eine echte Lampe hat zudem eine begrenzte Schaltgeschwindigkeit."}
  ]
});
