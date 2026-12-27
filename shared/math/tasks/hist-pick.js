import { collection } from "./collection.js";
import { histogram,histScale } from "../view/histogram.js";
import { unitBins } from "../models/histogram.js";
import { decimal } from "../view/plot.js";
import { dot } from "../view/draw.js";

// A full column is selectable even if its mass is zero. Keep the spots,
// the bin centres and the controls on one shared scale.
export function histPick(law,{key="marks",max=.4,step=.1,paper="linen",alt,after}={}){
  const g=histScale(law.n,{max,view:[85,51,623,232]});
  const bars=unitBins(law.groups.map(row=>row.mass));
  if(law.n>11||bars.some(r=>r.height>max))throw RangeError("Skala oder Anzahl der Antippfelder prüfen");
  return collection({key,items:bars.map(b=>b.i),label:alt,paper,
    name:i=>"k = "+i+" · Wahrscheinlichkeit "+String(law.groups[i].mass),
    summary:selected=>selected.length?"Markiert   "+[...selected].sort((a,b)=>a-b).join(", "):"Keine Säule markiert",
    position:i=>({x:g.x(i),y:209,w:g.sx-2,h:350}),
    paint(frame){
      const {ctx,p,model}=frame;
      const focus=b=>model.selected.includes(b.i);
      histogram(ctx,p,g,bars,{step,focus,heights:bars.length<9,yLabel:v=>decimal(v,4)});
      for(const b of bars)dot(ctx,g.x(b.i),350,14,focus(b)?p.mark:p.paper,focus(b)?p.ink:p.other,2.2);
      after?.(frame,g,bars);
    }});
}
