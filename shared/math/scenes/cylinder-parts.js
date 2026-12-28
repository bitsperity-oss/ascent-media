import { cylinderParts } from "../models/cylinder-parts.js";
import { turned,clay } from "../view/turned.js";
import { meshLayer } from "../view/mesh-buffer.js";
import { orbit } from "../view/solid.js";
import { label,group } from "../view/draw.js";
import { unfold } from "./unfold.js";

export function pairedCylinders(sizes,{start,finish,headings,alt,explain,paper="linen"}){
  const pair=cylinderParts(sizes),scale=Math.min(...pair.extents.map(d=>324/d));
  const glazes=[clay([95,161,151]),clay([217,135,75])];
  const cut=clay([225,187,124]);
  let render;
  return unfold({paper,body:418,develop:5.25,start,finish,alt,explain,draw({ctx,p,m,model,ratio=1}){
    const density=Math.min(3,Math.max(1.25,Math.ceil(ratio*2)/2));
    if(!render||render.density!==density)render={density,paint:meshLayer([15,67,340,344],density)};
    for(const side of [0,1]){
      const phase=Number(model.show);
      const opening=phase*m.range(.75+side*1.41,3.54+side*1.5);
      const {pitch,parts}=pair.at(opening)[side];
      const color=phase*m.range(.16+side*1.41,.84+side*1.41);
      const x=side?529:185;
      label(ctx,headings[side],x,32,{size:31,max:318,color:p.ink,weight:600});
      const c=orbit({center:[185,239],scale,yaw:0,pitch});
      // Disjoint screen columns still use the same length scale.
      group(ctx,{x:x-185},()=>render.paint(ctx,c,mesh=>{
        for(const [i,{solid,...placement}] of parts.entries()){
          const field=glazes[0],stripe=glazes[1];
          const material=(q,n,part,eye)=>{
            if(part==="front"||part==="back")return cut(q,n,part,eye);
            const rgb=field(q,n,part,eye);
            if(i%2&&color){
              const warm=stripe(q,n,part,eye);
              for(let j=0;j<3;j++)rgb[j]+=(warm[j]-rgb[j])*color;
            }
            if(part!=="side")return rgb;
            const t=q[2]/solid.h;
            const band=.92+.085*Math.cos(88*t)+.18*Math.cos(6.283*t)**12;
            return rgb.map(x=>x*band);
          };
          turned(mesh,solid,{...placement,material,rings:27,columns:96});
        }
      }));
    }
  }});
}
