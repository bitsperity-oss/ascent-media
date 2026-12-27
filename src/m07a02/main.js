import { sequence } from "../../shared/math/stage/sequence.js";
import { arrayAt,moveCounters,countIn } from "../../shared/math/view/counters.js";
import { tree } from "../../shared/math/view/tree.js";
import { line,box,label,group,dot } from "../../shared/math/view/draw.js";
import { random } from "../../shared/math/core/numbers.js";
import { arrange,morph } from "../../shared/math/view/algebra.js";

const rng=random(247), title={face:"Fraunces",size:35};
const grid=(cols,dx)=>arrayAt(24,cols,{dx,y:201});
const three=grid(8,78),four=grid(6,72),two=grid(12,56);
const shore=four.map(([x,y])=>[x+(rng()-.5)*21,y+(rng()-.5)*23]);
function stones({ctx,p,m}){
  if(m.t<15){
    moveCounters(ctx,shore,three,m,{start:4,length:2.6,delay:.054,r:27,endRadius:30});
    for(let i=0;i<3;i++)group(ctx,{opacity:m.stagger(i,.7,7,.6)},()=>{
      box(ctx,67,86+i*78,626,73,null,24,p.mark);
      label(ctx,i+1,36,122+i*78,{size:31,color:p.mark});
    });
  }else if(m.t<27){
    moveCounters(ctx,three,four,m,{start:15.5,length:2.1,delay:.071,r:30,endRadius:27});
    for(let i=0;i<4;i++)group(ctx,{opacity:m.stagger(i,.48,19,.7)},()=>{
      box(ctx,161,57+i*72,438,71,null,18,p.other);
      label(ctx,i+1,128,93+i*72,{size:30,color:p.other});
    });
  }else{
    moveCounters(ctx,four,two,m,{start:27.4,length:2.4,r:27,endRadius:23});
    for(let i=0;i<2;i++)group(ctx,{opacity:m.stagger(i,.5,31,.7)},()=>{
      box(ctx,39,144+i*56,682,55,null,17,p.mark);
    });
  }
}
function branches({ctx,p,m}){
  const node=(text,x,y,at,parent,leaf=false)=>({text,x,y,at,parent,leaf});
  const first=[
    node(24,194,44,-2),node(3,78,130,1,0,true),node(8,271,130,1,0),
    node(2,189,218,8,2,true),node(4,314,218,8,2),
    node(2,244,300,15,4,true),node(2,344,300,15,4,true)];
  const second=[
    node(24,566,44,21),node(4,479,130,22,0),node(6,658,130,22,0),
    node(2,433,228,28,1,true),node(2,523,228,28,1,true),
    node(2,611,228,31,2,true),node(3,701,228,31,2,true)];
  tree(ctx,p,m,first);
  group(ctx,{opacity:m.range(1,3)*(1-m.range(18,20))},()=>{
    label(ctx,"Was lässt sich",565,151,{...title,color:p.ink});
    label(ctx,"noch teilen?",565,196,{...title,color:p.ink});
    label(ctx,m.t<8?"8":m.t<15?"4":"2 und 3",565,274,{...title,color:p.mark,size:46});
  });
  line(ctx,[[387,33],[387,367]],p.grid,2);
  tree(ctx,p,m,second);
  for(const [x,at] of [[192,17],[570,34]])group(ctx,{opacity:m.range(at,at+2)},()=>{
    label(ctx,"2 · 2 · 2 · 3",x,363,{...title,color:p.mark});
  });
}
function prime({ctx,p,m}){
  const values=[1,2,3,4,5,6];
  for(const [i,n] of values.entries()) {
    const y=43+i*62;
    const f=m.stagger(i,.55,0,.62);
    group(ctx,{opacity:f},()=>{
      label(ctx,n,63,y,{...title,color:p.ink});
      for(let j=1;j<=6;j++){
        const x=127+58*j;
        const show=m.range(j*.5+2, j*.5+2.7);
        if(n%j===0) group(ctx,{opacity:show},()=>{
          dot(ctx,x,y,22,p.soft,p.ink);
          label(ctx,j,x,y,{size:27,color:p.ink});
        });
        else dot(ctx,x,y,3,p.grid);
      }
      const isPrime=[2,3,5].includes(n);
      const at=isPrime?8+i*.55:n===1?22:14+i*.52;
      group(ctx,{opacity:m.range(at,at+1)},()=>{
        const color=isPrime?p.mark:p.other;
        box(ctx,121,y-27,397,54,null,19,color);
        label(ctx,isPrime?"prim":n===1?"nur ein Teiler":"zerlegbar",640,y,{color,size:28});
      });
    });
  }
  line(ctx,[[106,11],[106,390]],p.grid,2);
}
function reduce({ctx,p,m}){
  const values=[24,12,6,3,1];
  for(let i=0;i<5;i++){
    const x=74+153*i,f=i?m.range(i*3-1,i*3):1;
    group(ctx,{opacity:f},()=>{
      if(i){
        line(ctx,[[x-120,87],[x-33,87]],p.ink,2.7);
        label(ctx,i===4?"÷ 3":"÷ 2",x-76,54,{color:p.mark,size:26});
      }
      const step=m.t<41?0:Math.min(3,Math.floor((m.t-41)/2));
      const focus=m.t>=32&&(m.t<41?i<3:i===step);
      dot(ctx,x,87,36,i===4||focus?p.glow:p.soft,p.ink,2);
      if(focus)line(ctx,[[x-24,139],[x+24,139]],p.mark,5);
      label(ctx,values[i],x,88,{...title,color:p.ink});
    });
  }
  const visible=Math.min(4,Math.floor(m.t/3));
  if(m.t<16) {
    const n=values[visible];
    countIn(ctx,arrayAt(n,Math.min(n,8),{y:254,dx:65,dy:61}),m.after(visible*3),{delay:.03,r:24});
    return;
  }
  const layout=t=>arrange(ctx,t.map(([id,text])=>({id,text})),380,228,{size:44});
  const prefix=[["n","24"],["eq","="],["a","2"]];
  const raw=layout([...prefix,["m1","·"],["b","2"],["m2","·"],["c","2"],["m","·"],["d","3"]]);
  const short=layout([["n","24"],["eq","="],["a","2³"],["m","·"],["d","3"]]);
  morph(ctx,raw,short,m.range(22,25),p);
  group(ctx,{opacity:m.range(29,31)},()=>label(ctx,"3 · 8     =     24     =     4 · 6",380,333,{...title,color:p.mark}));
}

sequence([
  {paint:stones,paper:"meadow",lines:[
    [0,"Am Bach liegen 24 Kiesel. Lassen sich alle in gleich lange Reihen legen?"],
    [7,"Drei Reihen mit je acht Kieseln. Die beiden Zahlen heißen Faktoren. Zusammen als Produkt geben sie die Anzahl an.","3 · 8 = 24"],
    [15,"Halte einen Stein im Blick. Wir ändern die Form. Kein Stein kommt hinzu und keiner geht verloren.","4 · 6 = 24"],
    [22,"Vier Reihen zu sechs. Eine Zerlegung ist also nicht die einzige. Welche anderen Anordnungen fallen dir ein?"],
    [27,"Auch zwei Reihen zu zwölf passen. Jetzt wechseln wir die Frage. Können wir die Faktoren selbst wieder in Faktoren zerlegen?","2 · 12 = 24"]
  ]},
  {paint:branches,paper:"dusk",lines:[
    [37,"Wir folgen zuerst dem Weg über 3 und 8. Erlaubt sind jetzt nur ganze Faktoren größer als eins.","24 = 3 · 8"],
    [44,"Die 3 bleibt stehen. Die 8 zerlegen wir in zwei Vierergruppen. Im Baum stehen die Faktoren 2 und 4 nebeneinander.","24 = 3 · 2 · 4"],
    [51,"Und 4 ist zweimal 2. Die letzten Zweige tragen jetzt nur noch 2 und 3. Keine der beiden Zahlen lässt sich nach unserer Regel weiter zerlegen.","24 = 3 · 2 · 2 · 2"],
    [58,"Nimm für den zweiten Baum die vier Reihen zu sechs. Die ersten Äste sehen anders aus.","24 = 4 · 6"],
    [65,"Aus der 4 werden zwei Zweien. Die 6 spaltet sich in eine 2 und eine 3.","24 = (2 · 2) · (2 · 3)"],
    [72,"Vergleiche die Enden beider Bäume. Du darfst Faktoren vertauschen. In beiden Produkten stehen dreimal die 2 und einmal die 3.","2 · 2 · 2 · 3"]
  ]},
  {paint:prime,paper:"linen",lines:[
    [80,"Links stehen die Zahlen von eins bis sechs. Daneben erscheinen alle positiven ganzen Zahlen, durch die sich die jeweilige Zahl ohne Rest teilen lässt."],
    [88,"Zwei, drei und fünf besitzen genau zwei positive Teiler. Das sind jeweils eins und die Zahl selbst. Solche Zahlen heißen Primzahlen."],
    [96,"Vier hat zusätzlich die Zwei als Teiler. Bei sechs sind Zwei und Drei zusätzliche Teiler. Beide Zahlen sind zusammengesetzt.","4 = 2 · 2       6 = 2 · 3"],
    [103,"Bei der Eins fallen eins und die Zahl selbst zusammen. Sie hat nur einen positiven Teiler. Sie ist weder prim noch zusammengesetzt."],
    [111,"Was wäre, wenn wir die Eins als Primfaktor zuließen? Wir könnten sie beliebig oft ergänzen. Das ergäbe immer neue Listen.","6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3"]
  ]},
  {paint:reduce,paper:"tide",lines:[
    [120,"Ein dritter Weg prüft die Zerlegung. Teile die 24 immer wieder durch die kleinste passende Primzahl. Beginne mit zwei."],
    [126,"Auf zwölf folgt sechs und dann drei. Jetzt geht Teilen durch zwei nicht mehr ohne Rest.","24 → 12 → 6 → 3"],
    [132,"Die Drei ist selbst prim. Wenn wir durch sie teilen, bleibt eins. Damit ist das Zerlegen beendet.","3 ÷ 3 = 1"],
    [137,"Lies die Divisoren von links nach rechts. Rückwärts multipliziert bringen sie die Eins wieder zur 24.","24 = 2 · 2 · 2 · 3"],
    [144,"Die kleine hochgestellte Drei zählt die gleichen Faktoren. Die Zwei kommt dreimal als Faktor vor.","24 = 2³ · 3"],
    [152,"Warum muss bei 24 jeder Weg bei denselben Faktoren landen? Ein Produkt aus lauter ungeraden Zahlen wäre ungerade. Der einzige gerade Primfaktor ist zwei."],
    [161,"Also muss in 24, 12 und 6 jedes Mal eine Zwei stecken. Danach bleibt die Primzahl drei. Damit sind alle vier Faktoren erzwungen.","24 = 2³ · 3"]
  ]}
],{cover:10});
