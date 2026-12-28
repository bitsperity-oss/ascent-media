import { unfold } from "./unfold.js";
import { ruler } from "../view/lengths.js";
import { line,group } from "../view/draw.js";

// Two slats share a pitch and an origin. Cuts are drawn at actual
// multiples on each slat. A remainder keeps its own physical length.
export function commonStep(a,b,step,{alt,explain,unit="cm",paper="linen",start,finish}){
  if(![a,b,step].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=96)||step>Math.min(a,b))
    throw RangeError("Längen der beiden Messstäbe prüfen");
  const pitch=626/Math.max(a,b);
  return unfold({alt,explain,start,finish,paper,body:248,draw({ctx,p,progress}){
    for(const [i,n] of [a,b].entries()){
      const y=78+104*i;
      ruler(ctx,p,{x:65,y,value:n,unit:pitch,fill:i?p.soft:p.glow,h:61,
        text:n+" "+unit,size:33,ink:p.ink});
      for(let j=step;j<n;j+=step){
        const x=65+pitch*j;
        const show=Math.min(1,Math.max(0,progress*(Math.max(a,b)+step)/step-j/step+1));
        for(const d of [1,-1]){
          line(ctx,[[x,y+d*18],[x,y+d*(18+24*show)]],p.mark,3);
        }
        group(ctx,{opacity:show},()=>line(ctx,[[x,y-42],[x,y-31]],p.ink,1.8));
      }
    }
  }});
}
