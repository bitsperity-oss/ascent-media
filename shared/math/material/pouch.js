import { haloLabel } from "../view/halo.js";
import { group,dot,line } from "../view/draw.js";
import { gradient,ellipse } from "../view/surface.js";
import { random } from "../core/numbers.js";

const glass={
  R:["#ffdbb0","#d85032","#7f2319","#fff6d8"],
  G:["#fff5b7","#e6af34","#9f6319","#3a2715"],
  W:["#ffffff","#f6e8cd","#b6a48c","#45382a"],
  H:["#fff9de","#e2e4bb","#a8a376","#2b3b35"],
  D:["#91c7be","#2d5353","#172e30","#fff6d3"]
};
// The letter is independent of the pigment, so no task relies on hue alone.
export function marble(ctx,x,y,r,key,{name=key,lift=0}={}){
  const [light,base,shade,text]=glass[key];
  const s=r*(1+lift*.12);
  group(ctx,{x,y,sx:s/32},()=>{
    dot(ctx,3+lift*7,6+lift*8,34,gradient(ctx.createRadialGradient(3,5,8,2,4,36),"#2d160bb9","#28170300"));
    dot(ctx,0,0,31,gradient(ctx.createRadialGradient(-13,-18,1,1,0,32),light,base,shade),shade,1.8);
    ctx.beginPath();ctx.arc(0,0,26,.1,1.85);ctx.lineWidth=1.6;ctx.strokeStyle=light+"8a";ctx.stroke();
    if(name)haloLabel(ctx,{ink:text,paper:key==="D"||key==="R"?shade:light},name,0,3,{size:27,width:4});
    group(ctx,{x:-13,y:-19,angle:-.55},()=>{
      ellipse(ctx,0,0,8,3.8);ctx.fillStyle="#fffef1a3";ctx.fill();
    });
  });
}

// A linen drawstring bag with a cutaway in front. The count shown there
// always comes from the model, including before a forced draw.
export function pouch(ctx,x,y,w,contents,{seed=28}={}){
  const rand=random(seed);
  group(ctx,{x,y,sx:w/260},()=>{
    group(ctx,{x:6,y:90,sy:.2},()=>dot(ctx,0,0,130,gradient(ctx.createRadialGradient(0,0,22,0,0,130),"#32190974","#39150400")));
    ctx.save();
    ctx.beginPath();ctx.moveTo(-92,-105);
    ctx.bezierCurveTo(-40,-83,46,-84,92,-105);
    ctx.lineTo(73,-53);
    ctx.bezierCurveTo(126,-26,147,81,75,92);
    ctx.quadraticCurveTo(0,104,-76,92);
    ctx.bezierCurveTo(-143,80,-128,-29,-73,-55);
    ctx.closePath();
    ctx.fillStyle=gradient(ctx.createLinearGradient(-121,0,122,10),"#4c402a","#8e5e31","#edbe78","#ae733d","#edbb6a","#694724");
    ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle="#594126";ctx.stroke();
    ctx.clip();
    for(let i=0;i<80;i++){
      const left=-128+i*3.25;
      line(ctx,[[left,-112],[left*.65,-53],[left*1.05,3],[left,108]],i%2?"#4a2d1970":"#ffe6ad6b",.45+rand());
      line(ctx,[[-135,-108+i*2.7],[-26,-95+i*2.7],[137,-105+i*2.7]],"#ffe1ab4e",.94);
    }
    ctx.restore();
    ellipse(ctx,0,-103,92,21);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-123,0,-82),"#33251d","#765338");
    ctx.fill();ctx.strokeStyle="#eac88a";ctx.lineWidth=5;ctx.stroke();
    for(let j=0;j<2;j++){
      ctx.beginPath();ctx.moveTo(-78,-62+j*5);ctx.quadraticCurveTo(2,-38+j*5,78,-62+j*5);
      ctx.strokeStyle=j?"#e1bd63":"#7f331b";ctx.lineWidth=6;ctx.stroke();
    }
    line(ctx,[[73,-60],[103,-56],[122,-69],[115,-81],[78,-61],[122,-34],[133,0]],"#7c341d",6.4);
    line(ctx,[[73,-60],[103,-56],[122,-69],[115,-81],[78,-61],[122,-34],[133,0]],"#f9c767",2.5);
    dot(ctx,133,2,6,"#d4a243","#76492a",2);
    ctx.beginPath();ctx.roundRect(-103,-31,206,113,36);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-33,0,85),"#2b453d","#536e5d");ctx.fill();
    ctx.lineWidth=2.3;ctx.strokeStyle="#ffe1a0";ctx.setLineDash([5,4]);ctx.stroke();ctx.setLineDash([]);
    const cols=contents.length<=3?3:4,rows=Math.ceil(contents.length/cols);
    const r=rows<2?28:Math.min(22,51/rows);
    for(const [i,key] of contents.entries()){
      const n=Math.floor(i/cols),count=Math.min(cols,contents.length-n*cols);
      marble(ctx,(i%cols-(count-1)/2)*(r*2.14),25+(n-(rows-1)/2)*r*2.26,r,key);
    }
  });
}
export const inventory=bag=>Object.entries(bag).flatMap(([k,n])=>Array(n).fill(k));
