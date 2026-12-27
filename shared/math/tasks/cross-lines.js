import { handles } from "./handles.js";
import { coordinateWindow } from "../view/system.js";
import { guides } from "../view/reciprocal.js";
import { dot,label } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// Both line positions are independent evidence. The two draggable
// knobs stay outside the data rectangle. Give them a one-tick margin.
export function crossLines({grid:g,axes,alt,paper,step=1,x,y,base,overlay}){
  const read=(record)=>[step*(record[x.key]??x.start),step*(record[y.key]??y.start)];
  function points(values){
    const [u,v]=read(values);
    return [
      {at:[g.x(u),g.y(g.y1)-50],pick:(a,b)=>({[x.key]:g.model(a,b)[0]/step})},
      {at:[g.x(g.x1)+60,g.y(v)],pick:(a,b)=>({[y.key]:g.model(a,b)[1]/step})}
    ];
  }
  return handles({paper,alt,
    controls:[x,y].map((c,i)=>({...c,format:n=>(i?"y":"x")+" = "+decimal(step*n)})),points,
    describe:values=>"Senkrechte x = "+decimal(read(values)[0])+", Waagerechte y = "+decimal(read(values)[1])+".",
    paint(frame){
      const {ctx,p,model}=frame,[a,b]=read(model.positions);
      coordinateWindow(ctx,p,g,axes);
      base?.(frame,a,b);
      guides(ctx,p,g,a,b);
      overlay?.(frame,a,b);
      for(const [i,{at}] of points(model.positions).entries()){
        dot(ctx,...at,17,p.mark,p.paper,2.4);
        label(ctx,i?"↕":"↔",...at,{color:p.paper,size:24,weight:600});
      }
    }});
}
