import { unfold } from "./unfold.js";
import { beaker } from "../view/amount.js";
import { group,label,line } from "../view/draw.js";

// A constant cross-section. All marks and any indicated interval
// come from the very same map as the filled volume.
export function fillMark({volume,caption,start,finish,alt,explain,paper="tide",
  interval,unitText="l",capacity=1,parts=4,refine=parts,markers=[0,capacity],reading}){
  if(!(capacity>0&&volume>=0&&volume<=capacity&&parts>0&&refine>0&&refine%parts===0&&
    Number.isInteger(parts)&&Number.isInteger(refine)&&capacity*refine<=30&&
    (interval===undefined||Number.isFinite(interval)&&interval>=capacity/24&&interval<=capacity)))throw RangeError("Skala des Messbechers prüfen");
  return unfold({start,finish,alt,explain,paper,body:306,foot:105,draw({ctx,p,progress,done}){
    const y=275;
    const level=beaker(ctx,p,{x:322,y,volume,parts,capacity,refine,reveal:progress,markers,
      w:194,unit:240/capacity,unitText,size:29});
    const v=level(volume);
    line(ctx,[[420,v],[467,v]],p.mark,2.7,[5,6]);
    label(ctx,done&&reading?reading:caption,479,v,{size:35,color:p.mark,align:"left",max:251});
    if(!interval||progress===0)return;
    const n=Math.floor(volume/interval+1e-10);
    for(let i=0;i<n;i++){
      group(ctx,{opacity:n*progress-i},()=>{
        const a=level(i*interval),b=level((i+1)*interval);
        line(ctx,[[382,a-2],[404,a-2],[404,b+2],[382,b+2]],"#123839",3);
      });
    }
  }});
}
