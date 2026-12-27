import { beaker } from "./amount.js";
import { group,line,box,label } from "./draw.js";
import { decimal } from "./plot.js";

// Show a contribution measured against the remaining gap. The
// previous level is fixed for the duration of a complete step.
export function fractionGap(ctx,p,{capacity,previous,parts=4,x=183,bottom=354,height=303,w=154,
  unitText="l",progress=0,grid=1,opacity=1,marked=true,markers=[0,capacity],size=23}){
  if(!(previous>=0&&previous<=capacity)||!Number.isSafeInteger(parts)||parts<1||parts>128||progress<0||progress>1)
    throw new RangeError("Füllung und Teilung des freien Raums prüfen");
  const step=(capacity-previous)/parts,volume=previous+step*progress;
  const level=beaker(ctx,p,{x,y:bottom,w,unit:height/capacity,capacity,volume,markers,
    unitText,parts:grid,size});
  const base=level(previous),top=level(capacity);
  group(ctx,{opacity},()=>{
    if(base===top)return;
    const rise=base-level(previous+step*progress);
    if(rise>0)box(ctx,x-w/2+4,base-rise,w-8,rise,p.glow+"9e",1);
    line(ctx,[[x-w/2,base],[x+w/2,base]],p.ink,2.4,[4,5]);
    for(let i=1;i<parts;i++){
      const y=level(previous+i*step);
      line(ctx,[[x-w/2,y],[x+w/2,y]],p.mark,2.4,[7,5]);
    }
    if(!marked)return;
    const a=x+w/2+17;
    line(ctx,[[a+9,top],[a,top],[a,base],[a+9,base]],p.mark,2.7);
    label(ctx,decimal(capacity-previous)+" "+unitText,a+17,(base+top)/2,
      {color:p.mark,size,align:"left"});
  });
  return {volume,level,step};
}
