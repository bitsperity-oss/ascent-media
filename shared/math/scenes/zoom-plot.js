import { plotFlight } from "../models/plot-flight.js";
import { chart } from "../view/chart.js";
import { clipped } from "../view/plot.js";
import { unfold } from "./unfold.js";

// Rebuild axes at every step. Only the data are clipped to the
// moving window. Titles, tick labels and the equation stay at full size.
export function zoomPlot(from,to,{alt,explain,start,finish,paper,draw,develop=5.8,
  move=[1.05,4.05],xTitle="x",yTitle="y",foot=111,...camera}){
  if(!(move[0]>=0&&move[0]<move[1]&&move[1]<=develop))
    throw RangeError("Kamerafahrt innerhalb der Erklärung anlegen");
  const at=plotFlight(from,to,camera);
  return unfold({alt,explain,start,finish,paper,develop,body:361,foot,draw(args){
    const {ctx,p,m,model}=args;
    const phase=model.show?m.range(...move):0;
    const {g,dx,dy}=at(phase);
    chart(ctx,p,g,{dx,dy,xTitle,yTitle,size:24,titleGap:29});
    clipped(ctx,g,()=>draw({...args,phase},g));
  }});
}
