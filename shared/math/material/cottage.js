import { group,dot,box,polygon,line } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// The lit window is the coordinate anchor. Changing the roof or the scale
// leaves it in place when the landscape fades into a map.
export function lantern(ctx,[x,y],r=45,color="#ffc35e",intensity=1){
  group(ctx,{opacity:intensity},()=>{
    dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x,y,0,x,y,r),color+"d9",color+"49",color+"00"));
    dot(ctx,x,y,r*.09,"#fff8cd");
  });
}
export function cottage(ctx,[x,y],{size=1,roof="#bd5733",light=1}={}){
  group(ctx,{x,y,sx:size},()=>{
    box(ctx,8,-30,6,20,"#6b4840");
    polygon(ctx,[[-19,14],[-19,-10],[0,-26],[19,-10],[19,14]],"#e6bb85");
    polygon(ctx,[[19,14],[19,-10],[42,-14],[42,10]],"#855642");
    polygon(ctx,[[-24,-8],[0,-31],[23,-10],[19,-7],[0,-24],[-20,-5]],"#602e26");
    polygon(ctx,[[0,-31],[22,-34],[47,-14],[23,-10]],roof);
    for(let i=3;i<21;i+=5)line(ctx,[[i,-30],[23+i,-11]],"#33172233",1.3);
    box(ctx,-8,-8,16,16,"#503324");
    box(ctx,25,-8,11,20,"#3c2c29");
    group(ctx,{opacity:light},()=>{
      box(ctx,-6,-6,12,12,"#ffec93");
      lantern(ctx,[0,0],39);
      for(const i of [0,1])line(ctx,i?[[0,-6],[0,6]]:[[-6,0],[6,0]],"#7c472e",1.3);
    });
  });
}
