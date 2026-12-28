import { unfold } from "./unfold.js";
import { arc } from "../view/geometry.js";
import { dot,line,label,group } from "../view/draw.js";
import { polar } from "../models/geometry.js";
import { slice } from "../view/sector.js";

// A full turn divided into equal sectors. Spokes are not chords.
// When the guide sweeps, the labels at the foot keep referring to
// the complete target angle rather than to an intermediate position.
export function sectorSteps({n,parts=1,paper="dusk",radius="r",alt,explain,start,finish,markChord=false}){
  if(!(Number.isInteger(n)&&n>=2&&n<=36&&Number.isInteger(parts)&&parts>0&&parts<=n))
    throw RangeError("Teile der Kreisscheibe prüfen");
  const a=2*Math.PI/n;
  return unfold({alt,explain,paper,start,finish,body:314,draw({ctx,p,progress,done}){
    const c=[380,156],r=132;
    const points=Array.from({length:n},(_,i)=>polar(c,r,-a*i));
    arc(ctx,c,r,0,Math.PI*2,p.other,3);
    for(const q of points)line(ctx,[c,q],p.other,2.3);
    dot(ctx,...c,5,p.ink);
    if(progress>0){
      slice(ctx,p,c,r,(parts===n?2*Math.PI:a*parts)*progress,{ink:p.mark,weight:7,outline:null,fill:p.mark,angle:false,spokes:false});
      for(let i=0;i<parts;i++){
        group(ctx,{opacity:progress*parts-i},()=>{
          line(ctx,[c,points[i]],p.ink,3.8);
          if(markChord)line(ctx,[points[i],points[(i+1)%n]],p.mark,4.2);
        });
      }
      if(done)line(ctx,[c,points[parts%n]],p.ink,3.8);
    }
    label(ctx,radius,450,178,{size:31,color:p.ink,halo:p.paper,max:96});
  }});
}
