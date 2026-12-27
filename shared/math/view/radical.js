import { clipped } from "./plot.js";
import { clamp } from "../core/numbers.js";

// y = k + a√(x−h). Use t = √(x−h) so the curve keeps its vertical
// tangent at the endpoint without sampling a singular derivative.
export function radicalPath(g,h,k=0,a=1,progress=1){
  if(![h,k,a,progress].every(Number.isFinite)||a===0)throw RangeError("Wurzelfunktion prüfen");
  if(g.x1<=h)return [];
  const start=Math.sqrt(Math.max(0,g.x0-h)),stop=Math.sqrt(g.x1-h);
  const end=start+(stop-start)*clamp(progress);
  return [[h+start*start,k+a*start],[h+start*end,k+a*(start+end)/2],[h+end*end,k+a*end]];
}
export function radical(ctx,p,g,h,{k=0,a=1,progress=1,width=4.5,ink=p.other,dash=[]}={}){
  const path=radicalPath(g,h,k,a,progress);
  if(!path.length||progress<=0)return;
  const [A,B,C]=path.map(q=>g.point(...q));
  clipped(ctx,g,()=>{
    ctx.beginPath();ctx.moveTo(...A);ctx.quadraticCurveTo(...B,...C);
    ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke();
  });
}
