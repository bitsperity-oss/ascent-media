import { group,line,polygon,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { mountainAir } from "../../shared/math/material/valley.js";
import { wood } from "../../shared/math/material/wood.js";
import { grain } from "../../shared/math/material/fibre.js";
import { mix } from "../../shared/math/core/numbers.js";

export const W=880,H=463;
const FLOOR=400;
export const yard=layer(W,H,g=>{
  g.save();g.beginPath();g.rect(0,0,W,H);g.clip();mountainAir(g,1240,H,"night",19);g.restore();
  g.fillStyle="#0a162e73";g.fillRect(0,0,W,H);
  g.save();g.translate(0,FLOOR-14);g.beginPath();g.rect(0,0,W,90);g.clip();wood(g,W,90,41);
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,80),"#1c1a2666","#0b0d18cc");g.fillRect(0,0,W,90);g.restore();
  line(g,[[0,FLOOR-14],[W,FLOOR-14]],"#ffdca066",2);grain(g,8,4);
},1.5);
const staves=layer(260,300,g=>{
  wood(g,260,300,512);
  for(let i=0;i<8;i++){const u=i/8,x=130-130*Math.cos(Math.PI*u);line(g,[[x,0],[x,300]],"#3f1f0f99",2.4);line(g,[[x+2,0],[x+2,300]],"#ffe0a63d",1.2);}
  g.fillStyle=gradient(g.createLinearGradient(0,0,260,0),"#1a0c0899","#ffdca01f","#1a0c0800","#120807b3");g.fillRect(0,0,260,300);
},1.4);
// The front is cut open, so the level stays in sight. Twelve litres fill it.
export function barrel(ctx,x,litres,{s=1,time=0,calm=false}={}){
  group(ctx,{x,y:FLOOR+16,sx:s},()=>{
    ellipse(ctx,6,2,128,13);ctx.fillStyle="#00000066";ctx.fill();
    const shape=()=>{ctx.beginPath();ctx.moveTo(-96,-262);ctx.bezierCurveTo(-128,-180,-128,-80,-96,0);ctx.lineTo(96,0);ctx.bezierCurveTo(128,-80,128,-180,96,-262);ctx.closePath();};
    ctx.save();shape();ctx.clip();ctx.drawImage(staves,-130,-266,260,270);
    // Inspection glass with marks for every litre.
    ctx.restore();
    for(const y of [-236,-206,-52,-20])band(ctx,y);
    box(ctx,-42,-240,84,216,"#0c1d2c",12,"#e0b26a");
    ctx.save();ctx.beginPath();ctx.roundRect(-39,-237,78,210,10);ctx.clip();
    const y=mix(-32,-224,litres/12);
    if(litres>0){
      ctx.beginPath();ctx.moveTo(-40,-20);for(let u=-40;u<=40;u+=5)ctx.lineTo(u,y+(calm?0:1.6*Math.sin(u*.09+time*2)));ctx.lineTo(40,-20);ctx.closePath();
      ctx.fillStyle=gradient(ctx.createLinearGradient(0,y,0,-26),"#8ae0e0","#2f97a8","#14556f");ctx.fill();
      line(ctx,[[-38,y],[38,y]],"#eafff6",2.4);
    }
    for(let i=1;i<=12;i++){const v=mix(-32,-224,i/12);line(ctx,[[-38,v],[-38+(i%3?12:24),v]],"#fff3cfcc",i%3?1.6:2.6);}
    ctx.restore();
    ellipse(ctx,0,-262,96,15);ctx.fillStyle=gradient(ctx.createLinearGradient(0,-277,0,-247),"#5a3420","#2a1710");ctx.fill();ctx.lineWidth=5;ctx.strokeStyle="#c98d4f";ctx.stroke();
    if(litres>.2){ellipse(ctx,0,-260,82*Math.min(1,.5+litres/24),9);ctx.fillStyle="#5cc0c8a6";ctx.fill();}
  });
}
function band(ctx,y){
  const w=96+24*Math.sin(Math.PI*(-y)/262);
  polygon(ctx,[[-w-1,y-8],[w+1,y-8],[w+1,y+8],[-w-1,y+8]],gradient(ctx.createLinearGradient(-w,0,w,0),"#2a2f36","#aab4b8","#59646b","#1b2026"),"#12161a",1);
}
// A brass ladle. Its bowl has the volume that is named.
export function ladle(ctx,x,y,litres,{fill=1,opacity=1,angle=0}={}){
  const r=Math.max(1.4,46*Math.cbrt(litres/3));
  group(ctx,{x,y,angle,opacity},()=>{
    line(ctx,[[r*.96,0],[r+34,-96]],"#7a4a1f",7);line(ctx,[[r*.96,0],[r+34,-96]],"#f0c069",3.6);
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI);ctx.closePath();
    ctx.fillStyle=gradient(ctx.createLinearGradient(-r,0,r,0),"#8f5a22","#ffdc92","#c98a38","#6f4119");ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle="#4a2a12";ctx.stroke();
    ellipse(ctx,0,0,r,r*.2);ctx.fillStyle=fill?"#6fd0d6":"#3a2413";ctx.fill();ctx.lineWidth=2;ctx.strokeStyle="#ffe6ae";ctx.stroke();
  });
}
export function slate(ctx,text,x,y,w,{size=58,h=118,color="#f4f0de"}={}){
  box(ctx,x-w/2+6,y-h/2+8,w,h,"#00000059",12);
  box(ctx,x-w/2,y-h/2,w,h,gradient(ctx.createLinearGradient(0,y-h/2,0,y+h/2),"#27414a","#172a33"),10,"#c98d4f");
  label(ctx,text,x,y+3,{size,color,face:"Fraunces",max:w-34});
}

// Twelve divided by x under the open sky. The frame grows with the values.
export const heavens=layer(W,H,g=>{
  g.save();g.beginPath();g.rect(0,0,W,H);g.clip();mountainAir(g,1240,H,"night",46);g.restore();
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#070d24b8","#0a1830cc");g.fillRect(0,0,W,H);
},1.5);
export function plot(ctx,{x0,y0,sx,sy,right=null,left=null,color="#ffd36b"}){
  const at=x=>[x0+x*sx,y0-12/x*sy];
  line(ctx,[[40,y0],[W-34,y0]],"#fff3cf99",2.4);line(ctx,[[x0,20],[x0,H-20]],"#fff3cf99",2.4);
  for(const [range,sign] of [[right,1],[left,-1]])if(range){
    const [a,b]=range,p=[];
    for(let i=0;i<=120;i++)p.push(at(sign*b*(a/b)**(i/120)));
    line(ctx,p,color+"40",15);line(ctx,p,color,5);
  }
  return at;
}
