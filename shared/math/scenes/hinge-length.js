import { hingeFrame } from "../models/hinge-frame.js";
import { rightSpace } from "../view/right-space.js";
import { dot,line,label } from "../view/draw.js";
import { decimal } from "../view/plot.js";
import { ruler } from "../view/lengths.js";
import { unfold } from "./unfold.js";

export function hingeLength(vector,{start,finish,paper="tide",unitLabel,alt,explain}){
  const orbit=hingeFrame(vector);
  const [O,X,D,B]=orbit.points;
  const exact=q=>Number.isSafeInteger(q*10000)?decimal(q):"";
  const [x,y,z]=vector.map(q=>exact(Math.abs(q)));
  const mark=Math.min(...vector.map(Math.abs))*.15;
  return unfold({paper,body:386,foot:119,develop:5.2,start,finish,alt,explain,
    draw({ctx,p,m,model,done}){
      const turn=model.show?m.range(1.34,4.72):0;
      const c=orbit.at(turn);
      const flatten=model.show?m.range(3.21,4.24):0;
      const base=turn<.03;
      if(flatten<1)rightSpace(ctx,p,c,O,X,D,{opacity:1-flatten,mark,names:base?[x,y]:[],
        legs:p.other,ink:p.ink,fill:p.other+"2a",font:32,offset:28});
      if(turn>0)rightSpace(ctx,p,c,O,D,B,{opacity:m.range(1.5,2.37),mark,names:["",turn>.85?z:"",done?exact(orbit.length):""],
        legs:p.ink,ink:p.mark,fill:p.mark+"27",font:32,offset:28});
      const a=c.project(O),b=c.project(D);
      line(ctx,[a,b],p.ink,4.7);
      for(const q of [a,b])dot(ctx,...q,6,p.glow,p.ink,2.5);
      const mid=(a[0]+b[0])/2;
      dot(ctx,mid,a[1],19,p.ink,p.paper,2.5);
      label(ctx,"d",mid,a[1],{size:27,color:p.paper,weight:600});
      if(unitLabel)ruler(ctx,p,{x:40,y:362,h:18,value:1,unit:c.unit,inside:false,text:unitLabel,size:29,fill:p.glow});
    }});
}
