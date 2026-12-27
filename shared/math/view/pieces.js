import { group,box,label,line } from "./draw.js";
import { edgesOf } from "../models/dissection.js";

// Material, grid and seam rotate together. Upright area labels remain
// readable throughout a move, even for tall, narrow pieces.
export function piece(ctx,p,shape,{x=0,y=0,unit=1,opacity=1,fill=p.soft,edge=p.ink,
  pattern,text,ink=p.ink,size=32,grid,shadow=0,dash}={}){
  const w=shape.w*unit,h=shape.h*unit;
  group(ctx,{x:x+shape.x*unit,y:y+shape.y*unit,opacity},()=>{
    group(ctx,{angle:shape.angle},()=>{
      if(shadow)box(ctx,-w/2+shadow*.7,-h/2+shadow,w,h,"#1b372d33",1);
      if(pattern)pattern(ctx,-w/2,-h/2,w,h);
      if(fill)box(ctx,-w/2,-h/2,w,h,fill);
      if(grid>0){
        for(let i=grid;i<shape.w-1e-8;i+=grid)line(ctx,[[-w/2+unit*i,-h/2],[-w/2+unit*i,h/2]],p.ink+"57",1.3);
        for(let i=grid;i<shape.h-1e-8;i+=grid)line(ctx,[[-w/2,-h/2+unit*i],[w/2,-h/2+unit*i]],p.ink+"57",1.3);
      }
      if(edge){
        if(dash)ctx.setLineDash(dash);
        box(ctx,-w/2,-h/2,w,h,null,0,edge);
      }
    });
    if(text){
      const c=Math.abs(Math.cos(shape.angle)),s=Math.abs(Math.sin(shape.angle));
      const available=Math.min(c>1e-8?w/c:Infinity,s>1e-8?h/s:Infinity);
      label(ctx,text,0,0,{size,color:ink,face:"Fraunces",max:available*.88});
    }
  });
  return edgesOf(shape).map(([u,v])=>[u*unit+x,v*unit+y]);
}
