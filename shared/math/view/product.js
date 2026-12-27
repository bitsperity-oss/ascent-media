import { group,box,label } from "./draw.js";
import { clamp,mix } from "../core/numbers.js";

// Reshape a finite array. Each cell has the same index, area and ink throughout.
// Use exact factors only. In-between frames deliberately carry no side lengths.
export function product(ctx,p,{total,from,to=from,t=1,x=380,y=194,unit=42,stagger=.38,
  cell,top=n=>n,left=n=>n,visible=total}){
  if(![from,to,total].every(n=>Number.isSafeInteger(n)&&n>0)||total%from||total%to||total>2500||
    !(unit>0)||!(stagger>=0&&stagger<1))throw new RangeError("Rechteck und Teiler prüfen.");
  const pos=(n,i)=>[x+((i%n)+.5-n/2)*unit,y+(Math.floor(i/n)+.5-total/n/2)*unit];
  for(let i=0;i<total;i++){
    const a=pos(from,i),b=pos(to,i),q=clamp((t-stagger*i/Math.max(1,total-1))/(1-stagger));
    group(ctx,{x:mix(a[0],b[0],q),y:mix(a[1],b[1],q),opacity:clamp(visible-i)},()=>{
      if(cell)cell(ctx,p,unit,i);
      else box(ctx,1-unit/2,1-unit/2,unit-2,unit-2,p.other,4);
    });
  }
  const n=t>=.5?to:from,opacity=from===to?1:clamp(Math.abs(t-.5)*8-3);
  group(ctx,{opacity},()=>{
    label(ctx,top(n),x,y-total/n*unit/2-26,{size:29,color:p.ink});
    label(ctx,left(total/n),x-n*unit/2-17,y,{size:28,align:"right",color:p.ink,max:x-n*unit/2-25});
  });
}
