import { unfold } from "./unfold.js";
import { ruler } from "../view/lengths.js";
import { brace,group,label,line } from "../view/draw.js";

// A full-scale strip and a second drawing of its last few centimetres.
// The magnification pivot is the last metre seam. Count intervals, not ticks.
export function metreBand(metres,extra,{paper="linen"}={}){
  if(![metres,extra].every(Number.isSafeInteger)||metres<1||metres>4||extra<1||extra>9)
    throw RangeError("Ein bis vier Meter plus einzelne Zentimeter angeben");
  const unit=Math.min(2.23,624/(100*metres+extra)),total=100*metres+extra;
  const x=380-total*unit/2,end=x+unit*total,seam=end-extra*unit;
  const k=28,split=380-(extra-4)*k/2;
  return unfold({paper,body:306,develop:3.3,rest:2.1,
    start:metres+" m + "+extra+" cm",finish:(total-extra)+" cm + "+extra+" cm = "+total+" cm",
    alt:metres+" ganze Meter Band. Ein kurzes Stück von "+extra+" Zentimetern schließt an.",
    explain:"Jeder Meter entspricht 100 Zentimetern. Unten siehst du die letzten vier davon und die "+extra+" weiteren Zentimeter vergrößert.",
    draw({ctx,p,m,progress}){
      for(let i=0;i<metres;i++){
        const compare=progress>0&&m.t>=.28+.32*i;
        const u=x+i*100*unit;
        ruler(ctx,p,{x:u,y:62,value:100,unit,offset:u-x,h:65,text:compare?"100 cm":"1 m",size:32});
        if(compare)for(let j=1;j<10;j++)line(ctx,[[u+j*10*unit,85],[u+j*10*unit,94]],p.ink,1.8);
      }
      ruler(ctx,p,{x:seam,y:62,value:extra,h:65,unit,text:null,fill:p.glow});
      const a=split-4*k,b=split+extra*k;
      for(const [u,v] of [[seam-4*unit,a],[seam,split],[end,b]])
        line(ctx,[[u,99],[v,169]],p.ink,1.8,[4,6]);
      ruler(ctx,p,{x:a,y:199,value:4,unit:k,h:53,text:null});
      ruler(ctx,p,{x:split,y:199,value:extra,unit:k,h:53,text:null,fill:p.glow});
      for(let i=0;i<extra;i++){
        group(ctx,{opacity:progress?m.range(1.37+1.5*i/extra,1.37+1.5*(i+1)/extra):0},()=>{
          const u=split+i*k;
          line(ctx,[[u+4,205],[u+k-4,205]],p.mark,6);
        });
      }
      brace(ctx,split,b,234,11,p.mark,2.4);
      label(ctx,extra+" cm",(split+b)/2,275,{size:31,color:p.mark,read:true});
    }});
}
