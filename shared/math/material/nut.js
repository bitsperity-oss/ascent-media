import { gradient, ellipse, layer } from "../view/surface.js";
import { group, line, box } from "../view/draw.js";
import { grain } from "./fibre.js";
import { wood } from "./wood.js";
import { random } from "../core/numbers.js";

const seeds=new Map();
export function hazelnut(ctx,x,y,r,id=0){
  const key=id%9;
  if(!seeds.has(key)) seeds.set(key,layer(128,128,c=>{
    c.save(); c.translate(64,64);
    c.beginPath();
    c.moveTo(0,-54); c.bezierCurveTo(32,-37,51,-22,47,10);
    c.bezierCurveTo(45,34,34,49,0,49);
    c.bezierCurveTo(-31,49,-49,39,-48,5);
    c.bezierCurveTo(-47,-22,-29,-38,0,-54);
    c.clip();
    c.fillStyle=gradient(c.createRadialGradient(-26,-23,3,-10,-15,72),"#f6c880","#c77c36","#99501c","#4f2316");
    c.fillRect(-60,-60,120,120);
    const rng=random(key*39+72);
    for(let i=0;i<36;i++){
      const end=(rng()-0.5)*110;
      c.beginPath();c.moveTo(0,-53);
      c.bezierCurveTo(end,-20,end*1.3,1,end*0.68,49);
      c.lineWidth=rng()*3;
      c.strokeStyle=rng()>0.5?"#fff1c038":"#5f2d1648";
      c.stroke();
    }
    ellipse(c,0,46,43,13);
    c.fillStyle=gradient(c.createLinearGradient(-40,31,43,46),"#f5d69c","#ba7b40");
    c.fill();
    c.restore(); grain(c,19,key,0);
  }));
  ellipse(ctx,x+r*0.12,y+r*0.26,r*0.92,r*0.82);
  ctx.fillStyle=gradient(ctx.createRadialGradient(x+2,y+5,0,x+2,y+6,r),"#361e0999","#33170426","#33170400");
  ctx.fill();
  group(ctx,{x,y,angle:Math.sin(id*33)*0.82},()=>ctx.drawImage(seeds.get(key),-r,-r,r*2,r*2));
}

let crate;
export function seedBox(ctx,x,y,w,h){
  if(!crate) crate=layer(255,285,c=>wood(c,255,285,746),1.25);
  group(ctx,{x,y},()=>{
    box(ctx,3,7,w,h,"#37241146",9);
    ctx.save();
    ctx.beginPath();ctx.roundRect(0,0,w,h,7);ctx.clip();
    ctx.drawImage(crate,0,0,w,h);
    ctx.restore();
    box(ctx,11,11,w-22,h-22,gradient(ctx.createLinearGradient(0,10,0,h-6),"#472917cc","#83512c99","#9b5b278c"),3,"#855021");
    line(ctx,[[11,h-11],[w-11,h-11]],"#fbd290",3);
    line(ctx,[[11,11],[11,h-11]],"#663615",2);
    for(const a of [6,w-6])for(const b of [6,h-6]){
      ellipse(ctx,a,b,1.8);ctx.fillStyle="#744729";ctx.fill();
    }
  });
}
export function twine(ctx,x,y,rx,ry){
  group(ctx,{x,y},()=>{
    ellipse(ctx,0,0,rx,ry,-0.05);
    ctx.strokeStyle="#76502d";
    ctx.lineWidth=5; ctx.stroke();
    ctx.lineWidth=3.4; ctx.strokeStyle="#f1dab0";ctx.stroke();
    ctx.setLineDash([2,4]);ctx.strokeStyle="#aa8349";ctx.lineWidth=1.6;ctx.stroke();
    ctx.setLineDash([]);
    for(let i=-1;i<=1;i+=2){
      ellipse(ctx,i*7,-ry-4,9,4,i*-0.4);ctx.strokeStyle="#ffdda5";ctx.stroke();
    }
  });
}
