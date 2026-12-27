import { planeCover } from "../models/plane-cover.js";
import { path3 } from "./line-window.js";
import { group } from "./draw.js";

export function planeLine(ctx,c,path,section,{box=c.box,ink="#fbc776",halo,
  width=5,opacity=.75,dash=[6,7],from=path?.from,to=path?.to}={}){
  const parts=planeCover(path,section,box,c.normal);
  for(const {a,b,hidden} of parts){
    const l=Math.max(a,from),r=Math.min(b,to);
    if(l>r)continue;
    group(ctx,{opacity:hidden?opacity:1},()=>{
      const style={a:l,b:r,width,dash:hidden?dash:[]};
      if(halo)path3(ctx,c,path,halo,{...style,width:width+3});
      path3(ctx,c,path,ink,style);
    });
  }
  return parts;
}
