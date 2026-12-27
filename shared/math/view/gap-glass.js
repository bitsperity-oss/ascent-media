import { fieldGlass } from "./field-glass.js";
import { curve,decimal } from "./plot.js";
import { line,dot } from "./draw.js";
import { palette } from "../material/editions.js";

// A reading at fixed abscissa. Keep the two scales identical and move
// the centre with the mean ordinate. The segment is the vertical error,
// never the shortest Euclidean distance between the curves.
export function gapGlass(ctx,f,reference,at,unit,{x=569,y=180,r=145,
  high="#175e65",low="#a03d20",paper=palette("linen"),measure=true}={}){
  const u=f(at),v=reference(at),mid=(u+v)/2;
  if(![u,v,mid].every(Number.isFinite)||Math.abs(v-u)*unit/2>=r-10)
    throw RangeError("Beide Endpunkte im Glas halten");
  const grid=fieldGlass(ctx,[at,mid],unit,g=>{
    for(const k of [-.75,-.5,-.25,0,.25,.5,.75]){
      line(ctx,[[x+r*k,y-r],[x+r*k,y+r]],paper.grid,1.3);
      line(ctx,[[x-r,y+r*k],[x+r,y+r*k]],paper.grid,1.3);
    }
    curve(ctx,g,f,high,{width:5.7});
    curve(ctx,g,reference,low,{width:4,dash:[12,7]});
    const a=g.point(at,u),b=g.point(at,v);
    line(ctx,[a,b],paper.ink,3.8);
    if(Math.abs(u-v)*unit>10){
      for(const [pos,color] of [[a,high],[b,low]])dot(ctx,...pos,6.2,paper.glow,color,2.4);
    }else dot(ctx,...g.point(at,mid),4.5,paper.glow,paper.ink,1.8);
  },{x,y,r,cross:false,measure,format:n=>decimal(n,8)});
  return {u,v,mid,grid};
}
