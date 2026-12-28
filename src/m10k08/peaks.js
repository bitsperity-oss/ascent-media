import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { board as ground,night,glow,planet } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const board=ground(W,H),sky=night(W,H,{seed:35,stars:190});
const tooth=x=>Math.abs(x-Math.round(x));
// Teeth on teeth: every layer is half as wide and half as high as the one before.
export function height(x,levels){if(x<=0||x>=1)return 0;let y=0;for(let n=0;n<levels;n++)y+=Math.min(1,levels-n)*tooth(2**n*x)/2**n;return y;}
export function mountain(ctx,{levels=40,zoom=1,at=[340,32],x0=1/3,size=570}={}){
  const s=size*zoom,n=Math.min(levels,Math.ceil(Math.log2(s))+2),top=height(x0,Math.min(levels,50)),p=[];
  for(let X=-4;X<=W+4;X+=1.6){const x=x0+(X-at[0])/s;p.push([X,at[1]+(top-height(x,n))*s]);}
  const low=Math.min(H+20,at[1]+top*s);
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,Math.min(H,low+1));ctx.clip();
  polygon(ctx,[[-4,H+40],...p,[W+4,H+40]],gradient(ctx.createLinearGradient(0,at[1],0,Math.max(at[1]+260,Math.min(H,low))),"#dfeaf7","#8ea6cc","#3f5684","#1b2a4c"));
  line(ctx,p,"#ffffff",2.6);ctx.restore();
}
export function moon(ctx,x,y,r=30){glow(ctx,x,y,r*4,.6,"220,230,255");dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x-r*.3,y-r*.3,2,x,y,r),"#ffffff","#dfe7f7","#b3c0dc"));}
export function sea(ctx,x,y,r,near){
  if(near>0)group(ctx,{opacity:near},()=>{ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,0,y+20),"#1c3f78","#6fa6cf","#f6d9a8");ctx.fillRect(0,0,W,H);});
  const p=Array.from({length:111},(_,i)=>{const X=i*8,d=Math.min(r,Math.abs(X-x));return [X,y+(d*d)/(r+Math.sqrt(Math.max(0,r*r-d*d)))+(Math.abs(X-x)>r?2*H:0)];});
  polygon(ctx,[[0,H+5],...p,[W,H+5]],gradient(ctx.createLinearGradient(0,y,0,H),"#5fb0d4","#22679b","#0e3a66"));
}
export { group,line,polygon,dot,box,label,glow,planet };
