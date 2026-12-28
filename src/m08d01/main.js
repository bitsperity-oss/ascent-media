import { sequence } from "../../shared/math/stage/sequence.js";
import { linear } from "../../shared/math/core/motion.js";
import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { landscape } from "../../shared/math/material/valley.js";
import { staff } from "../../shared/math/material/staff.js";
import { mirrorWater } from "../../shared/math/material/mirror.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { line,group,label,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const sky=landscape(),water=mirrorWater({bank:246});
const clock=decimalTrack(2,[0,0],[6,0],[13,1,linear],[18,1],[25,2,linear],[29,2],[34,3,linear],[42,3],[49,4,linear],[52,4],[56,3]);
const base=232,unit=19,ticks=Array.from({length:11},(_,i)=>[i*unit,i]);
function light({ctx,m}){
  const u=m.at(clock),moment=m.reduced?0:m.t;
  const left=1+u*2,right=4+u;
  const y=h=>base-unit*h,join=left===right;
  water(ctx,(g,w,h)=>{
    sky(g,w,h,"night",122);
    for(const [x,v,side,ink] of [[104,left,1,"#ffcb66"],[656,right,-1,"#95f7f4"]]){
      const a=x+side*25,b=380,dy=y(v),k=join?"#ffe99d":ink;
      for(const [weight,alpha] of [[20,"0e"],[12,"24"],[6,"55"],[2.7,"ff"]])
        line(g,[[a,dy],[b,dy]],k+alpha,weight);
      glow(g,a,dy,27+2*Math.cos(moment*1.6),ink);
      glow(g,b,dy,join?41:22,k);
      staff(g,{x,y:base,height:10*unit,w:53,ticks,size:17});
    }
    if(join)line(g,[[129,y(7)],[631,y(7)]],"#ffffdc",1.9);
  },{time:moment,wave:.85,opacity:.83});
  group(ctx,{opacity:m.range(1,3)},()=>{
    box(ctx,250,10,260,46,"#0b1c2abd",19);
    label(ctx,decimal(u,2)+" min",380,32,{color:"#fff8de",size:26});
  });
  const a=m.range(3.5,5);
  group(ctx,{opacity:a},()=>{
    box(ctx,135,352,490,43,"#0b1c2adc",19);
    label(ctx,decimal(left,2)+" cm",233,374,{color:"#ffd282",size:28});
    label(ctx,join?"=":left<right?"<":">",380,374,{color:"#fffae9",size:30});
    label(ctx,decimal(right,2)+" cm",527,374,{color:"#a6f2f1",size:28});
  });
}
sequence([{paper:"night",paint:light,lines:[
  [0,"Am Bach leuchten zwei Marken. Links beginnt das Licht bei einem Zentimeter, rechts bei vier."],
  [6,"Eine Minute verstreicht. Links steigt das Licht um zwei Zentimeter, rechts um einen."],
  [14,"Wie viele Zentimeter liegt die rechte Marke jetzt höher?","3 cm < 5 cm"],
  [18,"In der zweiten Minute wächst die linke Spur wieder doppelt so schnell."],
  [25,"Es fehlt noch ein Zentimeter. Wohin wandern die zwei Marken in der nächsten Minute?"],
  [34,"Da. Die Linie ist durchgehend. Auch unten im Wasser.","Nach 3 min beide bei 7 cm"],
  [42,"Der linke Punkt steigt weiter. Aus dem Rückstand wird ein Vorsprung."],
  [50,"Halten wir die Zeit an. Gehen wir die letzte Minute noch einmal zurück."],
  [56,"Ein Zeitpunkt. Eine Höhe. Zwei Regeln.","2 · 3 + 1 = 3 + 4"]
]}],{cover:36});
