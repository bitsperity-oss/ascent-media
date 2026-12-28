import { group,polygon } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";

export const W=880,H=440;
// Corners of a regular polygon. The first corner lies at the given point,
// its angle opens from the given direction.
export function regular(n,side,[x,y],from){
  const points=[[x,y]];
  for(let i=0;i<n-1;i++){
    const a=from+i*2*Math.PI/n;
    x+=side*Math.cos(a);y+=side*Math.sin(a);points.push([x,y]);
  }
  return points;
}
export const around=(n,r,x,y,turn=-Math.PI/2)=>Array.from({length:n},(_,i)=>{const a=turn+2*Math.PI*i/n;return [x+r*Math.cos(a),y+r*Math.sin(a)];});
const honey=[["#ffd877","#e69a22","#8d4712"],["#ffc85a","#cf7c1b","#6f340f"],["#fff0ac","#efb242","#a7601b"],["#8a5122","#53290f","#271108"]];
export function cell(ctx,points,kind=0,{wall=7}={}){
  const x=points.reduce((s,p)=>s+p[0],0)/points.length,y=points.reduce((s,p)=>s+p[1],0)/points.length;
  const r=Math.hypot(points[0][0]-x,points[0][1]-y);
  polygon(ctx,points,gradient(ctx.createRadialGradient(x-r*.2,y+r*.25,r*.05,x,y,r*1.05),...honey[kind]));
  polygon(ctx,points,null,"#5a2c0d",wall);polygon(ctx,points,null,"#f3c266",wall*.62);polygon(ctx,points,null,"#fff0b8",wall*.16);
}
export const R=46;
const comb=layer(1100,620,g=>{
  g.fillStyle="#2a1409";g.fillRect(0,0,1100,620);
  const rand=random(63),w=R*Math.sqrt(3);
  for(let j=-1;j<11;j++)for(let i=-1;i<15;i++){
    const x=i*w+(j%2?w/2:0),y=j*1.5*R,k=rand();
    const pts=around(6,R-1.5,x,y);
    cell(g,pts,k<.5?0:k<.72?1:k<.9?2:3,{wall:7});
    if(k<.9)group(g,{x:x-R*.3,y:y-R*.34,angle:-.5},()=>{ellipse(g,0,0,R*.24,R*.09);g.fillStyle="#fffbe08c";g.fill();});
  }
  grain(g,8,17);
},2);
export function hive(ctx,{x,y,z},light=1){
  group(ctx,{x:W/2,y:H/2,sx:z},()=>ctx.drawImage(comb,-x,-y,1100,620));
  ctx.fillStyle=gradient(ctx.createRadialGradient(440,210,60,440,220,520),"#1c0b0400",light<1?"#140804b8":"#1408048c","#0d0502f2");ctx.fillRect(0,0,W,H);
}
export const board=layer(W,H,g=>{
  g.fillStyle=gradient(g.createRadialGradient(340,210,20,440,220,620),"#5a3116","#34190c","#1a0c08");g.fillRect(0,0,W,H);
  const w=74*Math.sqrt(3);
  for(let j=0;j<6;j++)for(let i=0;i<9;i++)polygon(g,around(6,72,i*w+(j%2?w/2:0)-20,j*111-20),null,"#ffcf7a0d",3);
  grain(g,8,29);
},1.4);
