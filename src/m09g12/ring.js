import { group,line,polygon,dot,box,label,arrow } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { board as ground,night,glow,planet } from "../../shared/math/view/night.js";

export const W=880,H=463,HALF=3;
export const board=ground(W,H),sky=night(W,H,{seed:23});
const TILT=.36;
// A ball with a bore of radius a, stacked from thin flat slices, seen from slightly above.
export function ring(ctx,x,y,R,a,scale,tones=["#8a5328","#e8b673","#ffe3b0"]){
  const half=Math.sqrt(Math.max(0,R*R-a*a)),n=90,flat=Math.sin(TILT),up=Math.cos(TILT);
  for(let i=0;i<=n;i++){
    const z=-half+2*half*i/n,r=Math.sqrt(Math.max(0,R*R-z*z))*scale,q=a*scale,cy=y-z*up*scale;if(r<.3)continue;
    const g=gradient(ctx.createLinearGradient(x-r,0,x+r,0),tones[0],tones[1],tones[1],tones[0]);
    ctx.beginPath();ctx.ellipse(x,cy,r,r*flat,0,0,Math.PI*2);if(q>.2)ctx.ellipse(x,cy,q,q*flat,0,0,Math.PI*2);
    ctx.fillStyle=g;ctx.fill("evenodd");
    ctx.fillStyle=`rgba(40,18,4,${.42*(1-i/n)})`;ctx.fill("evenodd");
    if(i===n&&q>.2){ctx.strokeStyle=tones[2];ctx.lineWidth=2.5;ctx.stroke();}
  }
}
// Upright cut through the axis: two solid lens shaped parts and the empty bore.
export function section(ctx,x,y,R,scale){
  const a=Math.sqrt(R*R-HALF*HALF);
  for(const s of [-1,1]){
    const p=Array.from({length:41},(_,i)=>{const z=-HALF+2*HALF*i/40;return [x+s*scale*Math.sqrt(R*R-z*z),y-scale*z];});
    polygon(ctx,[[x+s*scale*a,y+scale*HALF],...p,[x+s*scale*a,y-scale*HALF]],"#d9a15c","#ffe3b0",2);
  }
}
export function annulus(ctx,x,y,R,z,scale,fill="#d9a15c"){
  const r=scale*Math.sqrt(R*R-z*z),a=scale*Math.sqrt(R*R-HALF*HALF);
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.closePath();ctx.moveTo(x+a,y);ctx.arc(x,y,a,0,7);ctx.fillStyle=fill;ctx.fill("evenodd");
  ctx.strokeStyle="#ffe3b0";ctx.lineWidth=2;ctx.stroke();
}
export { group,line,polygon,dot,box,label,arrow,glow,planet };
