import { gradient,layer } from "../view/surface.js";
import { line,group } from "../view/draw.js";
import { sprout } from "../view/garden.js";
import { pebble } from "./stone.js";
import { grain } from "./fibre.js";
import { random } from "../core/numbers.js";

// Paint the still bank once. Water remains a separate moving layer.
export function bank(w,h,paths,{seed=432,bed=70,soil="#b89162"}={}){
  return layer(w,h,ctx=>{
    const r=random(seed);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,w,h),"#a9b866","#d4c175","#86a25b");
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<320;i++)sprout(ctx,w*r(),h*r(),2+r()*22,seed+i);
    for(const path of paths)line(ctx,path.coords,"#62573590",bed+14);
    for(const path of paths)line(ctx,path.coords,soil,bed+8);
    for(const path of paths)line(ctx,path.coords,"#947350",bed);
    for(const path of paths){
      for(let j=0;j<path.length/8;j++){
        const d=r()*path.length,[x,y]=path.point(d),[a,b]=path.point(d+1);
        const angle=Math.atan2(b-y,a-x);
        const v=bed*(r()-.5);
        group(ctx,{x,y,angle},()=>{
          pebble(ctx,j,0,v,3+r()*8);
          if(Math.abs(v)>bed*.37)sprout(ctx,0,v*1.41,7+r()*9,j);
        });
      }
    }
    grain(ctx,16,seed,2);
  },1.6);
}
