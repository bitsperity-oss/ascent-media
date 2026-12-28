import { line,label,group } from "./draw.js";
import { rod } from "../material/rod.js";
import { clamp } from "../core/numbers.js";

// A length stays in model units until it reaches its ruler. Split marks can be
// added without changing the amount or moving the endpoint.
export function ruler(ctx,p,{x=80,y,value,unit,fill=p.soft,h=55,text=value,part=0,
  ink=p.ink,opacity=1,edge=p.ink,size=30,inside=true,offset=0}){
  const w=value*unit;
  if(w<=0)return x;
  group(ctx,{opacity},()=>{
    rod(ctx,x,y-h/2,w,h,{fill,edge,unit,offset});
    if(part>0){
      for(let j=part;j<value;j+=part) {
        const u=x+j*unit;
        line(ctx,[[u,y-h/2],[u,y+h/2]],edge,1.6,[5,4]);
      }
    }
    if(text!==null){
      const dx=inside?x+w/2:x+w+16;
      label(ctx,text,dx,y,{color:ink,align:inside?"center":"left",size,max:inside?w-5:120,face:"Fraunces"});
    }
  });
  return x+w;
}
export function measures(ctx,p,{x=80,y,value,unit,step,progress=1,h=48,fill=p.glow,ink=p.ink}){
  const n=Math.floor(value/step);
  for(let i=0;i<n;i++){
    ruler(ctx,p,{x:x+i*step*unit,y,value:step,unit,fill,h,ink,opacity:clamp(progress*n-i)});
  }
  return value-n*step;
}
