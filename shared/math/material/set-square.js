import { polar,rad,deg } from "../models/geometry.js";
import { group,label,line,polygon,dot } from "../view/draw.js";
import { arc } from "../view/geometry.js";
import { gradient } from "../view/surface.js";

// Both number scales share every tick. Angles here start at the right
// end of the base and increase counterclockwise in the upper half-plane.
export function readScales(d){
  if(!(d>=0&&d<=180))throw new RangeError("Halbkreis von 0 bis 180 Grad");
  return {outer:d,inner:180-d};
}
export function rayTick([cx,cy],x,y){
  if(Math.hypot(x-cx,y-cy)<16)return;
  return Math.round(deg(Math.atan2(Math.max(0,cy-y),x-cx))/5);
}
export const onScale=(center,r,d)=>polar(center,r,-rad(d));

const ink="#123f39",copper="#913916",paper="#fff9dc";
export function setSquare(ctx,{center,tilt=0,scale=1,protractor=true,guides=false,focus,underPrint}){
  const world=ctx.getTransform();
  group(ctx,{x:center[0],y:center[1],sx:scale,angle:-rad(tilt)},()=>{
    const O=[0,0],plate=[[-300,0],[0,-300],[300,0]];
    const sheen=gradient(ctx.createLinearGradient(-230,0,180,-153),"#fff5cdcf","#ffffffed","#ddf7e3cc","#fffbe6ef");
    polygon(ctx,plate,sheen,ink,5);
    line(ctx,[...plate,plate[0]],paper,2.4);
    if(guides){
      for(let d=40;d<=240;d+=40)line(ctx,[[d-300,-d],[300-d,-d]],ink,1.9);
      line(ctx,[[0,-296],O],ink,3.8);
      for(let i=-14;i<=14;i++){
        const x=i*20;
        line(ctx,[[x,0],[x,i%2?-8:-16]],ink,2.4);
      }
    }
    if(underPrint){
      ctx.save();
      ctx.clip(new Path2D("M-300 0 L0 -300 L300 0 Z"));
      ctx.setTransform(world);
      underPrint();
      ctx.restore();
    }
    if(protractor){
      line(ctx,[[0,-278],[0,-210]],ink,2);
      for(let i=0;i<=180;i++){
        const len=i%5?7:i%10?14:21;
        line(ctx,[onScale(O,209,i),onScale(O,209-len,i)],ink,i%5?1:i%10?2.1:3.3);
      }
      arc(ctx,O,187,-Math.PI,0,ink,1.8);
      for(const [which,r,color] of [["outer",161,ink],["inner",111,copper]]){
        if(focus===which)arc(ctx,O,r,-Math.PI+.09,-.09,"#f7c764",36);
        for(let i=0;i<=180;i+=30){
          const [x,y]=onScale(O,r,i);
          label(ctx,readScales(i)[which],x,Math.min(y,-19),{size:26,max:44,color,halo:paper,haloWidth:4,weight:600});
        }
      }
    }
    line(ctx,[[-300,0],[300,0]],ink,3);
    line(ctx,[[0,-57],O],ink,3.5);
    line(ctx,[[-11,-16],[11,-16]],ink,2.4);
    dot(ctx,0,0,12,null,ink,4.2);
    dot(ctx,0,0,10,null,paper,3);
  });
}
