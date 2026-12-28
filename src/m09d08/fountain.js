import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const board=ground(W,H);
const garden=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,330),"#152244","#3b4a78","#8e6f8e","#dba086");g.fillRect(0,0,W,H);
  const r=random(9);for(let i=0;i<60;i++)dot(g,r()*W,r()*150,.5+r(),"#fff6d899");
  for(let layerNo=0;layerNo<2;layerNo++)for(let i=0;i<26;i++)dot(g,i*37+r()*18,(layerNo?346:322)-r()*22,24+r()*22,layerNo?"#16283a":"#263a55");
  g.fillStyle="#132334";g.fillRect(0,344,W,120);
  ellipse(g,440,402,420,50);g.fillStyle="#8a93a4";g.fill();ellipse(g,440,398,404,42);g.fillStyle=gradient(g.createLinearGradient(0,356,0,440),"#7f7f9f","#35608a","#1b3c60");g.fill();
  ellipse(g,440,408,420,50);g.strokeStyle="#5b6474";g.lineWidth=6;g.stroke();
  grain(g,3,7);
},1.5);
export const jets=[{c:210,h:300,w:54},{c:590,h:122,w:205}].map(j=>({...j,at:u=>[j.c+j.w*u,392-j.h*(1-u*u)]}));
export function fountain(ctx,{t=0,calm=false,mark=0}={}){
  ctx.drawImage(garden,0,0,W,H);
  for(const [n,j] of jets.entries()){
    const p=Array.from({length:61},(_,i)=>j.at(i/30-1)),r=random(n+3);
    line(ctx,p,"#bfe6ff33",20);line(ctx,p,"#cdeeff77",10);line(ctx,p,"#f2fbffcc",4);
    for(let i=0;i<54;i++){const u=((i/54+(calm?0:t*.42))%1)*2-1,[x,y]=j.at(u),q=(1+u)*7;dot(ctx,x+(r()-.5)*q,y+(r()-.3)*q,1+r()*2.2,"#ffffffd0");}
    const [x,y]=j.at(1);for(let k=0;k<3;k++){const q=((calm?0:t*.8)+k/3)%1;ellipse(ctx,x,y+6,10+46*q,3+10*q);ctx.strokeStyle=`rgba(235,248,255,${.6*(1-q)})`;ctx.lineWidth=2;ctx.stroke();}
    box(ctx,j.at(-1)[0]-7,384,14,20,"#4b5566",4);
    if(mark>0)group(ctx,{opacity:mark},()=>line(ctx,p,"#ffd36b",6));
  }
}
export { group,line,polygon,dot,box,label,glow,ellipse };
