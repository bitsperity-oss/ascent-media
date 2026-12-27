import { orbit } from "./solid.js";
import { group,polygon,line } from "./draw.js";
import { painterOrder,offset3 } from "../models/hinges.js";
import { dotProduct } from "../models/plane.js";

// Fit the projected geometry, independent of the model's orientation.
// A supplied margin is in screen units. The returned camera remains
// orthographic and can also project dimensions, shadows and annotations.
export function fit(plates,{yaw=-.58,pitch=.52,x=24,y=28,w=712,h=344,max=Infinity}={}){
  const unit=orbit({yaw,pitch,scale:1,center:[0,0]});
  const xy=plates.flatMap(p=>p.vertices.map(unit.project));
  const bounds=[0,1].map(i=>[Math.min(...xy.map(q=>q[i])),Math.max(...xy.map(q=>q[i]))]);
  const [[l,r],[t,b]]=bounds;
  const scale=Math.min(max,w/(r-l),h/(b-t));
  const center=[x+w/2-scale*(l+r)/2,y+h/2-scale*(t+b)/2];
  return {...orbit({yaw,pitch,scale,center}),scale};
}

export function paintPanels(ctx,c,plates,style,{edge="#533421",weight=2.3}={}){
  for(const {plate:f,vertices} of painterOrder(plates,c.normal)){
    const facing=dotProduct(f.normal,c.normal);
    if(Math.abs(facing)<1e-8)continue;
    const o=c.project(f.origin),[a,b]=c.project(offset3(f.origin,f.u)),[d,e]=c.project(offset3(f.origin,f.v));
    const {fill="#dbc28d",texture,glaze,stroke=edge,width=weight}=style(f,facing);
    group(ctx,{},()=>{
      polygon(ctx,vertices.map(c.project),fill);
      ctx.clip();
      if(texture)group(ctx,{},()=>{
        ctx.transform(a-o[0],b-o[1],d-o[0],e-o[1],...o);
        ctx.translate(0,f.h);ctx.scale(1,-1);
        ctx.drawImage(texture,0,0,f.w,f.h);
      });
      const full=f.vertices.map(c.project);
      if(glaze)polygon(ctx,full,glaze);
      if(width)line(ctx,[...full,full[0]],stroke,width*2);
    });
  }
}
export function groundShadow(ctx,c,panels,{dx=.7,dy=-.15,color="#24130456"}={}){
  ctx.beginPath();
  for(const f of panels){
    const pts=f.vertices.map(([x,y,z])=>c.project([x+dx*z,y+dy*z,0]));
    let sum=0;
    for(const [i,[x,y]] of pts.entries()){
      const q=pts[(i+1)%pts.length];
      sum+=x*q[1]-y*q[0];
    }
    if(sum<0)pts.reverse();
    ctx.moveTo(...pts[0]);
    for(const q of pts.slice(1))ctx.lineTo(...q);
    ctx.closePath();
  }
  ctx.fillStyle=color;ctx.fill();
}
