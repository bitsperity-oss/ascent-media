import { handles } from "./handles.js";
import { decimal } from "../view/plot.js";
import { dot,line } from "../view/draw.js";

// A separate probe in each horizontal strip. Choose the strip by
// its centre, so a tap at either end still belongs to the right curve.
// The same readout is available by keyboard and in the image description.
export function curveMarks({lanes,background,paper="linen",alt,foreground}){
  if(!lanes.length||new Set(lanes.map(s=>s.key)).size!==lanes.length)
    throw Error("Eigene Markierung pro Graph erforderlich");
  const controls=lanes.map(({key,label,grid,value,steps,start,format})=>{
    if(!Number.isSafeInteger(steps)||steps<1)throw RangeError("Teilung des Zeitfensters prüfen");
    const time=n=>n===steps?grid.x1:grid.x0+(grid.x1-grid.x0)*n/steps;
    const show=n=>format?.(time(n),value(time(n)))??"("+decimal(time(n),3)+" | "+decimal(value(time(n)),3)+")";
    return {key,label,min:0,max:steps,start,format:show,time};
  });
  const locate=positions=>Object.fromEntries(lanes.map(({key,grid,value},i)=>{
    const x=controls[i].time(positions[key]),y=value(x);
    return [key,{x,y,point:grid.point(x,y)}];
  }));
  return handles({axes:"x",alt,paper,controls,
    describe:data=>controls.map(c=>c.label+" "+c.format(data[c.key])).join(". "),
    points:()=>lanes.map(({grid,key,steps})=>({
      at:grid.point((grid.x0+grid.x1)/2,(grid.y0+grid.y1)/2),
      pick:x=>({[key]:steps*(grid.model(x,0)[0]-grid.x0)/(grid.x1-grid.x0)})
    })),
    paint(frame){
      const {ctx,p,model}=frame,read=locate(model.positions);
      background(frame,read);
      for(const {key,grid} of lanes){
        const {point,x}=read[key];
        line(ctx,[grid.point(x,grid.y0),grid.point(x,grid.y1)],p.ink,2.4,[4,6]);
        dot(ctx,...point,14,p.glow,p.ink,3.8);
        dot(ctx,...point,4,p.ink);
      }
      foreground?.(frame,read);
    }
  });
}
