import { sequence } from "../../shared/math/stage/sequence.js";
import { balance,weight } from "../../shared/math/view/balance.js";
import { group,line,polygon,box } from "../../shared/math/view/draw.js";
import { mountainAir } from "../../shared/math/material/valley.js";
import { wood } from "../../shared/math/material/wood.js";
import { basket,apple } from "../../shared/math/material/orchard.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { track } from "../../shared/math/core/motion.js";

const market=layer(760,400,ctx=>{
  mountainAir(ctx,760,350,"dawn",17);
  for(let i=0;i<2;i++){
    const x=i?711:14;
    box(ctx,x,0,31,341,gradient(ctx.createLinearGradient(x,0,x+31,0),"#6b361d","#be7832","#7d4022"));
  }
  ctx.save();ctx.translate(0,320);wood(ctx,760,80,975);ctx.restore();
  apple(ctx,63,368,27,6);apple(ctx,106,364,24,28);
  apple(ctx,701,361,31,12);
},1.6);
const wind=track([0,0],[4,.027],[10,.135],[14,-.07],[18,.047],[22,-.027],[25,.009],[29,0]);
const zoom=track([0,1.055],[10,1],[32,1],[43,1.06],[57,1.04],[70,1.23]);
function stall({ctx,m}){
  const shift=m.at(wind),scale=m.at(zoom);
  const xFocus=230+150*m.range(0,12);
  const lift=m.range(39,46)-m.range(55,61)+m.range(64,71);
  const fade=1-m.range(41,45)+m.range(56,60)-m.range(66,70);
  const h=-112*lift;
  group(ctx,{sx:scale,x:xFocus*(1-scale),y:217*(1-scale)},()=>{
    ctx.drawImage(market,0,0,760,400);
    for(let i=-1;i<12;i++){
      const x=76*i,d=shift*155;
      polygon(ctx,[[x,-8],[x+77,-8],[x+76+d,48],[x+63+d,59],[x+38+d,65],[x+12+d,59],[x+d,48]],
        i%2?"#fbeac2":"#a83f27");
      line(ctx,[[x+d,47],[x+38+d,61],[x+76+d,47]],"#733a1e47",2);
    }
    const add=(ctx,x)=>group(ctx,{opacity:fade},()=>{
      weight(ctx,x,h,{w:40,h:43,text:"1",shade:"jade"});
    });
    balance(ctx,{angle:shift,y:113,drop:162,arm:218,base:350,
      left(){
        basket(ctx,-22,0,111);
        add(ctx,65);
      },
      right(){
        for(let i=-1;i<=0;i++)weight(ctx,-1+i*51,0,{w:46,h:53,text:"2"});
        add(ctx,62);
      }});
  });
}
sequence([{paint:stall,paper:"clay",lines:[
  [0,"Am Markt. Ein Korb mit Äpfeln, zwei Messinggewichte. Und auf jeder Schale ein kleines grünes Gewicht."],
  [7,"Ein Windstoß hebt die linke Schale. Ist der Korb plötzlich leichter geworden?"],
  [15,"Die Stange pendelt zurück. Die Äpfel liegen noch genau wie vorher."],
  [23,"Der Stoff über dem Stand kommt zur Ruhe. Langsam auch die Waage."],
  [30,"Die Arme sind gleich lang. Die Schalen im Gleichgewicht. Nun verschwinden die beiden grünen Gewichte."],
  [39,"Gleichzeitig, auf jeder Seite gleich viel."],
  [47,"Nur der Korb und die beiden Zweier bleiben. Die Waage steht noch immer waagerecht."],
  [55,"Die grünen Gewichte kehren wieder. Die Schalen tragen mehr."],
  [64,"Und wieder weniger. Was genau hat sich bei all dem nie verändert?"]
]}],{cover:32});
