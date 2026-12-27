import { ceramic } from "../material/mosaic.js";
import { box,line,label,dot } from "./draw.js";
import { decimal } from "./plot.js";

// The moving corner lies on y = 1 - x. Since the axes share
// one unit, the normalized product is a true area fraction.
export function complement(ctx,p,u,{x=80,y=337,size=280,mode="jade",numbers=true,midpoint=false}={}){
  if(!(u>=0&&u<=1&&size>0))throw RangeError("Einheitsquadrat und Anteil prüfen");
  const X=x+size*u,Y=y-size*(1-u);
  box(ctx,x,y-size,size,size,p.soft,1,p.ink);
  if(u>0&&u<1)ceramic(ctx,[[x,y],[X,y],[X,Y],[x,Y]],{edge:p.ink,mode,shadow:3});
  line(ctx,[[x,y-size],[x+size,y]],p.ink,2,[7,6]);
  if(midpoint)box(ctx,x,y-size/2,size/2,size/2,null,1,p.other);
  dot(ctx,X,Y,8,p.glow,p.ink,3);
  label(ctx,numbers?decimal(u,3):"u",(x+X)/2,y+26,{size:24,color:p.ink});
  label(ctx,numbers?decimal(1-u,3):"1 − u",x-12,(y+Y)/2,{size:24,align:"right",color:p.ink});
  return [X,Y];
}
