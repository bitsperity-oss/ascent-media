import { mathLines } from "../view/math-lines.js";
import { group } from "../view/draw.js";

// A short worked example. Every line carries its own operation or
// justification. The first line holds the question and slides up first.
// Timing has no bearing on the contents of any complete equation.
export function working(rows,{alt,explain,paper="linen",size=44,height=370,beat=1.28}){
  if(![2,3,4].includes(rows.length)||rows.some(row=>!Array.isArray(row)||!row[0]||row.length>2)||
    !alt||!explain||!(beat>0&&Number.isFinite(beat)))throw Error("Zwei bis vier vollständige Rechenschritte angeben");
  const lines=rows.map(([entry,reason],i)=>[i===0?0:.78+(i-1)*beat,entry,reason]);
  const span=Math.min(.57,beat*.7);
  const duration=lines.at(-1)[0]+span+1.25;
  return {alt,explain,paper,height,duration,paint({ctx,p,m,model}){
    const shift=(height-20)*(1-1/lines.length)/2;
    const rise=model.show?m.range(.08,.74):0;
    group(ctx,{y:shift*(1-rise)},()=>{
      mathLines(ctx,p,m,lines,{size,h:height-20,span});
    });
  }};
}
