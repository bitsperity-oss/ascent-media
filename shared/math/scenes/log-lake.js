import { mirrorWater } from "../material/mirror.js";
import { landscape } from "../material/valley.js";
import { plane } from "../models/plane.js";
import { expPath } from "../view/exp.js";
import { group,dot,line } from "../view/draw.js";
import { glow } from "../material/fireflies.js";

// y=x is horizontal in the first shot. Rotate the coordinate frame
// around its origin, preserving the physical length of each unit.
export function logLake(f,{bound=3.5,seed=786}={}){
  const sky=landscape(),water=mirrorWater({seed,bank:200});
  const g=plane([-bound,bound],[-bound,bound],[-163,-163,326,326],true);
  const a=expPath(g,f),b=expPath(g,f,{inverse:true});
  return (ctx,p,t,{at=0,angle=Math.PI/4,reflection=1,axis=1,guide=1,night=1,flow=1}={})=>{
    if(night>0)group(ctx,{opacity:night},()=>water(ctx,c=>sky(c,760,200,"night",seed),
      {time:t,tint:"#205c64",opacity:.78,wave:flow}));
    group(ctx,{x:380,y:200,angle},()=>{
      const A=g.point(at,f.value(at)),B=g.point(f.value(at),at);
      if(axis>0)group(ctx,{opacity:axis},()=>{
        line(ctx,[g.point(-bound,-bound),g.point(bound,bound)],p.ink,2.4,[10,7]);
        for(const [x,y] of [[1,0],[0,1]]){
          line(ctx,[g.point(-bound*x,-bound*y),g.point(bound*x,bound*y)],p.ink+"a5",1.8);
          for(let j=Math.ceil(-bound);j<=bound;j++){
            line(ctx,[g.point(j*x-.06*y,j*y-.06*x),g.point(j*x+.06*y,j*y+.06*x)],p.ink,1.8);
          }
        }
      });
      const draw=(pts,color,at)=>{
        line(ctx,pts,"#112736ba",8);line(ctx,pts,color,4.7);
        glow(ctx,...at,26,color);
        dot(ctx,...at,7,color,"#132a2c",2.4);
      };
      group(ctx,{opacity:guide},()=>line(ctx,[A,B],p.ink,2.5,[5,6]));
      draw(a,p.mark,A);
      group(ctx,{opacity:reflection},()=>draw(b,p.other,B));
    });
  };
}
