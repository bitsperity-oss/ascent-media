import { group,dot,line,label,polygon } from "./draw.js";
import { arc,segmentMarks } from "./geometry.js";
import { polar,minus,unit,plus,times,perp } from "../models/geometry.js";
import { interpolate } from "../models/plane.js";

// A compass seen in perspective over a flat drawing. Both tips stay on the
// actual curve/centre regardless of rotation or the projection of the hinge.
export function sweep(ctx,p,o,r,t,{color=p.mark,start=0,span=2*Math.PI,tool=true,opacity=1}={}){
  if(t<=0)return;
  const a=start+span*t,b=polar(o,r,a);
  group(ctx,{opacity},()=>{
    arc(ctx,o,r,start,a,color,3);
    dot(ctx,...o,4,color);
    if(!tool||t>=1)return;
    const h=plus(interpolate(o,b,.5),[9,-Math.min(90,r*.72)]);
    const crown=plus(h,[3,-26]);
    for(const tip of [o,b]){
      const mid=interpolate(h,tip,.8);
      line(ctx,[crown,h,mid,tip],"#473932",3);
      line(ctx,[h,mid],"#4e402f",10);
      line(ctx,[h,mid],"#bc8749",7);
      line(ctx,[h,mid],"#f7d792",2.4);
      dot(ctx,...mid,6,"#3d5152","#dcc48e",2);
    }
    line(ctx,[h,crown],"#5c4c3e",7);
    dot(ctx,...h,11,"#bb884e","#5c4c3e",2);
    dot(ctx,...h,5,"#fae3aa","#745441",1.3);
    dot(ctx,...b,4,color);
  });
}
export function straight(ctx,a,b,color,{length=960,t=1,width=2,dash=[8,6],center=a}={}){
  if(t<=0)return;
  const v=times(unit(minus(b,a)),length*t);
  line(ctx,[minus(center,v),plus(center,v)],color,width,dash);
}
export function vertex(ctx,p,o,text,{offset=[0,-25],ink=p.ink,size=25,r=5,halo}={}){
  dot(ctx,...o,r,ink,p.paper,1.8);
  if(text)label(ctx,text,...plus(o,offset),{size,color:ink,weight:600,halo});
}
export function measure(ctx,p,a,b,text,{ink=p.mark,t=1,n=0,offset=25,size=25,halo}={}){
  if(t<=0)return;
  const end=interpolate(a,b,t);
  line(ctx,[a,end],ink,3.5);
  if(t>=1){
    if(n)segmentMarks(ctx,a,b,ink,n,8);
    if(text){
      const normal=times(unit(perp(minus(b,a))),offset);
      label(ctx,text,...plus(interpolate(a,b,.5),normal),{color:ink,size,halo});
    }
  }
}
export function area(ctx,p,points,alpha=.16,color=p.mark){
  group(ctx,{opacity:alpha},()=>polygon(ctx,points,color));
}
