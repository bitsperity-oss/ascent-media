import { quadrant } from "../material/quadrant.js";
import { localFrame } from "../models/close-up.js";
import { decimal,curve,clipped } from "./plot.js";
import { arrow,dot,label,line,group } from "./draw.js";

// Read angles only from a drawing with identical axis scales. The
// brass dial carries a parallel copy of the directed tangent segment.
export function tangentDial(ctx,p,g,f,df,x,{name="f",ghost=[],sign,stamp="",origin=[504,201],radius=130}={}){
  if(Math.abs(g.sy/g.sx-1)>1e-8)throw RangeError("Gleiche Einheiten für Längen und Höhen verwenden");
  const frame=t=>localFrame([t,f(t)],df(t));
  const A=frame(x),position=g.point(x,A.y);
  arrow(ctx,g.point(g.x0,0),g.point(g.x1,0),p.ink,1.8);
  arrow(ctx,g.point(0,g.y0),g.point(0,g.y1),p.ink,1.8);
  curve(ctx,g,f,p.other,{width:5.2});
  function segment(a,k,alpha){
    const from=g.point(...a.point(-k)),to=g.point(...a.point(k));
    group(ctx,{opacity:alpha},()=>clipped(ctx,g,()=>{
      line(ctx,[from,to],p.ink,6);
      arrow(ctx,from,to,p.glow,3.8,13);
    }));
  }
  for(const z of ghost)segment(frame(z),.42,.54);
  segment(A,.64,1);
  dot(ctx,...position,7,p.glow,p.ink,2.7);
  const degrees=A.angle*180/Math.PI;
  quadrant(ctx,origin,radius,degrees,{start:-90,end:90,step:30,size:18});
  label(ctx,name+"′ ≈ "+decimal(A.m,2),450,111,{size:25,color:p.ink,align:"right",max:174});
  label(ctx,"α ≈ "+decimal(degrees,1)+"°",450,293,{size:25,color:p.ink,align:"right",max:176});
  if(stamp)label(ctx,stamp,g.x(0),25,{size:29,color:p.other,face:"Fraunces"});
  if(sign!==undefined)label(ctx,name+"″ "+(sign>0?">":sign<0?"<":"=")+" 0",g.x(0),370,{size:29,color:p.mark});
  return A;
}
