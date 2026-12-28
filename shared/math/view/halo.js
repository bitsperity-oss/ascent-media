import { label } from "./draw.js";

// Mask only the strokes immediately under a short point or length name.
// Long captions belong outside the construction. Use the same font fitting,
// anchor and baseline for the outline and the foreground.
export function haloLabel(ctx,p,text,x,y,{size=24,color=p.ink,weight=600,width=5,halo=p.paper,...type}={}){
  label(ctx,text,x,y,{...type,size,color,weight,halo,haloWidth:width});
}
