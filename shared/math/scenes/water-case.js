import { orbit } from "../view/solid.js";
import { group,dot,line,label,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { shadow } from "../material/bench.js";
import { random } from "../core/numbers.js";
import { interpolate } from "../models/plane.js";

const glass="#c5f3ec",edge="#173c39",shine="#fffada",teal="#6feadb";
export function waterCase(ctx,model,{x=242,y=166,unit=20,yaw=.44,pitch=.29,
  fraction=0,ripple=0,measure=false,marks=false,caption}={}){
  if(!(fraction>=0&&fraction<=1&&yaw>=0&&yaw<Math.PI/2&&pitch>=0&&pitch<Math.PI/2))
    throw RangeError("Füllung und Blickrichtung prüfen");
  const {width:w,depth:d,height:h,wall:t}=model;
  const c=orbit({yaw,pitch,target:[w/2,d/2,h/2],scale:unit,center:[x,y]});
  const rect=(z,add=0)=>[[-add,-add,z],[w+add,-add,z],[w+add,d+add,z],[-add,d+add,z]].map(c.project);
  const a=rect(0),b=rect(h),outer=rect(-t,t),rim=rect(h,t),level=rect(h*fraction);
  const quad=(low,high,i)=>[low[i],low[(i+1)%4],high[(i+1)%4],high[i]];
  const e=unit*w;
  shadow(ctx,x+6,outer[1][1]+3,e*.96,e*.071);
  polygon(ctx,outer,"#172a2c9b",glass,2.4);
  for(const i of [2,3])polygon(ctx,quad(outer,rim,i),"#a7ede744",glass,2.4);
  polygon(ctx,a,"#6dc1c265",edge,2.5);
  if(fraction>0){
    const fill=gradient(ctx.createLinearGradient(0,level[0][1],0,a[0][1]+1),
      "#65cdd4db","#2d97a6e6","#146575e6","#0e424e");
    for(const i of [1,0]){
      const side=quad(a,level,i);
      polygon(ctx,side,fill,"#4ba2ab",2.3);
      if(i)polygon(ctx,side,"#09284973");
      group(ctx,{},()=>{
        polygon(ctx,side);ctx.clip();
        const rng=random(i+101);
        for(let j=0;j<35;j++){
          const [u,v]=interpolate(level[i],level[i+1],rng());
          const z=(rng()+ripple*.046)%1;
          dot(ctx,u,v+(1-z)*h*unit,1.3+rng()*1.75,"#f7ffd54d");
        }
      });
    }
    polygon(ctx,level,gradient(ctx.createLinearGradient(x-e/2,0,x+e/2,0),"#38aeaf","#95e1c4","#3fa7b8"),shine,2.6);
    group(ctx,{},()=>{
      polygon(ctx,level);ctx.clip();
      const rand=random(72);
      for(let j=0;j<35;j++){
        const [u,v]=c.project([rand()*w,rand()*d,h*fraction]);
        const du=4*Math.sin(j+ripple*.64);
        line(ctx,[[u+du,v],[u+du+rand()*e*.18,v]],"#f9ffd483",1.3);
      }
    });
  }
  for(const i of [1,0]){
    const f=quad(outer,rim,i);
    polygon(ctx,f,"#d4fffc20",glass,2.4);
    group(ctx,{},()=>{
      polygon(ctx,f);ctx.clip();
      const [x,y]=interpolate(f[2],f[3],.22);
      line(ctx,[[x+2,y-14],[x-85,y+h*unit+34]],"#ffffeb26",27);
      line(ctx,[[x+19,y-9],[x-68,y+h*unit+38]],"#fff2d330",4);
    });
  }
  for(let i=0;i<4;i++){
    if(t)polygon(ctx,quad(rim,b,i),"#d8fff991",glass,1.6);
    else line(ctx,[b[i],b[(i+1)%4]],glass,2.7);
  }
  if(marks){
    for(let i=0;i<=h;i++){
      const [x,y]=c.project([0,0,i]);
      line(ctx,[[x,y],[x+(i%5?7:16),y]],shine,2);
    }
  }
  if(measure){
    const side=measure==="outside"?outer:a;
    for(const [i,p] of side.entries())if(i<3)dot(ctx,...p,5,teal,edge,2);
    const top=measure==="outside"?rim:b;
    line(ctx,[top[0],side[0],side[1],side[2]],edge,8);
    line(ctx,[top[0],side[0],side[1],side[2]],teal,4.7);
  }
  if(caption)label(ctx,caption,x,level[0][1]-22,{size:31,color:shine,halo:edge});
  return {c,base:a,top:b,outer,rim,level};
}
