import { group,line,dot,label,arrow } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { board as ground,night,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,O=[440,231];
export const board=ground(W,H),sky=night(W,H,{seed:88,stars:140});
const far=Array.from({length:61},(_,i)=>Math.sinh((i-30)*.145));
// Everything outside the unit circle, moved along its ray from r to r to the power e.
export function net(ctx,unit,e,{step=.5,reach=24,opacity=1}={}){
  group(ctx,{x:O[0],y:O[1],opacity},()=>{
    for(let k=-reach;k<=reach;k++)for(const flip of [0,1]){
      let run=[];const a=k*step,flush=()=>{if(run.length>1)line(ctx,run,flip?"#9fe0dc":"#ffd36b",k%2?1.3:2.2);run=[];};
      const edge=Math.abs(a)<1?Math.sqrt(1-a*a):0,at=edge?[...far.filter(b=>b<-edge),-edge,NaN,edge,...far.filter(b=>b>edge)]:far;
      for(const b of at){if(Number.isNaN(b)){flush();continue;}const [x,y]=flip?[b,a]:[a,b],r=Math.max(1,Math.hypot(x,y)),s=r**(e-1)*unit;run.push([x*s,y*s]);}
      flush();
    }
  });
}
// The image of the endless checkerboard. Lines become circles through the middle,
// and counting the circles around a point gives the colour of its square.
export function coin(ctx,unit,{step=.5,opacity=1,hole=0}={}){
  const M=Math.min(170,Math.ceil(unit/(step*2*2.6)));
  group(ctx,{x:O[0],y:O[1],opacity},()=>{
    ctx.save();ctx.beginPath();ctx.arc(0,0,unit,0,7);ctx.clip();ctx.fillStyle="#153f43";ctx.fillRect(-W,-W,2*W,2*W);
    ctx.beginPath();ctx.rect(0,-W,W,2*W);ctx.rect(-W,0,2*W,W);
    for(let k=1;k<=M;k++){const q=unit/(2*k*step);for(const s of [-1,1]){ctx.moveTo(s*q+q,0);ctx.arc(s*q,0,q,0,Math.PI*2);ctx.closePath();ctx.moveTo(q,s*q);ctx.arc(0,s*q,q,0,Math.PI*2);ctx.closePath();}}
    ctx.fillStyle="#f3d48b";ctx.fill("evenodd");
    const blur=unit*1.9/(M*step);dot(ctx,0,0,blur,gradient(ctx.createRadialGradient(0,0,blur*.25,0,0,blur),"#84896a","#84896ab0","#84896a00"));
    ctx.restore();
    if(hole>0)group(ctx,{opacity:hole},()=>{glow(ctx,0,0,46);dot(ctx,0,0,8,"#0a1719","#ffffff",3);});
    ctx.beginPath();ctx.arc(0,0,unit,0,7);ctx.lineWidth=9;ctx.strokeStyle="#8d6424";ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle="#ffe39a";ctx.stroke();
  });
}
export { group,line,dot,label,arrow,glow };
