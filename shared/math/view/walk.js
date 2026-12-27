import { decimal,numberLine } from "./plot.js";
import { arrow,dot,label,line,box,group } from "./draw.js";
import { mix } from "../core/numbers.js";

export function signed(value){return (value>0?"+":"")+decimal(value);}
export function baseline(ctx,p,{from=-5,to=5,y=239,start=64,width=632,step=1,size=25}={}){
  const at=numberLine(ctx,from,to,start,y,width,p,{step,size});
  if(from<=0&&to>=0)line(ctx,[[at(0),y-13],[at(0),y+9]],p.ink,3);
  return at;
}
// One arrow for a signed change. Endpoints live on the axis, the arrow can sit in another lane.
export function walk(ctx,p,at,{a,b,y=239,lane=130,progress=1,color=p.mark,
  text=signed(b-a),below=lane>y,size=31,mark=true,guides=true}){
  const u=at(a),v=at(mix(a,b,progress));
  const end=lane>y?Math.min(lane,y+50):y;
  if(guides)line(ctx,[[u,end],[u,lane],[v,lane],[v,end]],color,1.8,[6,6]);
  if(mark)dot(ctx,u,y,6,p.paper,color,3);
  if(a===b)dot(ctx,u,lane,8,color);
  else arrow(ctx,[u,lane],[v,lane],color,5,Math.min(17,Math.abs(u-v)*.4));
  if(mark)dot(ctx,v,y,8,color,p.paper,1.7);
  if(text!==null){
    const x=(u+at(b))/2,z=lane+(below?35:-32);
    group(ctx,{opacity:Math.max(0,progress*3-2)},()=>{
      label(ctx,text,x,z,{color,size,face:"Fraunces",max:2*Math.min(x,760-x)-8});
    });
  }
}
export function flag(ctx,p,x,y,name,color=p.mark,up=true){
  const z=up?y-74:y+36;
  line(ctx,[[x,y],[x,z+21]],color,3);
  box(ctx,x-48,z,96,44,color,18);
  label(ctx,name,x,z+22,{color:p.paper,size:27});
}
