import { group,line,polygon,dot,box,label,trace } from "../../shared/math/view/draw.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,HALF=1.25;
export const board=ground(W,H);
export const colors=["#ffd36b","#4fb7b0","#e8745f"],rgb=[[255,206,96],[66,176,172],[232,108,88]];
export const roots=[[1,0],[-.5,Math.sqrt(3)/2],[-.5,-Math.sqrt(3)/2]];
// Newton for z³ = 1 in the plane: z − (z³ − 1)/(3z²) = (2z + 1/z²)/3.
export function step([x,y]){const a=x*x-y*y,b=2*x*y,d=a*a+b*b||1e-300;return [(2*x+a/d)/3,(2*y-b/d)/3];}
// This point jumps to a second one and back again. Around it the map repeats itself exactly, six times smaller each time.
export const PIVOT=[-.6306140178,.2578465512];
const depth=(x,y)=>Math.max(0,2*Math.log(HALF/Math.hypot(x-PIVOT[0],y-PIVOT[1]))/Math.log(6));
export function chart([cx,cy],half,w=W,h=H){
  const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;const ctx=canvas.getContext("2d"),img=ctx.createImageData(w,h),k=2*half/h;
  for(let j=0,o=0;j<h;j++)for(let i=0;i<w;i++,o+=4){
    let x=cx+(i+.5-w/2)*k,y=cy-(j+.5-h/2)*k,n=0,hit=-1,e=1;const base=depth(x,y);
    for(;n<80;n++){
      const a=x*x-y*y,b=2*x*y,d=a*a+b*b||1e-300;x=(2*x+a/d)/3;y=(2*y-b/d)/3;
      for(let q=0;q<3;q++){const u=x-roots[q][0],v=y-roots[q][1];e=u*u+v*v;if(e<1e-3){hit=q;break;}}
      if(hit>=0)break;
    }
    const c=rgb[Math.max(0,hit)],late=n-Math.log2(Math.log(Math.max(1e-30,e))/Math.log(1e-3))-base*.92,l=hit<0?0:Math.max(.2,1.08-.083*Math.max(0,late));
    for(let q=0;q<3;q++)img.data[o+q]=Math.min(255,c[q]*l+(1-Math.min(1,l))*[14,22,44][q]);img.data[o+3]=255;
  }
  ctx.putImageData(img,0,0);return canvas;
}
const made=[];
export const level=k=>made[k]??={image:chart(k?PIVOT:[0,0],HALF*4**-k),center:k?PIVOT:[0,0],half:HALF*4**-k};
// Look at the map with the given centre and half height. Finer charts lie on top of coarser ones.
export function look(ctx,c,half){
  const s=Math.max(0,Math.log(HALF/half)/Math.log(4)),k=Math.floor(s+1e-9);
  for(const i of [k,k+1]){const l=level(i),z=l.half/half,x=W/2+(l.center[0]-c[0])/half*H/2,y=H/2-(l.center[1]-c[1])/half*H/2;ctx.drawImage(l.image,x-W/2*z,y-H/2*z,W*z,H*z);}
}
export const place=([x,y])=>[W/2+x/HALF*H/2,H/2-y/HALF*H/2];
export const f=x=>x*x*x-x,next=x=>2*x**3/(3*x*x-1);
export function goal(x){for(let i=0;i<90;i++)x=next(x);return x>.5?0:x<-.5?1:2;}
export { group,line,polygon,dot,box,label,trace,glow };
