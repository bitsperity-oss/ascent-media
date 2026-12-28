import { group,dot,line } from "./draw.js";
import { typeset } from "./notation.js";
import { measuredBox,formulaBlock } from "./formula-areas.js";
import { readRegion } from "./reading.js";

export const integral=(a,b,body,variable="x",ink)=>({op:"integral",a,b,body,variable,ink});
export const evaluateAt=(a,b,body,ink)=>({op:"brackets",a,b,body,ink});

// Reserve space for both bounds, including expressions. The integral is
// drawn as ink, so it remains available with a small embedded font subset.
function component(ctx,node,size,ink){
  if(!node.op)return typeset(ctx,node,size,ink);
  return measuredBox(ctx,node,bounded(ctx,node,size,ink));
}
function bounded(ctx,node,size,ink){
  const c=node.ink??ink;
  const lo=typeset(ctx,node.a,size*.59,c),hi=typeset(ctx,node.b,size*.59,c);
  const body=typeset(ctx,node.body,size,c);
  const cap=Math.max(size*.81,body.up+.11*size,body.down+.11*size);
  if(node.op==="brackets"){
    const gap=.24*size,w=body.w+2*gap;
    return {w:w+.12*size+Math.max(lo.w,hi.w),up:cap+hi.up+hi.down*.45,down:cap+lo.down+lo.up*.45,
      draw(x,y){
        for(const [u,d] of [[x,1],[x+w,-1]])line(ctx,[[u+.15*d*size,y-cap],[u,y-cap],[u,y+cap],[u+.15*d*size,y+cap]],c,.05*size);
        body.draw(x+gap,y);
        hi.draw(x+w+.12*size,y-cap);lo.draw(x+w+.12*size,y+cap);
      }};
  }
  const suffix=typeset(ctx,"d"+node.variable,size*.95,c);
  const upper=.83*size,lower=.4*size;
  const offset=Math.max(upper+hi.w,lower+lo.w)+.21*size;
  const h=cap+.33*size;
  return {w:offset+body.w+.24*size+suffix.w,
    up:h+.12*size+hi.up,down:h+.12*size+lo.down,
    draw(x,y){
      group(ctx,{x:x+.44*size,y,sx:size,sy:h},()=>{
        for(const d of [1,-1]){
          group(ctx,{angle:d<0?Math.PI:0},()=>{
            ctx.beginPath();ctx.moveTo(-.058,.01);
            ctx.bezierCurveTo(.065,-.64,.01,-1.06,.308,-1.06);
            ctx.bezierCurveTo(.465,-1.06,.386,-.919,.328,-.977);
            ctx.bezierCurveTo(.132,-1.055,.186,-.644,.058,.01);
            ctx.closePath();ctx.fillStyle=c;ctx.fill();
            dot(ctx,.358,-1.009,.051,c);
          });
        }
      });
      hi.draw(x+upper,y-h);lo.draw(x+lower,y+h);
      body.draw(x+offset,y);
      suffix.draw(x+offset+body.w+.24*size,y);
    }};
}
export function integralLine(ctx,p,parts,x=380,y=200,{size=47,width=687,height=328,ink=p.ink}={}){
  const boxes=parts.map(node=>component(ctx,node,size,ink)),gap=.22*size;
  const w=boxes.reduce((v,b)=>v+b.w+gap,-gap);
  const up=Math.max(...boxes.map(v=>v.up)),down=Math.max(...boxes.map(v=>v.down));
  const k=Math.min(1,width/w,height/(up+down));
  group(ctx,{x,y,sx:k},()=>{
    formulaBlock(ctx,parts,-w/2,-(up+down)/2,w,up+down,()=>{
      let u=-w/2;
      for(const box of boxes){box.draw(u,(up-down)/2);u+=box.w+gap;}
    });
  });
  readRegion(ctx,x-k*w/2,y-k*(up+down)/2,k*w,k*(up+down));
  return {width:k*w,height:k*(up+down)};
}
