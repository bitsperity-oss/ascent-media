import { plane } from "../models/plane.js";
import { arrow,dot,line,label } from "./draw.js";
import { curve,decimal } from "./plot.js";

// Draw a degree-n polynomial in coordinates (x/R, y/R^n). Rescale
// each coefficient separately. A very large R cannot overflow f(R).
export function scaledPolynomial(f,radius){
  if(!(radius>0&&Number.isFinite(radius)&&f.degree>0))throw RangeError("Maßstab und Grad prüfen");
  const factors=f.coefficients.map((q,k)=>q.number()*radius**(k-f.degree));
  return {
    value:t=>factors.reduceRight((v,a)=>v*t+a,0),
    dominant:t=>f.lead.number()*t**f.degree
  };
}
export function farField(ctx,p,f,radius,{x=76,y=64,w=605,h=244,limit=1.35,marks=true}={}){
  const g=plane([-1,1],[-limit,limit],[x,y,w,h]);
  const {value,dominant}=scaledPolynomial(f,radius);
  arrow(ctx,g.point(-1,0),[x+w+21,g.y(0)],p.ink,2.4,11);
  arrow(ctx,g.point(0,-limit),[g.x(0),y-13],p.ink,2.4,11);
  for(const s of [-1,1]){
    line(ctx,[g.point(s,limit),g.point(s,-limit)],p.grid,2);
    label(ctx,"x ≈ "+decimal(radius*s,2),g.x(.88*s),y+h+26,{size:24,color:p.ink});
  }
  curve(ctx,g,value,p.mark,{width:5.7});
  curve(ctx,g,dominant,p.other,{width:3.3,dash:[8,7]});
  if(marks)for(const s of [-1,1])if(Math.abs(value(s))<=limit)
    dot(ctx,...g.point(s,value(s)),6,p.glow,p.ink,2.4);
}
