import { sequence } from "../../shared/math/stage/sequence.js";
import { vessel } from "../../shared/math/models/water.js";
import { recover,portionOf } from "../../shared/math/models/percent.js";
import { glass } from "../../shared/math/view/vessel.js";
import { fraction } from "../../shared/math/view/algebra.js";
import { reference } from "../../shared/math/view/reference.js";
import { label,box,line,group,brace } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";
import { derivation } from "../../shared/math/view/reason.js";
import { mix } from "../../shared/math/core/numbers.js";

const full=recover(24,75).number(),part=portionOf(full,75).number();
const jug=vessel("cylinder",91,255);
const windowLight=landscape();
function test({ctx,p,m,index,data}){
  windowLight(ctx,760,400,"lake",77);
  box(ctx,37,35,686,329,"#fffcedaf",30);
  const x=215,finish=data==="test";
  const fill=finish?mix(1,part/full,m.range(2,7)):part/full;
  glass(ctx,{model:jug,x,y:324,height:255,volume:jug.capacity*fill});
  if(index>0||finish){
    for(let i=1;i<4;i++)group(ctx,{opacity:m.stagger(i-1,.35,0,1.3)},()=>{
      const y=324-i*255/4;
      line(ctx,[[x-88,y],[x+88,y]],p.ink,1.9,[6,6]);
    });
  }
  const end=324-255*fill;
  line(ctx,[[x+95,end],[358,end]],p.ink,2.4);
  const now=finish&&fill===1?"32 l":fill===.75?"24 l":"";
  label(ctx,now,408,end,{size:35,color:p.ink});
  label(ctx,finish||index>0?"100 %":"? l",551,78,{size:39,color:p.other});
  label(ctx,finish&&fill>.75?"":"75 %",565,136,{size:40,color:p.mark});
  label(ctx,finish?"Probe":index>0?"3 von 4":"",535,264,{size:39,color:p.ink,face:"Fraunces"});
}
function blocks({ctx,p,m,index}){
  const first=index===0,missing=index<3;
  const n=missing?3:4;
  const k=m.range(24,28);
  reference(ctx,p,{x:72,w:616,y:148,h:96,share:.75,parts:4,tip:false,whole:false});
  label(ctx,index<3?"100 %  ·  ? l":"100 %  ·  32 l",380,48,{color:p.ink,size:34});
  brace(ctx,72,688,98,-22,p.ink,2.4);
  for(const [j,z] of [0,1,2,3].entries()){
    const x=149+j*154;
    if(j===3)group(ctx,{opacity:k,y:-54*(1-k)},()=>box(ctx,x-76,149,152,94,p.glow));
    label(ctx,"25 %",x,122,{size:24,color:p.ink});
    if(j===3||!first)label(ctx,j===3&&!k?"?":"8 l",x,196,{size:36,color:j===3?p.ink:p.paper});
  }
  if(first)label(ctx,"24 l",303,195,{size:38,color:p.paper});
  brace(ctx,72,72+n*154,257,22,p.mark,3);
  const a=["75 %  ·  24 l","24 l : 3 = 8 l je Stück","8 l + 8 l + 8 l","4 · 8 l = 32 l"][index];
  label(ctx,a,380,327,{size:38,color:p.mark,face:"Fraunces"});
}
function rule({ctx,p,index,m}){
  const steps=[
    [0,[["G","G","other"],["mul","·"],["r","0,75","mark"],["e","="],["w","24 l"]],"Vom Ganzen zum Teil"],
    [10,[["G","G","other"],["e","="],["w","24 l"],["div",":"],["r","0,75","mark"]],"Den Faktor durch Teilen rückgängig machen"],
    [19,[["G","G","other"],["e","="],["w","24 l"],["div","·"],["r","4/3","mark"]],"Durch drei Viertel teilen"],
    [28,[["G","G","other"],["e","="],["w","32 l"]],"Das fehlende Viertel ist wieder da"]
  ];
  derivation(ctx,p,m,steps);
}
function letters({ctx,p,m,index}){
  const on=index>=1,zero=index>=3;
  const text=(s,x,y,color=p.ink,size=44)=>label(ctx,s,x,y,{size,color,face:"Fraunces"});
  if(zero){
    for(const [i,n] of [32,48].entries()){
      const x=205+350*i;
      glass(ctx,{model:vessel("cylinder",72,n*4),x,y:284,height:n*4,volume:0});
      text(n+" l",x,42,p.other,32);
      text("0 % davon sind 0 l",x,336,p.mark,28);
    }
    return;
  }
  const f=on?m.range(9,11):0;
  group(ctx,{opacity:1-f,y:-82*f},()=>{
    text("W",166,193,p.other);text("=",244,193);
    text("G",331,193,p.mark);text("·",407,193);fraction(ctx,"p",100,502,193,p,41);
  });
  group(ctx,{opacity:f,y:82*(1-f)},()=>{
    text("G",194,193,p.mark);text("=",267,193);text("W",350,193,p.other);
    text(":",418,193);fraction(ctx,"p",100,512,193,p,41);
  });
  if(index>=2)text("p > 0",379,333,p.mark,35);
  else if(f===0||f===1)text("p = 75",379,333,p.mark,35);
}
sequence([
 {paint:test,paper:"tide",lines:[
  [0,"Von der Skala am Wasserspeicher ist nur eine Marke geblieben. 24 Liter sind eingefüllt. Daneben steht 75 %."],
  [9,"Das Gefäß hat überall denselben Querschnitt. Gleich hohe Schichten enthalten also gleich viel Wasser."],
  [18,"75 Hundertstel sind drei Viertel. Unsere 24 Liter füllen drei von vier gleich großen Schichten.","75/100 = 3/4"]
 ]},
 {paint:blocks,paper:"tide",lines:[
  [27,"Lege die Schichten im Bild nebeneinander. Drei blaue Stücke zusammen sind 24 Liter. Rechts fehlt ein Viertel."],
  [35,"Wie viel passt in eines? Die 24 Liter verteilen sich nur auf die drei bekannten Stücke.","24 l : 3 = 8 l"],
  [43,"Ein Viertel fasst also acht Liter. Das leere Stück ist genauso groß wie jedes der drei gefüllten."],
  [51,"Lege das vierte Stück dazu. Viermal acht Liter ergeben die volle Menge.","G = 32 l"]
 ]},
 {paint:rule,paper:"night",lines:[
  [60,"Gehen wir den Weg rückwärts. G steht für den Grundwert. Drei Viertel davon sind 24 Liter. Der Faktor für 75 % ist 0,75."],
  [70,"Mit 0,75 multiplizieren führt zum Teil. Um zum Ganzen zurückzukommen, teilen wir beide Seiten durch 0,75."],
  [79,"Durch drei Viertel teilen heißt mit vier Dritteln multiplizieren. Darin stecken genau die zwei Schritte aus dem Bild."],
  [88,"Zuerst durch drei teilen, dann mit vier multiplizieren. Wir erhalten wieder 32 Liter.","24 l · 4/3 = 32 l"]
 ]},
 {paint:letters,paper:"linen",lines:[
  [98,"Jetzt ersetzen wir die Zahlen durch ihre Rollen. W steht für die bekannte Teilmenge, p für die Zahl vor dem Prozentzeichen.","W = G · (p/100)"],
  [107,"Der ganze Bruch p durch hundert ist unser Faktor. Durch genau diesen Faktor teilen wir.","G = W : (p/100)"],
  [116,"Bei einer positiven Prozentangabe ist das eindeutig. Die Klammer hält den Divisor zusammen.","G = W : (p/100)   für p > 0"],
  [127,"Und bei null Prozent? Ein leerer Speicher enthält null Liter. Das passt zu 32 Litern Fassungsvermögen genauso wie zu 48."],
  [137,"Null Prozent und null Liter geben den Grundwert nicht preis. Durch null teilen wäre hier keine Rechnung."]
 ]},
 {paint:test,paper:"tide",lines:[
  [147,"Zum Schluss die Gegenprobe. Stell dir vor, der Speicher wäre mit allen 32 Litern gefüllt. Wir lassen ein Viertel ab.",null,"test"],
  [157,"Drei Viertel bleiben. Das sind 0,75 mal 32 Liter, genau die 24 Liter an der alten Marke.","32 l · 0,75 = 24 l","test"],
  [167,"Der Grundwert ist das Ganze. Wer den Teil und seinen Anteil kennt, kann das fehlende Ganze rekonstruieren.",null,"test"]
 ]}
],{cover:20});
