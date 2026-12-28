import { group,line,polygon,dot,box,label,trace } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { mix,random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,GROUND=372;
export const board=ground(W,H);
export const road=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,GROUND),"#0b1533","#1c3158","#3b5a72");g.fillRect(0,0,W,GROUND);
  const r=random(9);for(let i=0;i<120;i++)dot(g,r()*W,r()*250,.5+r()**3*1.5,i%5?"#dfe8ffaa":"#fff2d0dd");
  for(const [y,c,s] of [[262,"#1b3148",2],[306,"#142738",5]])polygon(g,[[0,GROUND],...Array.from({length:45},(_,i)=>[i*20,y+17*Math.sin(i*.37+s)+9*Math.sin(i*.9*s)]),[W,GROUND]],c);
  g.fillStyle=gradient(g.createLinearGradient(0,GROUND,0,H),"#4b5a52","#25332f");g.fillRect(0,GROUND,W,H-GROUND);line(g,[[0,GROUND],[W,GROUND]],"#93a58b",4);
  for(let i=0;i<130;i++){const x=r()*W,y=GROUND+14+r()*70;dot(g,x,y,1+r()*2.6,"#0f1a1733");}
  grain(g,11,4);
},1.5);
// A cycloid starts at the left foot (x,y); t runs from 0 to 2π.
export const spot=(x,y,r,t)=>[x+r*(t-Math.sin(t)),y-r*(1-Math.cos(t))];
export const mate=(x,y,r,t)=>[x+r*t,y-r*(1-Math.cos(t))];
export const path=(f,x,y,r,a,b)=>{const n=Math.max(2,Math.ceil((b-a)*22));return Array.from({length:n+1},(_,i)=>f(x,y,r,mix(a,b,i/n)));};
export function wheel(ctx,x,y,r,turn=0,light=1){
  group(ctx,{x,y,angle:turn},()=>{
    for(let i=0;i<10;i++){const a=i*Math.PI/5;line(ctx,[[0,0],[Math.cos(a)*r*.86,Math.sin(a)*r*.86]],"#c9d3da99",2.4);}
    ctx.beginPath();ctx.arc(0,0,r*.93,0,7);ctx.lineWidth=r*.13;ctx.strokeStyle="#10181d";ctx.stroke();ctx.beginPath();ctx.arc(0,0,r*.83,0,7);ctx.lineWidth=r*.05;ctx.strokeStyle="#d9e0e4";ctx.stroke();dot(ctx,0,0,r*.1,"#e9eef0","#5c6a72",2);
  });
  if(light){const p=[x-Math.sin(turn)*r,y+Math.cos(turn)*r];firefly(ctx,...p);}
}
export function firefly(ctx,x,y){glow(ctx,x,y,44,1,"214,255,130");dot(ctx,x,y,7.5,"#f6ffc9");}
export const steel=(ctx,y0,y1)=>gradient(ctx.createLinearGradient(0,y0,0,y1),"#e7edf0","#aebbc3","#8a99a3");
export { group,line,polygon,dot,box,label,trace,glow };
