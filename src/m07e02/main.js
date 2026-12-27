import { sequence } from "../../shared/math/stage/sequence.js";
import { seedbed } from "../../shared/math/material/seedbed.js";
import { frame,reference } from "../../shared/math/view/reference.js";
import { label,box,line,dot,group } from "../../shared/math/view/draw.js";
import { fraction } from "../../shared/math/view/algebra.js";
import { percentOf } from "../../shared/math/models/percent.js";
import { mix } from "../../shared/math/core/numbers.js";
import { derivation } from "../../shared/math/view/reason.js";

const bed=seedbed(8,6,i=>i<12?"pearl":i<24?"green":"empty",{side:47});
function garden({ctx,p,m,index,data}){
  const k=m.range(4,12);
  const x=51,y=77;
  const zoom=data?1:mix(1.34,1,k);
  group(ctx,{x,y:200+(y-200)*zoom,sx:zoom},()=>{
    box(ctx,-8,-8,bed.w+16,bed.h+16,"#62331b",8);
    bed.draw(ctx);
    const u=data?m.range(2,7):0;
    const w=bed.w*(1-u*.5);
    const stable=u===0||u===1;
    frame(ctx,p,{x:0,y:0,w,h:bed.h,outer:bed.w,opacity:data?1:m.range(15,21),
      title:stable?"100 %":null});
    group(ctx,{opacity:data?1:m.range(8,16)},()=>{
      for(let j=0;j<12;j++){
        const [u,v]=bed.center(j);
        dot(ctx,u,v,21,null,"#ffdd82",2);
      }
    });
  });
  const col=588;
  if(!data){
    for(const [j,text] of ["48 Plätze","24 Pflanzen","12 blühen"].entries()){
      group(ctx,{opacity:m.stagger(j,5,7,2)},()=>{
        label(ctx,text,col,105+j*72,{size:35,color:j===2?p.mark:p.ink});
      });
    }
    group(ctx,{opacity:m.range(21,24)},()=>label(ctx,"12 von 48",col,326,{size:38,color:p.mark,face:"Fraunces"}));
  } else {
    label(ctx,"12 blühen",col,70,{size:35,color:p.mark});
    const show=m.range(7,10);
    if(m.t<2||show>0){
      const base=show?24:48;
      group(ctx,{opacity:show||1},()=>{
        fraction(ctx,12,base,col,174,p,43);
        label(ctx,percentOf(12,base)+" %",col,301,{size:53,color:p.mark,face:"Fraunces"});
      });
    }
  }
}
function bars({ctx,p,m,index}){
  const parts=index<2?4:2;
  const n=parts*12;
  const slide=m.range(14,18);
  const u=index===0?m.arrive(2,2):1;
  reference(ctx,p,{x:77,w:612-306*slide,share:153*u/(612-306*slide),
    parts:slide===1?2:slide===0?4:1,whole:slide>0&&slide<1?null:n+" Plätze  ·  100 %",part:u===1?"12 Plätze":null,tip:slide===0||slide===1});
  if(u===1&&(slide===0||slide===1))for(let i=0;i<parts;i++){
    label(ctx,12,77+(i+.5)*153,194,{size:34,color:i?p.ink:p.paper});
  }
  group(ctx,{opacity:slide},()=>{
    label(ctx,"nur bepflanzt",566,168,{size:30,color:p.other});
    label(ctx,"12 von 24",566,227,{size:36,color:p.ink});
  });
  if(index===1||index===3)label(ctx,"1/"+parts+"  =  "+(100/parts)+" %",380,350,{size:38,color:p.mark});
}
function hundred({ctx,p,index,m}){
  const n=index<2?25:50;
  const u=index<2?m.range(1,7):m.range(17,21);
  const begin=n===25?0:25;
  const amount=begin+(n-begin)*u;
  for(let i=0;i<100;i++){
    const x=42+(i%10)*31,y=44+Math.floor(i/10)*31;
    box(ctx,x,y,28,28,i<Math.floor(amount)?p.other:p.soft,3);
  }
  label(ctx,"100 gleich große Teile",554,68,{size:28,color:p.ink});
  const a=index<2?4:2;
  if(u===1)fraction(ctx,1,a,439,202,p,41);
  else label(ctx,"bisher",445,202,{size:31,color:p.ink});
  if(u===1)label(ctx,"=",506,202,{size:38,color:p.ink});
  fraction(ctx,Math.floor(amount),100,590,202,p,41);
  if(u===1)label(ctx,n+" %",545,321,{size:52,color:p.mark,face:"Fraunces"});
}
function two({ctx,p,m,index}){
  for(const [i,n] of [48,24].entries()){
    const x=21+374*i;
    group(ctx,{x:x+9,y:76,sx:.82},()=>{
      bed.draw(ctx);
      frame(ctx,p,{x:0,y:0,w:bed.w/(i+1),h:bed.h,outer:bed.w,title:n+" = 100 %",shade:.83});
    });
    const text=percentOf(12,n)+" %";
    group(ctx,{opacity:m.stagger(i,4,.2,2)},()=>{
      label(ctx,text,x+165,354,{size:43,color:p.mark});
    });
  }
}
sequence([
 {paint:garden,paper:"meadow",lines:[
  [0,"Am Morgen sind zwölf weiße Blüten offen. Eine pro Pflanze. Welcher Anteil des Beets blüht?"],
  [7,"Das Beet hat acht Spalten mit je sechs gleich großen Plätzen. Das sind achtmal sechs, also 48 Plätze."],
  [13,"In den vier linken Spalten stehen 24 Pflanzen. Zwei Spalten davon blühen schon."],
  [21,"Im ersten Vergleich zählt jeder Platz im Rahmen, auch der leere Boden. Zwölf von 48 Plätzen tragen Blüten."]
 ]},
 {paint:bars,paper:"tide",lines:[
  [31,"Lege die Spalten paarweise nebeneinander. Jedes Paar von Spalten ergibt zwölf Plätze. Vier solche Stücke bilden das ganze Beet."],
  [38,"Ein Stück von vier trägt Blüten. Anders gesagt, ein Viertel aller Plätze.","12/48 = 1/4"],
  [45,"Nun zählen nur die Plätze, auf denen etwas wächst. Nimm die zwei leeren Stücke aus dem Rahmen."],
  [53,"Die zwölf Blüten bleiben. Vom kleineren Ganzen bedecken sie eine Hälfte.","12/24 = 1/2"]
 ]},
 {paint:hundred,paper:"night",lines:[
  [61,"Wie vergleichen wir ein Viertel mit einer Hälfte auf derselben Skala? Stell dir vor, jedes Ganze ist in hundert gleich große Teile zerlegt."],
  [69,"Viermal 25 ergibt hundert. Ein Viertel entspricht 25 Hundertsteln. Das Prozentzeichen steht für Hundertstel.","25/100 = 25 %"],
  [78,"Für eine Hälfte brauchst du fünf der zehn Reihen. Das sind fünfzig von hundert Teilen."],
  [86,"Das Hunderterfeld übersetzt den Bruch. Es wachsen weiterhin zwölf Blüten im Beet.","1/2 = 50/100 = 50 %"]
 ]},
 {paint:garden,paper:"linen",lines:[
  [94,"Der Rahmen rückt nun bis an die letzte bepflanzte Spalte. Achte auf die Zahl unter dem Bruchstrich.",null,true],
  [104,"24 ist der neue Grundwert G. Er beschreibt das Ganze. Genau darauf beziehen sich die hundert Prozent.",null,true],
  [114,"Die zwölf blühenden Plätze sind der Prozentwert W. Der Prozentsatz 50 % gibt ihren Anteil am Grundwert an.",null,true]
 ]},
 {paint:({ctx,p,m})=>derivation(ctx,p,m,[
  [0,[["w","12","mark"],["div",":"],["g","24","other"],["eq","= 0,5"]],"Teil durch Ganzes"],
  [9,[["n","0,5"],["eq","="],["pct","50/100","other"],["b","= 50 %"]],"Als Hundertstel schreiben"],
  [18,[["v","p"],["eq","="],["w","W","mark"],["div",":"],["g","G","other"],["hundred","· 100"]],"p ist die Zahl vor dem Prozentzeichen"],
  [27,[["v","p"],["eq","="],["w","12","mark"],["div",":"],["g","48","other"],["hundred","· 100 = 25"]],"Zurück zum gesamten Beet"]
 ]),paper:"dusk",lines:[
  [124,"Teile die Zahl der blühenden Plätze durch die Zahl der bepflanzten Plätze. Die Einheit Platz kürzt sich heraus."],
  [133,"Ein halbes Ganzes sind fünfzig Hundertstel. Um die Zahl vor dem Prozentzeichen zu finden, multiplizierst du den Anteil mit hundert."],
  [142,"Nenne diese Zahl p. Geteilt wird immer durch den Grundwert. Er muss hier größer als null sein.","Prozentsatz p %"],
  [151,"Bezogen auf alle 48 Plätze ergibt sich für p wieder 25. Die Zahl der Blüten bleibt gleich.","25 % aller Plätze"]
 ]},
 {paint:two,paper:"meadow",lines:[
  [162,"Links liegt der Rahmen um alle Plätze, rechts nur um die bepflanzten. In beiden Bildern ist er genau hundert Prozent."],
  [172,"„Jeder vierte Platz blüht“ und „jede zweite Pflanze blüht“ sagen heute beide die Wahrheit."],
  [181,"Wenn du eine Prozentangabe hörst, suche den Rahmen. Was genau zählt hier als Ganzes?"]
 ]}
],{cover:26});
