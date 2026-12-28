import {nightGrass,glow} from "./fireflies.js";
import {group,line,box,polygon,dot} from "../view/draw.js";
import {gradient,layer} from "../view/surface.js";
import {mix} from "../core/numbers.js";

// The light and the pleats stay inside the paper. Ribs share a pivot
// at the wire so nothing drifts when the lantern moves.
function paper(warm){
  return layer(90,110,g=>{
    group(g,{x:45,y:13},()=>{
      const c=warm?["#90371d","#ff9342","#ffe995","#ffb142","#b5401a"]:
        ["#1d675c","#6ed2b1","#ffe59b","#97d49d","#19605b"];
      const edge=warm?"#652b19":"#13434a";
      const fold=gradient(g.createLinearGradient(-30,23,30,31),...c);
      line(g,[[-14,13],[0,-4],[14,13]],"#dfad68",2);
      polygon(g,[[-15,12],[15,12],[29,24],[29,50],[16,64],[-16,64],[-29,50],[-29,24]],fold,edge,2);
      for(let j=0;j<=6;j++){
        const a=j/3-1;
        line(g,[[a*15,12],[a*29,24],[a*29,50],[a*15,64]],edge+"55",1.3);
      }
      for(let y=24;y<=50;y+=5)line(g,[[-29,y],[29,y]],edge+"66",1.3);
      for(const y of [10,61]){
        box(g,-16,y,32,6,"#522919",1.6,"#f9b960");
        line(g,[[-14,y+3],[14,y+3]],"#eb9b43",1.5);
      }
      line(g,[[0,67],[0,78]],"#ffda89",2);
      polygon(g,[[0,76],[5,85],[-5,85]],"#c96432","#fbd27b");
      dot(g,0,74,3.8,"#ffea9c");
    });
  },2);
}
export function lanternGarden(count=9,seed=217){
  if(!Number.isInteger(count)||count<1||count>10)throw RangeError("Ein bis zehn Laternen");
  const night=nightGrass(seed);
  const papers=[paper(true),paper(false)];
  const wire=x=>9+33*(1-((x-380)/380)**2);
  const points=Array.from({length:41},(_,i)=>[i*19,wire(i*19)]);
  const x=i=>count>1?mix(62,698,i/(count-1)):380;
  return (ctx,m,lit=()=>1)=>{
    night(ctx);
    line(ctx,points,"#0c1416",5);
    line(ctx,points,"#eab16d",2.4);
    for(let i=0;i<count;i++){
      const u=x(i),y=wire(u),t=lit(i);
      const angle=m.reduced?0:.054*Math.sin(m.t*2-i*.47);
      group(ctx,{x:u,y,angle},()=>{
        glow(ctx,0,44,87,i%2?"#ffed95":"#ffb151",.79*t);
        group(ctx,{opacity:.43+.57*t},()=>ctx.drawImage(papers[i%2],-45,-9,90,110));
        glow(ctx,0,42,38,"#ffeba0",.53*t);
        dot(ctx,0,0,3.3,"#ffe9a8");
      });
    }
  };
}
