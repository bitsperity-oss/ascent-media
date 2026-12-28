import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { cottage } from "../../shared/math/material/cottage.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";

export const W=880,H=463,HOME=100,KM=190,GROUND=352;
export const km=k=>HOME+KM*k;
const land=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,GROUND),"#141d33","#2b3b56","#55637a","#8a8078");g.fillRect(0,0,W,GROUND);
  const hill=(base,a,s,c)=>polygon(g,[[-5,GROUND+4],...Array.from({length:60},(_,i)=>[i*15.2,base-a*Math.sin(i*.09+s)**2]),[W+20,GROUND+4]],c);
  hill(338,58,1,"#33435a");hill(350,34,2.4,"#26364a");
  g.fillStyle=gradient(g.createLinearGradient(0,GROUND,0,H),"#2c4a3c","#16291f");g.fillRect(0,GROUND,W,H-GROUND);
  const r=random(12);for(let i=0;i<260;i++){const x=r()*W,y=GROUND+r()*100;line(g,[[x,y],[x+r()*4-2,y-4-r()*6]],i%2?"#5c7a5480":"#0f211980",1.5);}
  grain(g,8,9);
},1.5);
const cloud=layer(420,190,g=>{
  const r=random(8);
  for(let i=0;i<70;i++){const x=60+r()*300,y=62+r()*62-22*Math.sin(Math.PI*(x-60)/300),q=26+r()*30;dot(g,x,y,q,gradient(g.createRadialGradient(x-q*.3,y-q*.5,2,x,y,q),"#66718cc4","#4a5570b0","#3a455f5c","#2f394f00"));}
},1.5);
export function ground(ctx,{scale=1}={}){
  ctx.drawImage(land,0,0,W,H);
  cottage(ctx,[HOME-6,GROUND-8],{size:1.35,roof:"#a34d35",light:1});
  if(scale>0)group(ctx,{opacity:scale},()=>{
    line(ctx,[[HOME,398],[km(4),398]],"#fff3cf",3);
    for(let i=0;i<5;i++){line(ctx,[[km(i),388],[km(i),408]],"#fff3cf",3);if(i)label(ctx,i+" km",i===4?872:km(i),434,{size:34,color:"#fff3cf",weight:600,align:i===4?"right":"center"});}
  });
}
export function storm(ctx,k,{flash=0,t=0,calm=false,opacity=1}={}){
  const x=km(k),r=random(4);
  group(ctx,{opacity},()=>{
    for(let i=0;i<60;i++){const a=x-130+r()*260,b=((r()*190+(calm?0:t*260))%190);line(ctx,[[a,150+b],[a-5,164+b]],"#c9d8ea52",1.6);}
    ctx.drawImage(cloud,x-210,20,420,190);
    if(flash>0)group(ctx,{opacity:flash},()=>{
      dot(ctx,x,150,250,gradient(ctx.createRadialGradient(x,150,10,x,150,250),"#fff6c670","#fff6c600"));
      const bolt=[[x+8,140],[x-20,196],[x+6,208],[x-24,268],[x+2,280],[x-14,GROUND]];
      line(ctx,bolt,"#ffe58a80",13);line(ctx,bolt,"#fffbe0",5);
    });
  });
}
// The sound runs one kilometre in three seconds.
export function front(ctx,k,seconds,opacity=1){
  if(seconds<=0)return;
  const x=km(k),q=KM*seconds/3;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,GROUND);ctx.clip();
  group(ctx,{opacity},()=>{for(let i=0;i<4;i++){const a=q-i*11;if(a>0){ctx.beginPath();ctx.arc(x,GROUND-10,a,Math.PI,2*Math.PI);ctx.lineWidth=4.5-i;ctx.strokeStyle=["#ffe08cff","#ffe08c99","#ffe08c55","#ffe08c2b"][i];ctx.stroke();}}});
  ctx.restore();
}
export const board=layer(W,H,g=>{g.fillStyle=gradient(g.createRadialGradient(440,190,60,440,231,620),"#2d3d57","#1a273d","#0c1524");g.fillRect(0,0,W,H);grain(g,8,40);},1.4);
export const glow=(ctx,x,y,r,o=1)=>group(ctx,{opacity:o},()=>dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x,y,r*.1,x,y,r),"#ffe08c8c","#ffe08c40","#ffe08c00")));
export { group,line,polygon,dot,box,label };
