import { handles } from "./handles.js";
import { strips } from "../models/strips.js";
import { chart } from "../view/chart.js";
import { sampleBars } from "../view/sample-bars.js";
import { dot } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// Each column owns its entire vertical hit area. The handle sits in the
// middle for readability. Its sample can sit at either edge.
export function stripHeights({grid:g,edges,axes,parts=1,position=0,alt,curve,
  initial,labels,paper="tide",format=n=>decimal(n/parts),after}){
  const n=edges.length-1,keys=Array.from({length:n},(_,i)=>"slice"+i);
  if(!Number.isSafeInteger(parts)||parts<1||n<1||n>8)throw RangeError("Streifen und Höhenteilung prüfen");
  const controls=keys.map((key,i)=>({key,label:labels?.[i]??"Streifen "+(i+1),
    min:Math.ceil(g.y0*parts),max:Math.floor(g.y1*parts),format,start:initial?.[i]??0}));
  const read=v=>controls.map(c=>v[c.key]??c.start);
  const mid=i=>(edges[i]+edges[i+1])/2;
  const widget=handles({paper,controls,axes:"y",alt,
    describe:v=>read(v).map((h,i)=>controls[i].label+"   "+format(h)).join(". "),
    points:()=>keys.map((key,i)=>({at:g.point(mid(i),(g.y0+g.y1)/2),
      pick:(_,v)=>({[key]:g.model(0,v)[1]*parts})})),
    paint(frame){
      const {ctx,p,model}=frame,counts=read(model.positions);
      let i=0;
      const data=strips(()=>counts[i++]/parts,edges,position);
      chart(ctx,p,g,axes);
      sampleBars(ctx,p,g,data.cells,{ink:position?p.mark:p.other,mark:true});
      curve?.(frame,data);
      for(const row of data.cells)
        dot(ctx,...g.point(mid(row.i),row.height),11,p.glow,p.ink,3.2);
      after?.(frame,data);
    }});
  return {widget,read};
}
