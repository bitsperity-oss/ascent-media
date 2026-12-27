import { sequence } from "../../shared/math/stage/sequence.js";
import { trayColumns } from "../../shared/math/scenes/tray-columns.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { boards } from "../../shared/math/material/jetty.js";
import { frond } from "../../shared/math/material/botany.js";
import { mix } from "../../shared/math/core/numbers.js";
import { box,label,group } from "../../shared/math/view/draw.js";
import { layer,gradient } from "../../shared/math/view/surface.js";

const tray=seedTray(4),columns=trayColumns(4,{tray,y:334,height:270});
const table=boards(760,400,{planks:5,seed:13});
const stage=layer(760,400,ctx=>{
  table(ctx);
  box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,760,400),"#230f0ab7","#65371960","#220e0cbf"));
  for(const [x,y,a,l,s] of [[-26,41,.52,183,12],[795,327,3.98,176,452],[19,416,-1.23,139,934]])
    frond(ctx,x,y,l,a,s);
},1.6);
function bench(ctx){
  ctx.drawImage(stage,0,0,760,400);
}
function opening({ctx,m}){
  bench(ctx);
  const k=m.range(7,11);
  const row=[m.range(1,3),0,m.range(3,5.1),0];
  tray(ctx,380,180,505,row,{numbers:true});
  group(ctx,{opacity:k},()=>{
    box(ctx,269,29,222,62,"#193831ed",17);
    label(ctx,"X = 2",380,60,{size:36,color:"#fff0d3",face:"Fraunces"});
  });
}
function arrangement(bits,n){
  const [a,b,c,d]=bits;
  return [[380,191,505],[380,104+182*a,372],[213+334*b,104+182*a,278],
    [213+334*b,60+(2*a+c)*91,196],[119+(2*b+d)*174,60+(2*a+c)*91,149]][n];
}
function branch({ctx,m,index}){
  bench(ctx);
  const n=index+1;
  for(const row of columns.paths){
    if(row.index%2**(4-n))continue;
    const before=arrangement(row.bits,n-1),after=arrangement(row.bits,n);
    const t=m.range(7*index,7*index+3.4);
    const [x,y,width]=after.map((v,i)=>mix(before[i],v,t));
    const bits=row.bits.map((b,i)=>i===index?b*m.range(7*index+2,7*index+4.4):b);
    tray(ctx,x,y,width,bits,{known:t<.62?n-1:n});
  }
}
function gather({ctx,m,p}){
  const t=m.range(0,7);
  group(ctx,{opacity:1-t},()=>bench(ctx));
  const focus=m.t>12&&m.t<20?2:null;
  columns.draw(ctx,p,{start:r=>arrangement(r.bits,4),focus,counts:m.t>=8,opacity:t,
    amount:r=>m.range(.13*r.index,6+.13*r.index)});
}
sequence([
  {paper:"night",paint:opening,lines:[
    [0,"Vier Samen liegen auf nummerierten Plätzen. Am Stichtag hat jeder entweder gekeimt oder noch nicht."],
    [6,"Hier sind die Plätze eins und drei grün. Wenn wir nur die Zahl X der Keimlinge notieren, welche Information geht verloren?","X = 2"]
  ]},
  {paper:"night",paint:branch,lines:[
    [13,"Wir öffnen alle Möglichkeiten. Platz eins bleibt ein Korn oder trägt einen Keimling. Die drei Fragezeichen warten noch."],
    [20,"Auch am zweiten Platz gibt es zwei Ausgänge. Jeder bisherige Fall teilt sich in zwei.","2 · 2 = 4"],
    [27,"Der dritte Platz verdoppelt die Zahl der Muster erneut. In manchen Reihen liegen gleich viele grüne Spitzen an verschiedenen Stellen.","4 · 2 = 8"],
    [34,"Mit dem letzten Platz sind alle Muster vollständig. Jedes steht für eine mögliche Geschichte desselben Beets.","8 · 2 = 16"]
  ]},
  {paper:"linen",paint:gather,lines:[
    [41,"Jetzt wandert jedes Muster in die Spalte seiner Keimzahl. Kein Platz im Kasten wechselt dabei seine Nummer."],
    [49,"Links bleibt ein einziges Beet ohne Keimling. Rechts gibt es genau eines mit vier Keimlingen.","1 + 4 + 6 + 4 + 1 = 16"],
    [55,"Sechs verschiedene Beete zeigen genau zwei grüne Spitzen. Schau auf die wechselnden Paare in der Mitte."],
    [62,"Sind alle sechzehn Muster gleich wahrscheinlich, dann beträgt die Chance auf genau zwei Keimlinge sechs Sechzehntel. Wann dürfen wir das annehmen?","P(X = 2) = 6/16 = 3/8"]
  ]}
],{cover:56});
