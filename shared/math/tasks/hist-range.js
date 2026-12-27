import { handles } from "./handles.js";
import { histScale,histogram } from "../view/histogram.js";
import { unitBins } from "../models/histogram.js";
import { dot,line,label } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// Limits name the centres of complete columns, inclusive. Use separate
// tracks so both limits stay reachable for a one-column selection.
export function histRange(law,{low,high,max=.4,step=.1,dx=1,alt,
  paper="linen",mass=false,after}={}){
  const g=histScale(law.n,{max,view:[83,64,625,181]});
  const bars=unitBins(law.groups.map(b=>b.mass));
  const controls=[low,high].filter(Boolean).map(({key,label,start})=>({key,label,start,min:0,max:law.n}));
  if(!controls.length||new Set(controls.map(c=>c.key)).size!==controls.length||
    bars.some(b=>b.height>max))throw RangeError("Grenzen oder Skala prüfen");
  const y=i=>controls.length===1?334:320+50*i;
  const interval=v=>[low?v[low.key]:0,high?v[high.key]:law.n];
  function caption(v){
    const [a,b]=interval(v);
    if(a>b)return "Leerer Bereich";
    const name=low&&high?a+" ≤ X ≤ "+b:low?"X ≥ "+a:"X ≤ "+b;
    return mass?name+"     P ≈ "+decimal(law.through(b).sub(law.through(a-1)).number(),5):name;
  }
  return handles({axes:"x",paper,alt,controls,describe:caption,
    points:v=>controls.map(({key},i)=>({at:[g.x(v[key]),y(i)],pick:x=>({[key]:g.model(x,0)[0]})})),
    paint(frame){
      const {ctx,p,model:{positions:v}}=frame;
      const [a,b]=interval(v);
      histogram(ctx,p,g,bars,{step,dx,focus:r=>a<=r.i&&r.i<=b});
      label(ctx,caption(v),706,33,{size:27,color:p.ink,align:"right",max:470});
      for(const [i,c] of controls.entries()){
        const ink=i?p.other:p.mark;
        line(ctx,[[g.x(0),y(i)],[g.x(law.n),y(i)]],ink+"60",4);
        const x=g.x(v[c.key]);
        dot(ctx,x,y(i),17,ink,p.ink,1.8);
        label(ctx,v[c.key],x,y(i),{size:21,color:p.paper,weight:600,max:29});
      }
      after?.(frame,g,a,b);
    }});
}
