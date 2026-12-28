import { blade } from "./leaf.js";
import { group,dot,line } from "../view/draw.js";

// A broad blade with one cut in its edge. Its hinge is the origin.
// Clip the actual painted texture. The tip of the cut is the same
// geometric point that we use for tracing and constructions.
export function notchedLeaf(seed=48){
  const tissue=blade(seed),a=.4,b=1.02,stem=12;
  const cut=[269,-41];
  const mask=new Path2D();
  mask.rect(-48,-162,478,324);
  mask.moveTo(196,-137);mask.lineTo(...cut);mask.lineTo(329,-136);mask.closePath();
  const notch=[b*cut[1],-stem-a*cut[0]];
  function draw(ctx,{mark=0,color="#ffac46"}={}){
    line(ctx,[[0,0],[0,-25]],"#3e3014",7);
    line(ctx,[[-1,0],[-1,-23]],"#dcc36d",3.3);
    group(ctx,{angle:-Math.PI/2,sx:a,sy:b,y:-stem},()=>{
      ctx.clip(mask,"evenodd");
      tissue(ctx);
    });
    if(mark>0)group(ctx,{opacity:mark},()=>{
      dot(ctx,...notch,11,color,"#183831",3);
      dot(ctx,...notch,4,"#fff9d8");
    });
  }
  return {draw,notch};
}
