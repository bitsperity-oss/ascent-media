import { plane,ticks } from "../models/plane.js";
import { slopeLine } from "./rates.js";
import { polygon,line,label,dot,group } from "./draw.js";
import { parabola } from "./parabola.js";
import { decimal } from "./plot.js";

// Linked time axes. The upper ordinate is a stock and its tangent
// encodes a rate. The lower ordinate is the same rate. Areas close
// at real zeros before they change sign.
export function stockPanels(model,{stockRange,rateRange,view=[85,40,622,316],step=1}){
  const [x,y,w,h]=view;
  const times=[model.from,model.to],rows=(h-66)/2;
  const upper=plane(times,stockRange,[x,y,w,rows]);
  const lower=plane(times,rateRange,[x,y+rows+66,w,rows]);
  function paint(ctx,p,t,{rateShow=1,tangent=1,areas=1,full=true,marks=[],
    showValue=true,guides=true,markRate=true,unit="l",timeUnit="min",size=21}={}){
    const s=model.at(t),end=full?model.to:t;
    const axis=(g,title,current)=>{
      for(const k of ticks(model.from,model.to,step)){
        line(ctx,[g.point(k,g.y0),g.point(k,g.y1)],p.grid,1.3);
        if(g===lower)label(ctx,decimal(k,2),g.x(k),g.y(g.y0)+size,{color:p.ink,size});
      }
      const baseline=g===lower?0:g.y0;
      line(ctx,[g.point(model.from,g.y1),g.point(model.from,g.y0)],p.ink,1.8);
      line(ctx,[g.point(model.from,baseline),g.point(model.to,baseline)],p.ink,1.9);
      const at=g.y(g.y1)-size;
      label(ctx,title,x,at,{size,color:p.ink,align:"left",max:w*.61});
      if(showValue)label(ctx,decimal(current,2),x+w,at,{size,weight:600,color:p.mark,align:"right",max:w*.35});
    };
    axis(upper,"Bestand in "+unit,s.value);
    for(const v of ticks(upper.y0,upper.y1,(upper.y1-upper.y0)/2)){
      label(ctx,decimal(v,2),x-10,upper.y(v),{color:p.ink,size:size*.89,align:"right"});
      line(ctx,[[x,upper.y(v)],[x+w,upper.y(v)]],p.grid,1.5);
    }
    parabola(ctx,p,upper,model.stock,{right:end,ink:p.other,width:4.4});
    for(const u of marks)dot(ctx,...upper.point(u,model.stock.value(u)),5,p.paper,p.other,2.1);
    group(ctx,{opacity:tangent},()=>slopeLine(ctx,p,upper,[t,s.value],s.rate,{width:3.3}));
    dot(ctx,...upper.point(t,s.value),7,p.glow,p.ink,2.1);
    group(ctx,{opacity:rateShow},()=>{
      axis(lower,"Rate in "+unit+"/"+timeUnit,s.rate);
      for(const v of [lower.y0,0,lower.y1]){
        label(ctx,decimal(v,2),x-10,lower.y(v),{color:p.ink,size:size*.89,align:"right"});
      }
      label(ctx,timeUnit,x+w+13,lower.y(lower.y0)+size,{size:size*.89,color:p.ink,align:"left"});
      group(ctx,{opacity:areas},()=>{
        for(const z of s.pieces){
          const q=[[z.a,0],[z.a,z.u],[z.b,z.v],[z.b,0]];
          polygon(ctx,q.map(v=>lower.point(...v)),(z.area>=0?p.other:p.mark)+"77");
        }
      });
      if(guides)line(ctx,[upper.point(t,s.value),upper.point(t,upper.y0)],p.ink,2,[4,5]);
      if(guides)line(ctx,[lower.point(t,lower.y1),lower.point(t,lower.y0)],p.ink,2,[4,5]);
      line(ctx,[lower.point(model.from,model.rate.value(model.from)),lower.point(end,model.rate.value(end))],p.ink,3.8);
      if(markRate)dot(ctx,...lower.point(t,s.rate),7,p.glow,p.ink,2.1);
    });
    return s;
  }
  return {upper,lower,paint};
}
