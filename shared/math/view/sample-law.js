import { binomial } from "../models/chance.js";
import { unitBins } from "../models/histogram.js";
import { histScale,histogram } from "./histogram.js";
import { group,line,dot,label } from "./draw.js";
import { decimal } from "./plot.js";

// Each slot is the discrete event X=k. An outline is a theoretical
// probability, a bar the relative frequency in the repetitions.
export function sampleLaw(ctx,p,data,{max=.32,step=.1,focus=null,reference=1,
  view=[88,61,614,239],dx=1,labelSize=22}={}){
  const {n,count,bins}=data;
  const expected=binomial(n,data.p),hist=unitBins(bins.map(b=>b/count));
  const g=histScale(n,{max,view});
  histogram(ctx,p,g,hist,{step,dx,size:labelSize,yTitle:"Anteil der Schalen",xTitle:"k",
    focus:focus===null?null:b=>b.i===focus,ink:p.other});
  group(ctx,{opacity:reference},()=>{
    expected.forEach((v,k)=>{
      const y=g.y(v);
      line(ctx,[[g.x(k-.4),y],[g.x(k+.4),y]],p.ink,2.9);
      dot(ctx,g.x(k),y,4.2,p.paper,p.ink,2.5);
    });
    label(ctx,"○  Modell",view[0]+view[2],view[1]-26,{align:"right",color:p.ink,size:labelSize});
  });
  const title=focus===null?"N = "+count:"k = "+focus+"      "+bins[focus]+" von "+count+
    "      "+decimal(bins[focus]/count*100,2)+" %";
  label(ctx,title,380,371,{color:p.ink,size:29});
  return {g,hist,expected};
}
