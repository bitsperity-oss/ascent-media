import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";

export const W=880,H=463,ONE=800,LINE=300;
export const meadow=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#0a1630","#17334a","#1f4a4c","#123030");g.fillRect(0,0,W,H);
  const r=random(61);
  for(let i=0;i<90;i++)dot(g,r()*W,r()*170,.5+r()*1.1,"#fff6d88c");
  for(let i=0;i<420;i++){const x=r()*W,h=18+r()*62;line(g,[[x,H+4],[x+r()*12-6,H-h*.5],[x+r()*26-13,H-h]],i%3?"#0c2526":"#1c4442",1.4+r()*1.8);}
  grain(g,8,12);
},1.5);
export function firefly(ctx,x,y,t=0,calm=false){
  const f=calm?0:Math.sin(t*22)*.5;
  dot(ctx,x,y,46,gradient(ctx.createRadialGradient(x,y,3,x,y,46),"#fff0a0d9","#d8f06a59","#d8f06a00"));
  group(ctx,{x,y},()=>{
    polygon(ctx,[[-3,-5],[-19,-17-7*f],[-9,-2]],"#e6f6ff9c");polygon(ctx,[[3,-5],[19,-17+7*f],[9,-2]],"#e6f6ff9c");
    ctx.beginPath();ctx.ellipse(0,-3,6.5,10,0,0,7);ctx.fillStyle="#3a2c24";ctx.fill();
    ctx.beginPath();ctx.ellipse(0,6,6.5,8,0,0,7);ctx.fillStyle="#fdf79a";ctx.fill();
    dot(ctx,0,-13,4.5,"#2a1d18");
  });
}
export function goal(ctx){
  dot(ctx,ONE,LINE-58,58,gradient(ctx.createRadialGradient(ONE,LINE-58,4,ONE,LINE-58,58),"#ffcf6bb0","#ffcf6b00"));
  line(ctx,[[ONE,LINE],[ONE,LINE-46]],"#c99c5c",6);
  polygon(ctx,[[ONE-17,LINE-72],[ONE,LINE-88],[ONE+17,LINE-72]],"#7a5230");
  box(ctx,ONE-14,LINE-72,28,28,gradient(ctx.createLinearGradient(0,LINE-72,0,LINE-44),"#fff6cc","#ffb950"),4,"#7a5230");
}
// The view magnifies around the one. zoom counts powers of ten.
export const place=(rest,zoom)=>ONE-720*rest*10**zoom;
export function axis(ctx,zoom){
  line(ctx,[[40,LINE],[ONE+16,LINE]],"#ffeebf",4);
  for(let k=1;k<9;k++){
    const gap=72*10**(zoom-k+1);if(gap<9||gap>9000)continue;
    const o=Math.min(1,(gap-9)/40);
    for(let j=1;j<=10;j++){const x=ONE-gap*j;if(x<38)break;group(ctx,{opacity:o},()=>line(ctx,[[x,LINE-(j%10?11:20)],[x,LINE+(j%10?11:20)]],"#ffeebf",j%10?2.6:4));}
  }
  line(ctx,[[ONE,LINE-22],[ONE,LINE+22]],"#ffd36b",5);label(ctx,"1",ONE+44,LINE+3,{face:"Fraunces",size:50,color:"#ffd36b"});
}
export { group,line,box,label,dot,polygon };
