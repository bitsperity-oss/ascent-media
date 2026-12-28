import { unfold } from "./unfold.js";
import { equalParts } from "../models/equal-parts.js";
import { label,box,line,group } from "../view/draw.js";
import { wovenScale } from "../view/woven-scale.js";
import { bean } from "../material/bean.js";
import { frac } from "../view/notation.js";
import { mix,clamp } from "../core/numbers.js";

// A literal magnification of the count changes the grid on the same
// strip. Keep the end of the coloured stretch still throughout.
export function repartition(count,parts,target,{alt,explain}){
  const before=equalParts(count,parts),after=before.ratio.mul(target);
  if(after.d!==1n||count>parts)throw RangeError("Teilung ist nicht passend");
  const numerator=Number(after.n);
  return unfold({alt,explain,start:[frac(count,parts),"=",frac("?",target)],
    finish:[frac(count,parts),"=",frac(numerator,target)],
    draw({ctx,p,progress,done}){
      const shape={parts,count},x=68,w=624;
      const {end}=wovenScale(ctx,p,x,37,w,64,shape);
      line(ctx,[[end,22],[end,231]],p.mark,3,[5,6]);
      group(ctx,{opacity:clamp(progress*3)},()=>{
        wovenScale(ctx,p,x,151,w,64,{...shape,extra:target,weight:1-progress,progress,ink:"#276378"});
      });
      if(done)label(ctx,numerator+" von "+target,end>380?208:550,125,{size:31,color:p.ink});
    }});
}

// Match small strips to wholes, in either reading direction.
export function mixedLengths(count,parts,{alt,explain,reverse=false}){
  const a=equalParts(count,parts),complete=a.full;
  if(complete<1||complete>4||!a.left)throw RangeError("Gemischte Zahl prüfen");
  const value=frac(count,parts),sum=[complete,"+",frac(a.left,parts)];
  const width=644/((complete+1)*parts);
  return unfold({alt,explain,start:reverse?sum:value,finish:reverse?[sum,"=",value]:[value,"=",sum],
    draw({ctx,p,progress,done}){
      const u=reverse?1-progress:progress;
      const gap=u*22,step=width-gap*complete/(parts*(complete+1));
      for(let i=0;i<=complete;i++){
        const w=step*parts;
        const x=58+(w+gap)*i;
        const count=i===complete?a.left:parts;
        wovenScale(ctx,p,x,79,w,86,{parts,count,weight:1-u*.68,ink:i===complete?"#a64a2c":"#226a57"});
        if(u>.84)label(ctx,i===complete?a.left+"/"+parts:"1",x+w/2,204,{color:p.ink,size:36});
      }
      if(done&&!reverse)label(ctx,"Ganze und Rest",380,36,{size:33,color:p.ink});
    }});
}

// Fractions of finite sets. Every column has the exact same number of
// visible seeds. A missing group starts out entirely absent.
export function beanGroups(count,parts,each,{alt,explain,reverse=false}){
  if(![parts,each,count].every(Number.isSafeInteger)||parts>9||count>parts||count<1||each<1||each>8)
    throw RangeError("Anzahl der Bohnen prüfen");
  const total=parts*each,part=count*each;
  const text=frac(count,parts);
  return unfold({alt,explain,start:reverse?[text,"von","?","=",part]:[text,"von",total,"=","?"],
    finish:reverse?[part,":",count,"·",parts,"=",total]:[total,":",parts,"·",count,"=",part],
    draw({ctx,p,progress}){
      const width=Math.min(175,670/parts),r=Math.min(24,width/5,76/Math.ceil(each/2));
      for(let i=0;i<parts;i++){
        const x=380+(i-(parts-1)/2)*width;
        const alpha=reverse&&i>=count?clamp((progress-.52)*2.1):1;
        group(ctx,{opacity:alpha},()=>{
          group(ctx,{opacity:clamp(progress*2)},()=>box(ctx,x-width*.46,16,width*.92,212,i<count?"#c3d7ab":"#f2dfbc",12,p.ink));
          for(let j=0;j<each;j++){
            const start=x+(each%2&&j===each-1?0:j%2?1:-1)*width/4;
            const y=123+(Math.floor(j/2)-(Math.ceil(each/2)-1)/2)*2.5*r;
            const end=x+(each%2&&j===each-1?0:j%2?1:-1)*1.24*r;
            bean(ctx,reverse?end:mix(start,end,progress),reverse?y:mix(123+(Math.floor(j/2)-(Math.ceil(each/2)-1)/2)*2.21*r,y,progress),r,{id:i*each+j,light:i>=count&&progress===1});
          }
        });
      }
    }});
}
