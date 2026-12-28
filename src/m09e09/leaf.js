import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { board as ground } from "../../shared/math/view/night.js";

export const W=880,H=463,PHI=(1+Math.sqrt(5))/2;
export const board=ground(W,H);
const paper=layer(500,300,g=>{g.fillStyle=gradient(g.createLinearGradient(0,0,500,300),"#fff6df","#f3dfb4");g.fillRect(0,0,500,300);grain(g,5,40);},1.4);
export function sheet(ctx,x,y,w,h,edge="#c79a4a"){
  if(w<=0||h<=0)return;
  ctx.save();ctx.shadowColor="#00000066";ctx.shadowBlur=14;ctx.shadowOffsetY=5;ctx.drawImage(paper,0,0,Math.min(500,w)*1.4,Math.min(300,h)*1.4,x,y,w,h);ctx.restore();
  ctx.lineWidth=2;ctx.strokeStyle=edge;ctx.strokeRect(x,y,w,h);
}
// Cutting off the square turns the whole rectangle by a quarter and shrinks it by PHI
// about one fixed point. That single map draws every later step.
export const POLE=[PHI/(1+1/PHI**2),PHI/(1+1/PHI**2)/PHI];
const tones=[["#ffe39a","#d99a35"],["#8fd8cb","#2d8079"],["#f7b98a","#b85f3d"],["#b9cdf4","#4d68a8"]];
export function spiral(ctx,{at,unit,turn=0,squares=0,arcs=0,from=0,count=18}){
  group(ctx,{x:at[0],y:at[1],angle:-turn*Math.PI/2,sx:unit*PHI**turn},()=>{
    for(let n=from;n<from+count;n++){
      const o=Math.min(1,Math.max(0,squares-n));if(o<=0)break;
      const s=PHI**-n,px=unit*PHI**turn*s;if(px<.6)break;if(px>9000)continue;
      group(ctx,{angle:n*Math.PI/2,sx:s,opacity:o},()=>{
        const [a,b]=[-POLE[0],-POLE[1]],[c,d]=tones[((n%4)+4)%4];
        ctx.fillStyle=gradient(ctx.createLinearGradient(a,b,a+1,b+1),c,d);ctx.fillRect(a,b,1,1);
        ctx.lineWidth=2/px;ctx.strokeStyle="#10231f";ctx.strokeRect(a,b,1,1);
        const u=Math.min(1,Math.max(0,arcs-n));
        if(u>0){ctx.beginPath();ctx.arc(a+1,b+1,1,Math.PI,Math.PI*(1+u/2));ctx.lineCap="round";ctx.lineWidth=Math.min(9,2+px*.03)/px;ctx.strokeStyle="#fffdf2";ctx.stroke();}
      });
    }
  });
}
export { group,line,polygon,dot,box,label };
