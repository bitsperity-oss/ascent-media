import { brush } from "../material/ink.js";
import { writingBrush } from "../material/writing-brush.js";
import { layer } from "./surface.js";
import { group,dot } from "./draw.js";
import { clamp } from "../core/numbers.js";

// Draw the whole stroke once. Revealing it by position keeps the grain
// and fibre pattern behind a moving tip unchanged, even after a seek.
export function brushTrail(g,f,{ink="#2b4a3e",width=9,seed=59}={}){
  const nib=writingBrush(ink,seed),left=g.x(g.x0),right=g.x(g.x1),top=g.y(g.y1),bottom=g.y(g.y0);
  const w=right-left,h=bottom-top;
  const path=layer(w,h,c=>{
    const n=Math.ceil(w*1.8);
    const points=Array.from({length:n+1},(_,i)=>{
      const x=g.x0+(g.x1-g.x0)*i/n;return [w*i/n,g.y(f(x))-top];
    });
    brush(c,points,{seed,width,ink});
  },2);
  return (ctx,x,{angle=.82,scale=.48,tip=1,lift=0,paintTo=x}={})=>{
    const u=clamp(x,g.x0,g.x1),a=clamp((paintTo-g.x0)/(g.x1-g.x0));
    if(a>0)ctx.drawImage(path,0,0,a*path.width,path.height,left,top,w*a,h);
    const P=g.point(u,f(u));
    dot(ctx,...P,4.7,ink);
    group(ctx,{opacity:tip},()=>nib(ctx,P,{angle,scale,lift}));
    return P;
  };
}
