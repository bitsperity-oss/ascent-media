import { gradient,layer } from "../view/surface.js";
import { group,line } from "../view/draw.js";
import { random } from "../core/numbers.js";

export function feather(seed=487){
  const r=random(seed);
  const surface=layer(300,152,ctx=>{
    const point=t=>[13+265*t,86-10*t-14*t*t+10*Math.sin(4*t)];
    const stem=Array.from({length:71},(_,i)=>point(i/70));
    for(const side of [-1,1])for(let i=0;i<206;i++){
      const u=i/208,a=.16+.837*u;
      const [x,y]=point(a),w=Math.sin(Math.PI*u**.86)**.72;
      const cut=(i===72||i===119||i===155)&&side<0;
      const size=(cut?.56:.97+r()*.05)*w;
      const tip=[x+Math.min((1-a)*236,48*size),y+size*(side<0?-56:37)];
      const root=side>0?"#d19655":"#f2ce8c",end=i<60?"#faffed":i<123?"#fff1c7":i<168?"#496853":"#e7e8d0";
      const tint=gradient(ctx.createLinearGradient(x,y,...tip),root,side>0?"#dfbf79":"#f4dea0",end);
      ctx.beginPath();ctx.moveTo(x,y);
      ctx.quadraticCurveTo(x+(tip[0]-x)*.28,y+(tip[1]-y)*.78,...tip);
      ctx.strokeStyle=tint;ctx.lineWidth=2.2;ctx.stroke();
      if(i%4===0)line(ctx,[point(a),tip],"#54391c36",.75);
    }
    line(ctx,stem,"#845934",4);
    line(ctx,stem,"#fff9e0",2.5);
    line(ctx,stem.slice(0,13),"#fde7b3",6);
  },1.8);
  return (ctx,x,y,length=96,angle=0)=>group(ctx,{x,y,angle,sx:length/265},()=>{
    ctx.shadowColor="#123135b0";ctx.shadowOffsetX=1;ctx.shadowOffsetY=3;ctx.shadowBlur=4;
    ctx.drawImage(surface,-150,-76,300,152);
  });
}
