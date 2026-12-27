import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { glow } from "./fireflies.js";
import { random } from "../core/numbers.js";

export function rainMark(ctx,x,y,r){
  group(ctx,{x,y,sx:r/10},()=>{
    ctx.beginPath();ctx.moveTo(0,-17);
    ctx.bezierCurveTo(3,-9,10,-4,10,3);ctx.bezierCurveTo(10,17,-10,17,-10,3);
    ctx.bezierCurveTo(-10,-4,-4,-9,0,-17);ctx.closePath();
    ctx.fillStyle=gradient(ctx.createLinearGradient(-7,-12,7,13),"#b9fcff","#369cca","#13589b");ctx.fill();
    ctx.strokeStyle="#112e55";ctx.lineWidth=1.8;ctx.stroke();
    dot(ctx,-3,-1,2.4,"#eaffff");
  });
}
export function windMark(ctx,x,y,r){
  group(ctx,{x,y,sx:r/10},()=>{
    for(const [color,width] of [["#6c2a15",6.4],["#fffadd",3]]){
      ctx.beginPath();
      ctx.moveTo(-14,-4);ctx.lineTo(4,-4);ctx.bezierCurveTo(16,-4,10,-19,4,-12);
      ctx.moveTo(-15,3);ctx.lineTo(13,3);ctx.bezierCurveTo(25,3,20,-12,14,-5);
      ctx.moveTo(-10,10);ctx.lineTo(3,10);ctx.bezierCurveTo(15,10,11,22,6,17);
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.stroke();
    }
  });
}

function amber(seed){
  return layer(126,80,ctx=>{
    const rand=random(seed);
    ctx.translate(63,40);
    ctx.beginPath();ctx.moveTo(-56,-6);
    ctx.bezierCurveTo(-30,-50,37,-33,58,8);
    ctx.bezierCurveTo(25,32,-25,40,-56,-6);ctx.closePath();
    ctx.fillStyle=gradient(ctx.createLinearGradient(-30,-33,12,29),"#fff0a1","#f7bd4c","#f39530","#d04c24");
    ctx.fill();ctx.strokeStyle="#672a16";ctx.lineWidth=1.8;ctx.stroke();
    ctx.clip();
    for(let i=0;i<130;i++){
      const x=rand()*121-61,y=rand()*70-35;
      dot(ctx,x,y,rand()**3*6,.5<rand()?"#7a281a19":"#fff7b347");
    }
    for(let i=0;i<8;i++){
      const x=-52+i*12;
      for(const d of [-1,1]){
        ctx.beginPath();ctx.moveTo(x,0);
        ctx.quadraticCurveTo(x+17,1+d*11,x+20,d*32);
        ctx.lineWidth=1;ctx.strokeStyle="#fff6a685";ctx.stroke();
      }
    }
    line(ctx,[[-57,-6],[-19,1],[24,4],[58,8]],"#99320f9d",1.3);
  },2.3);
}
export function weatherLeaves(seed=38){
  const blades=Array.from({length:5},(_,i)=>amber(seed+i));
  return (ctx,event,x,y,{scale=1,angle=0,turn=0,shine=0}={})=>{
    if(shine)glow(ctx,x,y,74*scale,"#fffca4",shine);
    group(ctx,{x,y,angle,sx:scale},()=>{
      if(Math.abs(Math.cos(turn))<1e-3)return;
      group(ctx,{sx:Math.cos(turn),sy:1},()=>{
        group(ctx,{x:2,y:4,opacity:.26},()=>{
          ellipse(ctx,0,0,50,27,.1);ctx.fillStyle="#231407";ctx.fill();
        });
        if(shine)group(ctx,{opacity:shine},()=>{
          ctx.shadowColor="#fff595";ctx.shadowBlur=14;
          ctx.drawImage(blades[event.id%5],-66,-43,132,86);
        });
        ctx.drawImage(blades[event.id%5],-63,-40,126,80);
        if(event.rain)rainMark(ctx,event.wind?-17:0,1,11);
        if(event.wind)windMark(ctx,event.rain?13:0,-1,.95*10);
      });
    });
  };
}
