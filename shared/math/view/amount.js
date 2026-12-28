import { clamp } from "../core/numbers.js";
import { group,label,line,box } from "./draw.js";
import { gradient } from "./surface.js";
import { readRegion } from "./reading.js";

// Scale is always per one whole, even when the displayed interval is longer.
// Minor divisions can subdivide existing units. They never resize a whole.
export function strip(ctx,p,{x=77,y,unit=600,wholes=1,parts=1,amount=0,height=62,
  fine=parts,reveal=0,paint=p.other,offset=0,base=p.soft,edge=p.ink}){
  if(![parts,fine,wholes].every(n=>Number.isSafeInteger(n)&&n>0)||fine%parts)
    throw Error("Teilung muss zur Einheit passen.");
  const pos=n=>x+unit*n;
  const start=clamp(offset,0,wholes), end=clamp(offset+amount,start,wholes);
  box(ctx,x,y,unit*wholes,height,base,3);
  if(end>start)box(ctx,pos(start),y,(end-start)*unit,height,paint,2);
  for(let i=1;i<fine*wholes;i++){
    const u=pos(i/fine),thick=i%fine===0;
    const alpha=i%(fine/parts)===0?1:reveal;
    group(ctx,{opacity:alpha},()=>{
      line(ctx,[[u,y],[u,y+height]],p.paper,thick?7:4);
      line(ctx,[[u,y],[u,y+height]],edge,thick?4:1.4);
    });
  }
  box(ctx,x,y,unit*wholes,height,null,3,edge);
  return pos;
}

// Straight vessel in elevation. The quantity and scale share one unit (default litres).
export function beaker(ctx,p,{x,y,w=125,unit=190,capacity=1.5,volume=0,parts=4,
  scale=true,markers=[0,1],refine=parts,reveal=0,fill="#237f87",size=26,tickRight=false,unitText="l"}){
  if(!(unit>0&&capacity>0&&w>0))throw Error("Gefäß ohne Innenraum");
  const level=n=>y-unit*n;
  const h=unit*capacity,top=y-h;
  const v=clamp(volume,0,capacity);
  const a=x-w/2,b=x+w/2;
  box(ctx,a,top,w,h,gradient(ctx.createLinearGradient(a,0,b,0),"#b9d7d699","#fffcf599","#bedaddbb"),5);
  if(v>0){
    box(ctx,a,level(v),w,unit*v,gradient(ctx.createLinearGradient(a,0,b,0),fill+"d9",fill+"8c",fill+"cb"),1);
    line(ctx,[[a,level(v)],[b,level(v)]],fill,3);
  }
  line(ctx,[[a-11,top],[a,top],[a,y],[b,y],[b,top],[b+11,top]],p.ink,3.3);
  line(ctx,[[a+8,top+7],[a+8,y-7]],"#ffffff99",4);
  if(scale){
    const u=tickRight?b:a,d=tickRight?-1:1;
    const gutter=3.25*size+13;
    readRegion(ctx,tickRight?a-11:a-gutter,top-5,w+gutter+11,h+size);
    for(let i=0;i<=Math.floor(capacity*refine+1e-8);i++){
      const n=i/refine, m=markers.includes(n),z=level(n);
      group(ctx,{opacity:i%(refine/parts)===0?1:reveal},()=>{
        line(ctx,[[u,z],[u+d*w*(m?.47:.19),z]],p.ink,m?3:1.9);
      });
    }
    for(const n of markers){
      if(n>capacity)continue;
      label(ctx,String(n).replace(".",",")+" "+unitText,u-d*13,level(n),{color:p.ink,size,align:d>0?"right":"left"});
    }
  }
  return level;
}
