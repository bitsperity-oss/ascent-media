import { splitSquare,shift } from "../models/dissection.js";
import { piece } from "../view/pieces.js";
import { group,label,line } from "../view/draw.js";

// Fixed scale for this proof: one length unit occupies 26 image units.
// Use one set of rigid pieces from the cuts through to the expanded sum.
const original=splitSquare(156,52).map(t=>({...t,x:276+t.x,y:73+t.y}));
const final=[105,309,509,674];
export function inLine(m){
  return original.map((tile,i)=>{
    const displaced=shift(tile,{x:final[i]},m.range(i%2?7:2,i%2?16:11));
    const level=shift(displaced,{y:172},m.range(16,23));
    return i===2?shift(level,{angle:-Math.PI/2},m.range(24,32)):level;
  });
}
export function lengths(ctx,p,x,y,a,b,{left="a",right="b",ink=p.ink,size=27}={}){
  for(const [u,v,value] of [[0,a,left],[a,a+b,right]]){
    line(ctx,[[x+u,y-8],[x+v,y-8]],ink,2);
    line(ctx,[[x-8,y+a+b-u],[x-8,y+a+b-v]],ink,2);
    label(ctx,value,x+(u+v)/2,y-31,{color:ink,size});
    label(ctx,value,x-21,y+a+b-(u+v)/2,{color:ink,size,align:"right",max:Math.max(14,x-29)});
  }
  for(const u of [0,a,a+b]){
    line(ctx,[[x+u,y-13],[x+u,y-3]],ink,2.4);
    line(ctx,[[x-13,y+a+b-u],[x-3,y+a+b-u]],ink,2.4);
  }
  // The left side is read bottom to top, matching the old deck at the bottom.
}
export function arraySquare(ctx,p,a,b,{x,y,unit=1,opacity=1,values,grid,ink=p.ink}){
  group(ctx,{opacity},()=>{
    splitSquare(a,b).forEach((t,i)=>piece(ctx,p,t,{x,y,unit,grid,
      fill:[p.soft,p.glow,p.glow,p.paper][i],text:values?.[i],ink}));
  });
}
