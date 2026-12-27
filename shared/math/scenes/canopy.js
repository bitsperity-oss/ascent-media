import { boards } from "../material/jetty.js";
import { landscape } from "../material/valley.js";
import { mirrorWater } from "../material/mirror.js";
import { sail } from "../material/sail.js";
import { frond } from "../material/botany.js";
import { group,dot,line,label,polygon } from "../view/draw.js";
import { spaceFrame,origin,shadow3,move3,delta3 } from "../models/space-frame.js";

// The deck, three poles and the flat cloth share a world frame. Project
// the deck boards with the same basis as the anchor points. A second
// congruent triangle is the half-turn about the midpoint of the opposite edge.
export function canopy(anchors,{unit=77,yaw=-.51,pitch=.58,center=[353,334],seed=153}={}){
  const c=spaceFrame({unit,yaw,pitch,target:origin,center});
  const sky=landscape(),water=mirrorWater({bank:160,seed});
  const [A,B,C]=anchors;
  const lo=axis=>Math.min(...anchors.map(q=>q[axis]))-.51;
  const hi=axis=>Math.max(...anchors.map(q=>q[axis]))+.51;
  const w=(hi(0)-lo(0))*unit,h=(hi(1)-lo(1))*unit;
  const planks=boards(w,h,{seed,planks:12});
  const all=anchors.map(c.project);
  const mid=move3(B,delta3(B,C),.5),end=move3(A,delta3(A,mid),2);
  return (ctx,p,time,{paper=0,copy=0,names=true}={})=>{
    group(ctx,{opacity:1-paper},()=>{
      water(ctx,g=>sky(g,760,187,"dawn",seed),{time,tint:"#225757",wave:.41});
      const [x,y]=c.project([lo(0),hi(1),0]);
      const [u,v]=c.directions;
      group(ctx,{},()=>{
        ctx.transform(u[0]/unit,u[1]/unit,-v[0]/unit,-v[1]/unit,x,y);
        planks(ctx);
      });
      const base=anchors.map(q=>c.project(shadow3(q,2)));
      polygon(ctx,base,"#37181075");
      for(const i of [1,2,0]){
        const a=base[i],b=all[i];
        line(ctx,[a,b],"#402415",17);
        line(ctx,[a,b],"#a66b36",12);
        line(ctx,[a,b].map(([x,y])=>[x-3,y]),"#ffd78c",3);
        dot(ctx,...a,7,"#824522","#341b12",2);
      }
      frond(ctx,747,435,192,-2.16,seed+7);
      frond(ctx,-18,390,179,-.54,seed+15);
    });
    sail(ctx,all,{opacity:.95});
    if(copy){
      const U=move3(mid,delta3(mid,end),copy);
      const points=[B,C,U].map(c.project);
      group(ctx,{opacity:copy},()=>{
        polygon(ctx,points,p.other+"50",p.other,3);
        line(ctx,points.slice(0,2),p.ink,3,[10,7]);
      });
    }
    for(const [i,q] of all.entries()){
      dot(ctx,...q,7,"#ffc465","#392717",3);
      if(names){
        const point=move3(q,[[30,19],[22,-15],[-24,-12]][i]);
        dot(ctx,...point,17,"#123636");
        label(ctx,"ABC"[i],...point,{size:21,color:"#ffefb4",weight:600});
      }
    }
  };
}
