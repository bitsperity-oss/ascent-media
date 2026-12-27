import { seedbed } from "../material/seedbed.js";
import { group,box,line,dot,label } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { frond } from "../material/botany.js";

// The frame is fixed before sampling. The actual outcomes stay in a
// separate layer so a selection can be shown without leaking results.
export function shadedBed({cols=10,rows=10,edge=2,green,seed=315}){
  if(!(edge>0&&edge<cols))throw RangeError("Zwei Gruppen erforderlich");
  const side=Math.min(342/cols,342/rows);
  const design={seed,side},spots=seedbed(cols,rows,()=>"seed",design);
  const results=seedbed(cols,rows,i=>green.has(i)?"green":"seed",design);
  const x=215-spots.w/2,y=200-spots.h/2,width=side*edge;
  const items=Array.from({length:cols*rows},(_,i)=>i);
  const area=i=>i<edge*rows?"edge":"inside";
  const successes=items.filter(i=>green.has(i)&&area(i)==="edge").length;
  function paint(ctx,p,{open=0,highlight=[],legends,edgeOpen=0}={}){
    group(ctx,{x,y},()=>{
      box(ctx,-8,-8,spots.w+16,spots.h+16,"#edc88c",9,"#5a3722");
      spots.draw(ctx);
      for(const [a,w,k] of [[0,width,edgeOpen],[width,spots.w-width,open]]){
        if(!k)continue;
        group(ctx,{},()=>{
          ctx.beginPath();ctx.rect(a,0,w,k*spots.h);ctx.clip();results.draw(ctx);
        });
      }
      box(ctx,0,0,width,spots.h,"#ffdf4f2e");
      box(ctx,width,0,spots.w-width,spots.h,gradient(ctx.createLinearGradient(width,0,spots.w,spots.h),
        "#112e3b2c","#0b21365b","#07192272"));
      line(ctx,[[width,0],[width,spots.h]],"#ffe395",4,[9,5]);
      for(const i of highlight){
        const [u,v]=spots.center(i);
        dot(ctx,u,v,side*.42,"#18312872","#ffe391",3);
        dot(ctx,u,v,side*.16,"#fff5cd");
      }
    });
    frond(ctx,738,-7,154,2.77,seed);
    frond(ctx,791,54,137,2.82,seed+21);
    for(const [j,text] of legends.entries()){
      label(ctx,text,560,144+104*j,{size:31,max:294,color:j?p.ink:p.mark,weight:580});
    }
    return {successes};
  }
  return {paint,items,area,successes};
}
