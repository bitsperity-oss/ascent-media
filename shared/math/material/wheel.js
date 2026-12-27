import { group,box,line,dot } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { tau } from "../models/rotation.js";
import { random } from "../core/numbers.js";

// One pass for oak and ironwork. Blades on the far edge are drawn
// behind the rotated face, so daylight passes through the spokes.
export function millwheel(seed=417){
  const rand=random(seed);
  const face=layer(440,440,ctx=>{
    ctx.translate(220,220);
    function ring(r,tint,width){
      ctx.beginPath();ctx.arc(0,0,r,0,tau);
      ctx.strokeStyle=tint;ctx.lineWidth=width;ctx.stroke();
    }
    const timber=gradient(ctx.createLinearGradient(-161,-193,169,180),"#6d2c19","#c87d31","#7c3d1c","#bb6325","#6a2e19");
    const metal=gradient(ctx.createLinearGradient(-85,-64,108,136),"#302423","#847465","#352f24","#8a8167","#503b24");
    for(let i=0;i<16;i++)group(ctx,{angle:i*tau/16},()=>{
      box(ctx,-21,-212,42,38,"#402116",3);
      box(ctx,-18,-210,36,36,timber,2,"#f1b458");
      for(let j=0;j<7;j++){
        const x=rand()*32-16;
        line(ctx,[[x,-208],[x-3,-175]],"#3e20184e",rand()*3);
      }
      box(ctx,-9,-188,18,177,"#422418",3);
      box(ctx,-7,-187,14,174,gradient(ctx.createLinearGradient(-7,0,8,0),"#d98d49","#82431b","#bb6522","#481f15"),1);
      for(let j=0;j<10;j++){
        const x=rand()*10-5,y=-64-rand()*115;
        line(ctx,[[x,y],[x+1,y+17]],"#42180e78",1);
      }
    });
    ring(181,"#412615",30);ring(181,timber,25);
    for(let i=0;i<13;i++)ring(170+1.7*i,i%2?"#feca6b45":"#31160026",.9);
    for(const r of [169,193]){ring(r,metal,4);ring(r+2,"#ffcf85",1);}
    ring(84,"#39211b",11);ring(84,timber,8);
    for(let i=0;i<32;i++)group(ctx,{angle:i*tau/32},()=>{
      if(i%2===0)box(ctx,-9,-194,18,27,metal,1);
      for(const r of i%2?[181]:[84,181]){
        dot(ctx,0,-r,4,"#352619");
        dot(ctx,-.7,-r-.7,3,"#f0ab54","#ffe2a1",.9);
      }
    });
    dot(ctx,0,0,42,timber,"#452318",4);
    ring(33,metal,8);
    dot(ctx,0,0,17,"#352523","#e9ac5d",5);
    for(let j=0;j<8;j++)dot(ctx,33*Math.cos(j*tau/8),33*Math.sin(j*tau/8),2.6,"#fad88b");
  },1.8);
  return (ctx,x,y,r,angle)=>group(ctx,{x,y,sx:r/181},()=>{
    for(const [d,shade] of [[-12,.95],[-6,.81],[0,1]]){
      group(ctx,{x:d,y:-d*.38,angle:-angle,opacity:shade},()=>ctx.drawImage(face,-220,-220,440,440));
    }
    dot(ctx,0,0,12,gradient(ctx.createLinearGradient(-9,-12,10,9),"#fff0ad","#be762d","#654025"),"#1e231c",2.4);
  });
}
