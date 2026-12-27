import { polar,rad } from "../models/geometry.js";
import { arc } from "./geometry.js";
import { line,label,dot } from "./draw.js";
import { notation } from "./notation.js";
import { decimal } from "./plot.js";
import { ringPaths } from "./circle-bounds.js";

// Repeat the central angle n times even when the learner has not yet
// closed a regular polygon. The preview may overshoot a full revolution.
export function stepCircle(ctx,p,n,half,{center=[197,202],r=141,show=true}={}){
  if(!(half>0&&half<90&&Number.isInteger(n)&&n>=3&&n<=720))throw RangeError("Schrittweite prüfen");
  const w=2*rad(half),a=-Math.PI/2;
  const vertices=Array.from({length:n+1},(_,i)=>polar(center,r,a+i*w));
  if(n*half===180)ringPaths(ctx,p,center,r,n,{width:3.1,pins:n<=12});
  else{
    arc(ctx,center,r,0,Math.PI*2,p.ink,2.4);
    line(ctx,vertices,p.mark,3.8);
    for(const v of vertices)dot(ctx,...v,4,p.mark);
    dot(ctx,...vertices[0],8,p.paper,p.ink,3.1);
    dot(ctx,...vertices[n],8,p.glow,p.mark,3.1);
  }
  line(ctx,[vertices[0],center,vertices[1]],p.ink,2.5);
  line(ctx,[center,polar(center,r*Math.cos(w/2),a+w/2)],p.ink,2,[5,4]);
  label(ctx,"r = 1",center[0],center[1]+35,{color:p.ink,size:28});
  label(ctx,n+" Schritte",559,59,{size:31,color:p.ink});
  label(ctx,"α = "+decimal(half)+"°",559,130,{size:32,color:p.mark});
  notation(ctx,p,[n,"·","2α","=",decimal(2*n*half)+"°"],559,211,{size:35,width:315});
  if(show){
    label(ctx,"innen   2n · sin α",559,295,{size:28,color:p.mark});
    label(ctx,"außen   2n · tan α",559,348,{size:28,color:p.other});
  }
}
