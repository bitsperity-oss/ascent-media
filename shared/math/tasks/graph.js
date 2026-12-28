import { graphNames } from "../models/point-names.js";
import { handles } from "./handles.js";
import { chart,series } from "../view/chart.js";
import { decimal } from "../view/plot.js";
import { dot,line,label } from "../view/draw.js";

// Each component is either fixed or a key in the supplied controls. The
// coordinate system used for drawing also inverts every pointer movement.
export function graph({grid,axes,points,controls,paper="tide",alt,underlay,overlay,
  connect=true,names,references,headroom,format,check}){
  const init=Object.fromEntries(controls.map(c=>[c.key,c.start]));
  const steps=Object.fromEntries(controls.map(c=>[c.key,c.unit??1]));
  for(const k of points.flat()){
    if(typeof k==="string"&&!Object.hasOwn(init,k))throw Error("Skala für "+k+" fehlt");
  }
  const read=v=>points.map(pair=>pair.map(k=>typeof k==="number"?k:(v[k]??init[k])*steps[k]));
  const labels=values=>typeof axes==="function"?axes(values):axes;
  const widget=handles({paper,controls:controls.map(c=>({...c,format:n=>c.format?c.format(n*steps[c.key]):decimal(n*steps[c.key])})),
    alt,
    describe:v=>read(v).map(([x,y],i)=>format?format(x,y,i):(names?.[i]??"Punkt "+(i+1))+" bei "+decimal(x)+" und "+decimal(y)).join(". "),
    points(v){
      const xy=read(v);
      return points.map((pair,i)=>({at:grid.point(...xy[i]),pick:(x,y)=>{
        const local=grid.model(x,y);
        const update={};
        for(const [j,key] of pair.entries())if(typeof key==="string")update[key]=local[j]/steps[key];
        return update;
      }}));
    },
    paint(frame){
      const {ctx,p,model}=frame;
      const coords=read(model.positions);
      chart(ctx,p,grid,labels(model.values));
      underlay?.(frame,coords);
      series(ctx,p,grid,connect?coords:[],{r:0});
      const positions=coords.map(([x,y])=>grid.point(x,y));
      coords.forEach(([x,y],i)=>{
        line(ctx,[grid.point(grid.x0,y),positions[i],grid.point(x,grid.y0)],p.ink+"7a",1.9,[6,6]);
      });
      for(const loc of positions){
        dot(ctx,...loc,19,p.other+"28");
        dot(ctx,...loc,10,p.glow,p.ink,3);
      }
      if(names){
        const tags=graphNames(grid,positions,{names,connect,references,headroom});
        tags.forEach((tag,i)=>{
          if(!tag)return;
          const [u,z]=tag.box;
          label(ctx,names[i],u,z,{color:p.mark,size:24,weight:600,halo:p.paper});
        });
      }
      overlay?.(frame,coords);
    }});
  return {widget,validate:values=>check?.(read(values),values)};
}
