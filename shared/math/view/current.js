import { line,group,dot } from "./draw.js";
import { clamp,mix } from "../core/numbers.js";

// Parameterize a smooth centerline by distance so a moving marker does not
// accelerate simply because its drawing uses more control points near a bend.
export function channel(points){
  const at=i=>points[clamp(i,0,points.length-1)];
  const coords=[points[0]],lengths=[0];
  for(let i=0;i<points.length-1;i++){
    const [a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)];
    for(let n=1;n<=20;n++){
      const t=n/20;
      const next=[0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+
        (3*b[k]-a[k]-3*c[k]+d[k])*t*t*t));
      const prev=coords.at(-1),delta=Math.hypot(next[0]-prev[0],next[1]-prev[1]);
      if(delta>0){
        lengths.push(lengths.at(-1)+delta);
        coords.push(next);
      }
    }
  }
  const length=lengths.at(-1);
  function point(s){
    const value=clamp(s,0,length);
    let lo=0,hi=coords.length-1;
    while(hi>lo+1){
      const k=(hi+lo)>>1;
      if(lengths[k]<value)lo=k;else hi=k;
    }
    const u=(value-lengths[lo])/(lengths[hi]-lengths[lo]);
    return [mix(coords[lo][0],coords[hi][0],u),mix(coords[lo][1],coords[hi][1],u)];
  }
  return {coords,length,point};
}

export function current(ctx,path,{t,width,color="#378e91",speed=50,sparks=true}){
  if(width<=0)return;
  line(ctx,path.coords,color,width);
  line(ctx,path.coords,"#8edbcc55",width*.73);
  if(!sparks)return;
  const step=Math.max(1,Math.floor(path.length/24));
  for(let i=0;i<step;i++){
    const u=(i/step*path.length+t*speed)%path.length;
    const [x,y]=path.point(u),[a,b]=path.point(Math.min(u+2,path.length));
    const k=width*.32*Math.sin(i*9.38);
    if(u<5||u>path.length-9)continue;
    group(ctx,{x,y,angle:Math.atan2(b-y,a-x)},()=>{
      line(ctx,[[-4,k],[7,k]],"#e2f9edb7",Math.min(2.4,width*.1));
      if(i%3===0)dot(ctx,12,k,1.7,"#fffddebd");
    });
  }
}
export function floatBand(ctx,path,from,to,width,color){
  const a=clamp(from,0,path.length),b=clamp(to,0,path.length);
  if(b<=a)return;
  const points=Array.from({length:29},(_,i)=>path.point(mix(a,b,i/28)));
  ctx.save();
  ctx.lineWidth=width;ctx.lineCap="butt";ctx.strokeStyle=color;ctx.beginPath();
  points.forEach(([x,y])=>ctx.lineTo(x,y));
  ctx.stroke();ctx.restore();
}
