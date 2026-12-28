import { line,label,trace } from "./draw.js";
import { clamp } from "../core/numbers.js";

// Keep the two tips of the ink stroke and the exact term it removes.
// The unbroken letterforms matter for a² vs a³, 9 vs 4 and signs.
export function strike(ctx,text,x,y,style,{progress=1,w,h,ink="#962f1d",paper="#fff9d6",width=4}){
  if(progress>0){
    const path=trace([[x-w/2,y+h/2],[x+w/2,y-h/2]],clamp(progress));
    line(ctx,path,paper,width+2.6);
    line(ctx,path,ink,width);
  }
  label(ctx,text,x,y,progress>0?{halo:paper,haloWidth:3.5,...style}:style);
}
