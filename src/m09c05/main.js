import { sequence } from "../../shared/math/stage/sequence.js";
import { factors } from "../../shared/math/view/powers.js";
import { baseline,walk } from "../../shared/math/view/walk.js";
import { line,group,label,box } from "../../shared/math/view/draw.js";

function write(ctx,p,s,y,color=p.ink,size=38){
  label(ctx,s,380,y,{size,color,face:"Fraunces"});
}
function product({ctx,p,m,index}){
  write(ctx,p,index<2?"a³ · a²":"a³ · a² = a⁵",63);
  factors(ctx,p,"a",5,{y:182,space:99,show:i=>i<3?1:m.stagger(i-3,1.3,6,1.2),color:i=>i<3?p.mark:p.other});
  for(const [i,x,n,d] of [[0,281,3,p.mark],[1,528.5,2,p.other]]){
    group(ctx,{opacity:m.stagger(i,7,0,1.5)},()=>{
      const L=99*n/2-9;
      line(ctx,[[x-L,236],[x-L,249],[x+L,249],[x+L,236]],d,3);
      label(ctx,n+" Faktoren",x,280,{size:27,color:d});
    });
  }
  group(ctx,{opacity:m.range(16,19)},()=>write(ctx,p,"3 + 2 = 5",352,p.ink));
}
function divide({ctx,p,m,index}){
  const cut=i=>i<2?m.stagger(i,2.1,7,1.5):0;
  write(ctx,p,"a² : a⁵",47);
  factors(ctx,p,"a",2,{x:245,y:128,space:90,cut});
  factors(ctx,p,"a",5,{y:252,space:90,cut,color:()=>p.other});
  line(ctx,[[156,190],[604,190]],p.ink,3.8);
  group(ctx,{opacity:m.range(12,15)},()=>write(ctx,p,index<3?"1/a³":"1/a³ = a⁻³",344,p.mark));
}
function bundles({ctx,p,m}){
  write(ctx,p,"(a²)³",69);
  factors(ctx,p,"a",6,{y:173,groupSize:2,show:i=>m.stagger(Math.floor(i/2),3.1,0,1.9),
    color:i=>Math.floor(i/2)%2?p.other:p.mark,space:102});
  for(let i=0;i<3;i++)group(ctx,{opacity:m.stagger(i,3.1,0,1.9)},()=>{
    label(ctx,"a²",176+204*i,270,{size:32,color:i%2?p.other:p.mark});
  });
  group(ctx,{opacity:m.range(12,15)},()=>write(ctx,p,"2 + 2 + 2 = 2 · 3 = 6",348));
}
function backwards({ctx,p,m,index}){
  const cases=[
    ["a³ · a⁻⁵",3,-2,"3 + (−5) = −2"],
    ["a³ : a⁻²",3,5,"3 − (−2) = 5"],
    ["(a²)⁻²",0,-4,"2 · (−2) = −4"]
  ];
  const [s,a,b,out]=cases[index];
  const at=baseline(ctx,p,{from:-5,to:6,y:230});
  write(ctx,p,s,50);
  const u=m.range(index*9,index*9+4);
  if(index<2)walk(ctx,p,at,{a,b,y:230,lane:153,progress:u});
  else for(let j=0;j<2;j++)walk(ctx,p,at,{a:-2*j,b:-2*(j+1),y:230,lane:153,color:j?p.other:p.mark,progress:m.stagger(j,2,18,2)});
  group(ctx,{opacity:m.stagger(index,9,4,1)},()=>write(ctx,p,out,333));
}
function guard({ctx,p,index,m}){
  for(const [i,s] of ["2² + 2³ = 4 + 8 = 12","2² · 2³ = 4 · 8 = 32","12 ≠ 32"].entries()){
    group(ctx,{opacity:m.stagger(i,4,0,1)},()=>{
      const y=86+111*i;
      if(index===1&&i===2)box(ctx,242,y-38,276,76,p.glow,16);
      write(ctx,p,s,y,i===0?p.other:p.ink,42);
    });
  }
}
sequence([
 {paper:"linen",paint:product,lines:[
   [0,"Wähle eine positive Zahl a. Drei gleiche Faktoren a schreiben wir als a hoch drei."],
   [7,"Multipliziere diese Potenz mit a zum Quadrat. Zwei weitere Faktoren kommen hinten dazu. Die Basis bleibt dieselbe."],
   [15,"Wir zählen fünf Faktoren. Beim Multiplizieren gleicher Basen addieren sich die Exponenten.","a³ · a² = a⁵"],
   [23,"Für m und n positive ganze Zahlen hängen wir entsprechend zwei Ketten aneinander. Zusammen haben sie m plus n Faktoren.","aᵐ · aⁿ = aᵐ⁺ⁿ"]
 ]},
 {paper:"tide",paint:divide,lines:[
   [32,"Was geschieht, wenn wir die kleinere Potenz durch die größere teilen? Oben liegen zwei Faktoren, unten fünf.","a² : a⁵"],
   [40,"Weil a positiv ist, dürfen wir jeweils einen Faktor oben und unten kürzen. Jeder dieser Quotienten ergibt eins."],
   [48,"Oben bleibt die Eins. Unten bleiben drei Faktoren. Der ganze Bruch ist der Kehrwert von a hoch drei."],
   [56,"Die zwei Schritte nach oben und fünf zurück enden drei unter null. Beim Dividieren ziehen wir den zweiten Exponenten ab.","aᵐ : aⁿ = aᵐ⁻ⁿ"]
 ]},
 {paper:"meadow",paint:bundles,lines:[
   [65,"Jetzt steht die dritte Potenz außen um eine Klammer. Der ganze Inhalt ist ein Faktor. Er kommt dreimal vor.","(a²)³"],
   [73,"In jeder der drei Gruppen stecken zwei Faktoren a. Zähle sie einzeln und dann gruppenweise."],
   [81,"Die innere Zahl m nennt die Gruppengröße. Die äußere Zahl n nennt die Anzahl der Gruppen. Wir multiplizieren die Exponenten.","(aᵐ)ⁿ = aᵐⁿ"]
 ]},
 {paper:"linen",paint:backwards,lines:[
   [90,"Negative Exponenten bedeuten Schritte zurück. Auf der Zahlengeraden stehen hier die Exponenten. Von drei gehen wir fünf nach links.","a³ · a⁻⁵ = a⁻²"],
   [99,"Dividieren wir durch einen Kehrwert, drehen wir die Richtung noch einmal um. Drei minus minus zwei ist fünf.","a³ : a⁻² = a⁵"],
   [108,"Eine äußere minus zwei bedeutet zweimal den Kehrwert der Klammer als Faktor. Zweimal zwei Schritte nach links ergibt minus vier.","(a²)⁻² = a⁻⁴"]
 ]},
 {paper:"clay",paint:guard,lines:[
   [117,"Eine Grenze der Regeln. Bei einer Summe können wir keine Faktorenketten aneinanderhängen. Rechne zwei zum Quadrat plus zwei hoch drei."],
   [128,"Die Summe ist zwölf. Das Produkt ist zweiunddreißig. Prüfe deshalb immer zuerst das Rechenzeichen und die Basis.","a² + a³ = a² · (1 + a)"]
 ]}
],{cover:82});
