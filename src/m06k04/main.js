import { sequence } from "../../shared/math/stage/sequence.js";
import { trialPair } from "../../shared/math/scenes/trial-pair.js";
import { group,box,line } from "../../shared/math/view/draw.js";
import { frac,notation } from "../../shared/math/view/notation.js";

const {trials,beds,bars,stage,word}=trialPair([[8,10,5],[12,20,5]]);
const cream="#fff7d4",ink="#123b36";
function sowing({ctx,m,index}){
  beds(ctx,{current:index===0?-1:index<3?0:index<5?1:-1,
    growth:({i},j)=>m.stagger(m.reduced?0:Math.floor(j/3),.52,i?23.36:7.8,3.8),
    title:q=>q.name+"   ·   "+q.n+" Samen",marks:index===2||index>=4,
    footer:["Gleicher Tag, zwei Beete","Wann zählt ein Samen als gekeimt?","A   ·   8 von 10",
      "B hat doppelt so viele Plätze","B   ·   12 von 20","B liefert vier Pflanzen mehr"][index]});
}
function length({ctx,m,index}){
  const u=m.range(9.47,15.14);
  bars(ctx,{equal:u,progress:m.range(.25,1.58),
    footer:index===0?"Jedes Kästchen steht für einen Samen":index===1?"Beide Streifen werden gleich lang":"Jeder Streifen steht für sein ganzes Beet"});
  group(ctx,{opacity:m.range(16.1,19.5)},()=>{
    for(const [x,y] of [[581.4,118],[480.8,252]])line(ctx,[[x,y-6],[x,y+58]],cream,5.5);
    line(ctx,[[581.4,177],[581.4,246]],cream,2.4,[4,6]);
  });
}
function twentieths({ctx,p,m,index}){
  const split=m.range(.6,5.73);
  bars(ctx,{equal:1,caption:q=>q.i||index===0?q.text:"16 von 20 gleich großen Teilen",
    footer:"",top:87,step:118});
  for(let i=0;i<10;i++){
    const x=179+503*(i+.5)/10;
    line(ctx,[[x,87],[x,87+51*split]],i<8?cream:ink,2.3);
  }
  const eq=index<2?[frac(8,10),"=",frac(16,20)]:[frac(16,20),">",frac(12,20)];
  group(ctx,{opacity:m.range(6.6,8.4)},()=>notation(ctx,p,eq,380,322,{size:41,width:486,height:107,ink:cream}));
}
function hundreds({ctx,m,index}){
  stage(ctx);
  for(const q of trials){
    const t=m.range(q.i?7.53:.51,q.i?12.62:5.86);
    const x=q.x-103,y=85,s=20.6;
    word(ctx,q.name+" · "+q.text,q.x,51,{color:q.accent});
    for(let i=0;i<100;i++){
      const f=Math.floor(t*q.percent.number());
      const col=i%10,row=Math.floor(i/10);
      box(ctx,x+col*s,y+row*s,s-1.6,s-1.6,i<f?q.accent:"#496358",1.3);
    }
    if(t===1)word(ctx,q.rate,q.x,341,{color:q.accent,size:43});
  }
  if(index===2){
    line(ctx,[[318,85+6*20.6],[318,85+8*20.6]],cream,5);
    for(const y of [6,8])line(ctx,[[312,85+y*20.6],[325,85+y*20.6]],cream,4);
  }
}
function result({ctx,index}){
  if(!index)beds(ctx,{title:q=>q.name+"   ·   "+q.k+" Pflanzen",footer:"Wie viele können wir umsetzen?",marks:true});
  else bars(ctx,{caption:q=>q.text+"   ·   "+q.rate,footer:"Welcher Anteil ist hier gekeimt?"});
}
sequence([
  {paint:sowing,paper:"night",lines:[
    [0,"Am gleichen Tag säen wir in Beet A zehn Samen und in Beet B zwanzig. Jeder Samen hat einen eigenen Platz."],
    [7,"Nach einer Woche zählen wir die Plätze mit einem sichtbaren Keimling. Für beide Beete gilt dieselbe Regel."],
    [15,"In A sehen wir acht Pflanzen. Zwei Samen sind bisher nicht aufgegangen. Acht ist die absolute Häufigkeit für „gekeimt“ in A."],
    [23,"In Beet B gibt es vier Reihen mit je fünf Plätzen. Schaue genau hin. Wie viele davon tragen einen Keimling?"],
    [30,"Zwölf der zwanzig Samen sind gekeimt. Acht bleiben in unserer Zählung ohne Keimling."],
    [37,"Brauchen wir möglichst viele Pflanzen zum Umsetzen? Dann liefert B mehr. Zwölf sind vier mehr als acht.","12 − 8 = 4"]
  ]},
  {paint:length,paper:"night",lines:[
    [45,"Ein Kästchen steht für einen Samen. Schraffiert sind die gekeimten. B hat doppelt so viele Plätze wie A."],
    [53,"Jetzt fragen wir nach dem Anteil. Beide ganzen Beete bekommen gleich lange Streifen. Nur der Maßstab ändert sich."],
    [61,"Die acht Pflanzen füllen einen größeren Teil von A als die zwölf von B. Der Anteil am jeweiligen Ganzen heißt relative Häufigkeit."]
  ]},
  {paint:twentieths,paper:"night",lines:[
    [69,"Zum Vergleichen teilen wir jedes Zehntel von A in zwei Hälften. Die schraffierte Länge bleibt genau gleich."],
    [77,"Acht Zehntel sind sechzehn Zwanzigstel. Wir haben die Einteilung verfeinert. In Beet A stehen weiter acht Pflanzen."],
    [85,"Jetzt sind die Teile gleich groß. Sechzehn Zwanzigstel in A sind mehr als zwölf Zwanzigstel in B."]
  ]},
  {paint:hundreds,paper:"night",lines:[
    [93,"Ein Prozent ist ein Hundertstel. Acht Zehntel entsprechen acht vollen Reihen von je zehn Kästchen. Das sind 80 Prozent."],
    [101,"Für B erweitern wir zwölf Zwanzigstel mit fünf. Sechzig der hundert Kästchen sind gefüllt. Das sind 60 Prozent."],
    [108,"Zwei volle Reihen liegen dazwischen. Die beobachteten Keimanteile unterscheiden sich um 20 Prozentpunkte."]
  ]},
  {paint:result,paper:"night",lines:[
    [115,"Für die Anzahl fragen wir, wie viele Pflanzen da sind. In diesem Versuch liefert B zwölf, A acht."],
    [122,"Beim Anteil liegt A mit 80 Prozent vorn. Ob die Sorte der Grund war, können wir aus den Zahlen allein nicht sagen."]
  ]}
],{cover:43});
