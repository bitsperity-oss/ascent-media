import { pebble } from "../material/stone.js";
import { baseline,walk } from "../view/walk.js";
import { group,dot,label } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// Reflection about an arbitrary centre. The two distances and both
// endpoints are derived from the same integers as the signed arrows.
export function equalGaps(middle,given,{paper="tide",step=1}={}){
  const gap=given-middle,d=Math.abs(gap),end=middle-gap;
  if(![middle,given,end,step].every(Number.isSafeInteger)||step<1||d<step||
    d>6*step||d%step||middle%step)throw RangeError("Teilung und Abstand prüfen");
  const equation=decimal(middle)+" "+(gap>0?"−":"+")+" "+d+" = "+decimal(end);
  return {paper,duration:3.3,height:340,
    alt:"Zahlengerade mit Mitte "+decimal(middle)+". Ein Pfeil führt von dort zu "+decimal(given)+".",
    explain:"Vom selben Start in die andere Richtung. "+equation+".",
    paint({ctx,p,m,model}){
      const y=197,from=middle-d-step,to=middle+d+step;
      const at=baseline(ctx,p,{from,to,y,step,size:23,width:652,start:54});
      const t=model.show?m.range(.18,1.93):0;
      const arrive=model.show?m.range(1.93,2.4):0;
      walk(ctx,p,at,{a:middle,b:given,y,lane:76,color:p.other,mark:false});
      if(t>0)walk(ctx,p,at,{a:middle,b:end,y,lane:76,color:p.mark,progress:t,mark:false});
      for(const [i,n] of [middle,given,end].entries()){
        const x=at(n),r=Math.min(24,(at(middle+step)-at(middle))*.39);
        group(ctx,{opacity:i===2?arrive:1},()=>{
          pebble(ctx,[1,5,4][i],x,y-r-10,r);
          dot(ctx,x,y,6,[p.ink,p.other,p.mark][i],p.paper,1.5);
        });
      }
      const text=arrive===1?equation:"Mitte bei "+decimal(middle);
      label(ctx,text,380,291,{size:35,max:610,color:p.ink,read:true});
    }};
}
