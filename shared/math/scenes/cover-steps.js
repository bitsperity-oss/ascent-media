import { duckweed } from "../material/duckweed.js";
import { group } from "../view/draw.js";
import { notation } from "../view/notation.js";
import { readRegion } from "../view/reading.js";

// A sequence of model observations. No fractional time step label is
// attached to an intermediate waterline. The pool divides every
// horizontal chord at the same ratio, including along an irregular bank.
export function coverSteps(values,{captions,alt,explain,seed=182,beat=1.35}){
  if(![2,3,4,5,6].includes(values.length)||captions.length!==values.length||
    values.some(x=>!Number.isFinite(x)||x<0||x>1)||!alt||!explain||!(Number.isFinite(beat)&&beat>.4))
    throw RangeError("Zwei bis sechs Flächenanteile mit Messzeitpunkten angeben");
  let water;
  const last=values.length-1,duration=beat*last+1.2;
  return {alt,explain,duration,paper:"night",height:478,paint({ctx,p,m,model}){
    water??=duckweed(seed);
    const step=model.show?Math.min(m.t/beat,last):0;
    const i=Math.floor(step),a=values[i],b=values[Math.min(i+1,last)];
    const phase=i===last?0:step-i;
    const open=phase<=.3?0:phase>=.87?1:m.range((i+.3)*beat,(i+.87)*beat);
    const v=open===0?a:open===1?b:a+(b-a)*open;
    water(ctx,v,m.reduced?0:m.t);
    const alpha=i===last?1:phase<=.3?1-m.range((i+.17)*beat,(i+.3)*beat):
      phase>=.87?m.range((i+.87)*beat,(i+1)*beat):0;
    if(alpha>0)group(ctx,{opacity:alpha},()=>{
      const note=captions[open===1?i+1:i];
      const rect=notation(ctx,p,note,380,438,{size:35,height:63,width:680});
      readRegion(ctx,380-rect.width/2-5,438-rect.height/2-4,rect.width+10,rect.height+8);
    });
  }};
}
