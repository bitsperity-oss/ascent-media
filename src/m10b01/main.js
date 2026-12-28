import { sequence } from "../../shared/math/stage/sequence.js";
import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { linear } from "../../shared/math/core/motion.js";
import { exponential } from "../../shared/math/models/exp.js";
import { dyeBowl } from "../../shared/math/material/dye.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { group,label,line,box,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const table=forestTable(),bowl=dyeBowl(),f=exponential(100,.5,0,2);
function clock(ctx,x,y,r,t){
  const at=(h,k)=>[x+r*k*Math.sin(h*Math.PI/6),y-r*k*Math.cos(h*Math.PI/6)];
  group(ctx,{x:6,y:9},()=>dot(ctx,x,y,r,"#130f0a8a"));
  dot(ctx,x,y,r,"#ffd990","#522e1b",6);
  dot(ctx,x,y,r*.92,"#fff2c6","#996439",2);
  for(let i=0;i<60;i++){
    line(ctx,[at(i/5,.82),at(i/5,i%5?.87:.91)],"#624832",i%5?1.7:3);
    if(!(i%5))label(ctx,i?i/5:12,...at(i/5,.67),{color:"#4c3019",size:21});
  }
  line(ctx,[at(t,0),at(t,.405)],"#1f4137",7);
  line(ctx,[at(12*t,0),at(12*t,.536)],"#1f4137",3.9);
  dot(ctx,...at(12*t,.86),4.3,"#a65723","#fff2c6",1.3);
  dot(ctx,x,y,6,"#a65723","#331d15",2);
}
const elapsed=decimalTrack(2,[0,0],[7,0],[13,2,linear],[18,2],[24,4,linear],[32,4]);
function face({ctx,p,m}){
  const t=m.at(elapsed);
  table(ctx);
  box(ctx,0,0,760,400,"#111c1a8c");
  bowl(ctx,226,194,163,f.value(t)/100,{time:m.reduced?0:m.t});
  clock(ctx,562,147,108,t);
  label(ctx,decimal(t,2)+" h",562,304,{color:p.ink,face:"Fraunces",size:43});
  label(ctx,([0,2,4].includes(t)?"":"≈ ")+decimal(f.value(t),1)+" %",562,364,{color:p.mark,size:39});
}
function photos({ctx,p,m}){
  const u=m.range(4,8),z=m.range(11,15);
  const items=[[0,138-17*u],[2,376-84*u],[4,617+25*u],[f.inverse(40),467]];
  table(ctx);box(ctx,0,0,760,400,"#14231dd1");
  for(const [i,[t,x]] of items.entries()){
    const k=i===3?z:1;
    group(ctx,{opacity:k},()=>{
      const f0=f.value(t)/100,r=i===3?70:95-25*u;
      bowl(ctx,x,184,r,f0,{time:0});
      label(ctx,i===3?"? h":t+" h",x,50,{color:i===3?p.mark:p.ink,size:37,face:"Fraunces"});
      label(ctx,Math.round(100*f0)+" %",x,302,{color:i===3?p.mark:p.ink,size:33});
    });
  }
  group(ctx,{opacity:m.range(16,21)},()=>{
    const a=292,b=642;
    line(ctx,[[a,348],[b,348]],p.ink,3.8);
    for(const x of [a,b])dot(ctx,x,348,6,p.ink);
    label(ctx,"zwischen 2 h und 4 h",467,377,{color:p.ink,size:25});
  });
}
sequence([
 {paper:"night",paint:face,lines:[
   [0,"Mittag. Ein roter Farbstoff liegt in einem Becken. Die Wassermenge bleibt gleich. Die Uhr zählt ab jetzt."],
   [7,"Im Zeitraffer verblasst das Rot. Die Zahl gibt an, welcher Anteil des Farbstoffs übrig ist."],
   [14,"Zwei Stunden sind vergangen. Das Messgerät zeigt fünfzig Prozent. Jede weitere Zweistundenspanne halbiert den Rest."],
   [21,"Noch einmal zwei Stunden. Die Hälfte der Hälfte sind fünfundzwanzig Prozent."],
   [27,"Die Farbe gibt einen Eindruck. Für unsere Rechnung verlassen wir uns auf die Messzahlen."]
 ]},
 {paper:"dusk",paint:photos,lines:[
   [33,"Drei Aufnahmen mit der Zeit darüber. Bei jedem Schritt nach rechts wird aus einem Wert sein halber Wert."],
   [41,"Jetzt finden wir ein viertes Bild. Der Zeitstempel fehlt."],
   [47,"Vierzig Prozent. Die Aufnahme gehört zwischen zwei und vier Stunden. Das Bild liegt hier nur der Reihenfolge nach."],
   [55,"Wie lesen wir die Uhr rückwärts? Welche Zeit muss im Exponenten stehen, damit genau vierzig Prozent bleiben?","100 · (1/2)^(t/2) = 40"]
 ]}
],{cover:50});
