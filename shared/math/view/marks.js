import { label,line,group } from "./draw.js";
import { notation,frac } from "./notation.js";
import { readRegion } from "./reading.js";

// One baseline supports a piece of ribbon, a loaf or a drawn measure.
// Values are typeset fractions. All positions share the whole's width.
export function spanMark(ctx,p,left,right,y,text,{above=false,size=31,color=p.ink,max,opacity=1}={}){
  const dir=above?-1:1;
  group(ctx,{opacity},()=>{
    line(ctx,[[left,y],[left,y+dir*11],[right,y+dir*11],[right,y]],color,2.7);
    label(ctx,text,(left+right)/2,y+dir*(18+size*.55),{color,size,max:max??Math.max(28,right-left+5),weight:580});
  });
}
export function fractionMark(ctx,p,n,d,x,y,{size=39,color=p.ink,width=106}={}){
  const {width:w,height:h}=notation(ctx,p,frac(n,d),x,y,{size,ink:color,width});
  readRegion(ctx,x-w/2-5,y-h/2-5,w+10,h+10);
}
