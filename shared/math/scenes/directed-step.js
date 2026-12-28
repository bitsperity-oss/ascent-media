import { spaceFrame } from "../models/space-frame.js";
import { componentPath } from "../models/component-path.js";
import { planeGrid,axes3,spot3,vector3,components3 } from "../view/space.js";
import { group,box } from "../view/draw.js";
import { nightGrass } from "../material/fireflies.js";
import { unfold } from "./unfold.js";

export function directedStep(a,b,{bounds=[[0,5],[0,6],[0,5]],yaw=[2.43,2.60],pitch=.19,
  names=["A","B"],offsets=[[-26,-15],[22,-16]],night=true,seed=153,start,finish,alt,explain}){
  const scene=t=>spaceFrame({view:[67,50,626,302],box:bounds,yaw:yaw[0]+t*(yaw[1]-yaw[0]),pitch});
  const walk=componentPath(a,b,Array.from({length:33},(_,i)=>scene(i/32)));
  if(walk.clearance<18)throw RangeError("Kamerawinkel ändern, Komponenten verdecken sich");
  let field;
  return unfold({paper:night?"night":"tide",body:395,develop:4.7,start,finish,alt,explain,
    draw({ctx,p,m,model,progress,h}){
      if(night){
        field??=nightGrass(seed);
        group(ctx,{},()=>{
          ctx.beginPath();ctx.rect(0,0,760,h);ctx.clip();field(ctx);
          box(ctx,0,0,760,h,"#0c252f88");
        });
      }
      const c=scene(progress);
      planeGrid(ctx,p,c,2);
      group(ctx,{opacity:.78},()=>axes3(ctx,p,c,{originName:"",labels:false,size:26}));
      if(model.show){
        const {progress:legs}=walk.at(m.range(.12,3.32,t=>t));
        components3(ctx,p,c,a,walk.shift,{order:walk.order,progress:legs,width:4.8,head:15});
        const t=m.range(3.43,4.52);
        vector3(ctx,p,c,a,b,{ink:p.paper,t,width:10,head:22});
        vector3(ctx,p,c,a,b,{ink:night?p.glow:p.mark,t,width:5.7,head:16});
      }
      for(const [i,q] of [a,b].entries())
        spot3(ctx,p,c,q,{ink:i?p.mark:p.other,name:names[i],offset:offsets[i]});
    }});
}
