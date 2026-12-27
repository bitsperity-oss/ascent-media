import { sequence } from "../../shared/math/stage/sequence.js";
import { geometric } from "../../shared/math/models/series.js";
import { label,line,group,box } from "../../shared/math/view/draw.js";
import { slat } from "../../shared/math/material/slat.js";
import { notation,parens,frac,pow,tint } from "../../shared/math/view/notation.js";
import { sumSign } from "../../shared/math/view/sum.js";
import { equivalences } from "../../shared/math/view/equivalences.js";

function step({ctx,p,m,index}){
  const series=geometric(1,2);
  const x=i=>110+i*130;
  for(let i=0;i<5;i++){
    const u=series.term(i).number(),t=m.stagger(i,1.1,0,1.2);
    box(ctx,x(i)-45,253-u*12*t,90,u*12*t,p.other,4);
    group(ctx,{opacity:t},()=>label(ctx,String(u),x(i),220-u*12,{color:p.ink,size:30}));
    label(ctx,"k = "+i,x(i),285,{color:p.ink,size:23});
  }
  line(ctx,[[37,254],[718,254]],p.ink,2.1);
  if(index)notation(ctx,p,index===1?[1,"+",2,"+",4,"+",8,"+",16,"=","?"]:[1,"+",2,"+",pow(2,2),"+",pow(2,3),"+",pow(2,4)],380,355,{size:35});
}
const terms=["1","q","q²","q³","q⁴","q⁵"];
function shift({ctx,p,m,index}){
  const place=i=>145+i*104;
  for(const [j,y] of [104,215].entries()){
    const k=j?m.range(7,11):1;
    group(ctx,{opacity:k},()=>{
      label(ctx,j?"qS":"S",60,y,{size:31,color:p.ink,face:"Fraunces"});
      for(let i=0;i<5;i++){
        const id=i+j;
        const u=j?m.range(7,12):0;
        const cut=id>0&&id<5?m.stagger(id-1,2,24,1.5):0;
        slat(ctx,place(i+u),y,terms[id],{w:86,h:58,size:33,cut,seed:14+i,tint:j?"#aef6dd":"#ffdc93",opacity:1-cut*m.range(34,37)*.82});
      }
    });
  }
  if(index<2)label(ctx,index===0?"5 Glieder":"mit q multipliziert",380,330,{size:33,color:p.ink});
  else{
    line(ctx,[[30,270],[714,270]],p.ink,2.3);
    label(ctx,"−",19,215,{size:30,color:p.mark});
    if(index>=4)notation(ctx,p,["S − qS","=",1,"−",pow("q",5)],380,340,{size:41});
    else if(index>=3)label(ctx,"gleiche Spalten",380,337,{size:31,color:p.ink});
  }
}
function general({ctx,p,m}){
  sumSign(ctx,p,"k = 0","n − 1",pow("q","k"),380,71,{size:40});
  const ends=["1 + q + … +",pow("q","n − 1")];
  const right=["q + … +",pow("q","n − 1"),"+",pow("q","n")];
  notation(ctx,p,["S","=",...ends],380,183,{size:36});
  group(ctx,{opacity:m.range(7,9)},()=>notation(ctx,p,["qS","=",...right],380,254,{size:36,ink:p.other}));
  group(ctx,{opacity:m.range(15,17)},()=>notation(ctx,p,["S − qS","=",tint(1,p.mark),"−",tint(pow("q","n"),p.mark)],380,344,{size:39}));
}
function isolate({ctx,p,m}){
  const rhs=["1 −",pow("q","n")];
  equivalences(ctx,p,m,["S − qS","=",...rhs],[
    [0,"⇔","S ausklammern",[parens("1 − q"),"S","=",...rhs]],
    [9,"⇔","Durch 1 − q teilen",["S","=",frac(rhs,"1 − q")]],
    [19,"⇔","q − 1 statt 1 − q",["S","=",frac([pow("q","n"),"− 1"],"q − 1")]]
  ],{domain:"Hier ist q ≠ 1 und n eine positive ganze Zahl"});
}
function example({ctx,p,index,beat}){
  const half=index>=2;
  const r=half?frac(1,2):2;
  const b=half?parens(r):r;
  sumSign(ctx,p,"k = 0",4,pow(b,"k"),380,76,{size:43,height:133});
  notation(ctx,p,["S","=",frac(["1 −",pow(b,5)],["1 −",r])],380,223,{height:127});
  if(index%2===1)group(ctx,{opacity:beat.range(0,1.3)},()=>notation(ctx,p,half?["S","=",frac("31/32","1/2"),"=",frac(31,16)]:["S","=",frac("−31","−1"),"=",31],380,341,{size:39,ink:p.mark}));
}
function equal({ctx,p,m,index}){
  const zero=index>=2;
  for(let i=0;i<6;i++)group(ctx,{opacity:m.stagger(i,.77,0,.7)},()=>{
    const x=88+i*117;
    slat(ctx,x,123,zero&&i?"0":"1",{w:90,seed:77+i,size:46,tint:"#ffe6a5"});
    label(ctx,"k = "+i,x,205,{color:p.other,size:24});
  });
  group(ctx,{opacity:m.range(4.5,6)},()=>notation(ctx,p,zero?"S = 1":index===1?"S = n":"S = 6",380,308,{size:56,ink:p.mark}));
}
sequence([
 {paint:step,paper:"meadow",lines:[
  [0,"Ein Kiesel, dann zwei, vier, acht, sechzehn. Die Zahl in jedem Schritt ist doppelt so groß wie im vorigen."],
  [8,"Jetzt zählen wir alle fünf Gruppen zusammen. Bisher half die umgekehrte Reihenfolge. Hier würden die Paare 17 und 10 ergeben."],
  [17,"Was passiert, wenn wir die Summe stattdessen verdoppeln? Jeder Summand wird genau zum nächsten.","2 · 2ᵏ = 2ᵏ⁺¹"]]},
 {paint:shift,paper:"linen",lines:[
  [26,"Ersetzen wir die Zwei durch einen festen Faktor q. Auf den Holztafeln stehen die fünf Summanden von S.","S = 1 + q + q² + q³ + q⁴"],
  [33,"Kopieren wir die Reihe und multiplizieren jeden Eintrag der Kopie mit q. Jeder Exponent steigt um eins. Wir rücken die Kopie nach rechts.","qS = q + q² + q³ + q⁴ + q⁵"],
  [42,"Jetzt ziehen wir die gesamte untere Zeile von der oberen ab. Das Minuszeichen gilt für jeden Summanden unten.","S − qS"],
  [50,"Oben q und unten q heben sich auf. Dasselbe passiert mit q², q³ und q⁴."],
  [60,"Links bleibt die Eins stehen. Rechts steht nur unten ein Eintrag. Deshalb kommt q⁵ mit einem Minuszeichen in die Differenz.","S − qS = 1 − q⁵"]]},
 {paint:general,paper:"tide",lines:[
  [70,"Bei n Summanden ab Exponent null lautet der letzte Exponent n − 1. Das Summenzeichen umfasst beide Grenzen.","S = 1 + q + … + qⁿ⁻¹"],
  [77,"Die zweite Zeile beginnt mit q und endet bei q hoch n. Alle Exponenten von 1 bis n − 1 kommen doppelt vor."],
  [85,"Die Mittelstücke fallen beim Subtrahieren heraus. Das gilt auch bei nur einem Summanden. Dann gibt es kein Mittelstück.","S − qS = 1 − qⁿ"]]},
 {paint:isolate,paper:"linen",lines:[
  [95,"Links steckt S in beiden Produkten. Mit dem Verteilungsgesetz klammern wir es aus.","(1 − q)S = 1 − qⁿ"],
  [104,"Wann dürfen wir durch 1 − q teilen? Genau dann, wenn q nicht 1 ist. Diesen Fall behandeln wir gleich separat."],
  [114,"Auch die umgekehrte Schreibweise kommt vor. Zähler und Nenner wechseln beide ihr Vorzeichen. Der Quotient bleibt gleich."]]},
 {paint:example,paper:"clay",lines:[
  [123,"Zurück zu den fünf Gruppen. Setze q = 2 und n = 5 ein. Der Exponent oben in der Formel ist die Anzahl, nicht der letzte Index."],
  [131,"Im Zähler steht 1 − 32, im Nenner 1 − 2. Die Summe ist 31. Das stimmt auch beim einzeln Addieren."],
  [139,"Auch bei fortgesetztem Halbieren geht es. Für q = ½ steht im Zähler 1 − 1/32, im Nenner ½."],
  [147,"Durch ein Halb teilen verdoppelt den Zählerwert. Die fünf Summanden reichen bis zu einem Sechzehntel.","1 + ½ + ¼ + ⅛ + 1/16 = 31/16"]]},
 {paint:equal,paper:"linen",lines:[
  [155,"Jetzt q = 1. Der Bruch würde 0 durch 0 verlangen. Schauen wir in die ursprüngliche Summe. Bei sechs Summanden zählen wir sechs Einsen."],
  [165,"Bei n Summanden ist die Summe dann n. Ein anderer Startwert a multipliziert jedes Glied und damit die ganze Summe.","a + a + … + a = n · a"],
  [175,"Bei q = 0 beginnen wir wie vereinbart mit 1. Jedes weitere Glied entsteht durch Multiplikation mit null. Es bleibt genau die Eins.","1 + 0 + … + 0 = 1"]]}
],{cover:56});
