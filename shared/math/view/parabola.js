import { line,dot } from "./draw.js";
import { clipped } from "./plot.js";

// A quadratic graph in an affine observation window is exactly one
// quadratic Bézier. Use the same coordinates for strokes and area fills.
export function bezier(f,left,right){
  const u=(left+right)/2;
  const a=f.value(left),b=f.value(right);
  return [[left,a],[u,2*f.value(u)-(a+b)/2],[right,b]];
}
export function parabola(ctx,p,g,f,{left=g.x0,right=g.x1,base=0,dash=[],ink=p.mark,width=4.5,
  fill=null,axis=false,vertex=false,zeros=false,r=7}={}){
  if(left>right)throw RangeError("Intervall der Parabel prüfen");
  const [A,B,C]=bezier(f,left,right).map(q=>g.point(...q));
  clipped(ctx,g,()=>{
    if(axis)line(ctx,[g.point(f.h,g.y0),g.point(f.h,g.y1)],p.other,2.4,[8,7]);
    if(left===right)return;
    const plot=()=>{ctx.beginPath();ctx.moveTo(...A);ctx.quadraticCurveTo(...B,...C);};
    if(fill){
      plot();
      ctx.lineTo(...g.point(right,base));ctx.lineTo(...g.point(left,base));
      ctx.closePath();ctx.fillStyle=fill;ctx.fill();
    }
    plot();
    ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke();
  });
  const point=(x,y,color)=>{
    if(x>=Math.max(left,g.x0)&&x<=Math.min(right,g.x1)&&y>=g.y0&&y<=g.y1)
      dot(ctx,...g.point(x,y),r,color,p.ink,2.5);
  };
  if(zeros)for(const x of f.intersections())point(x,0,p.paper);
  if(vertex)point(f.h,f.k,p.glow);
}
