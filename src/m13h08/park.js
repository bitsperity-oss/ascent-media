import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,ellipse,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { night,glow } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const sky=night(W,H,{seed:23,stars:90});
export const TREE=[440,250];
export const spot=([x,y])=>[TREE[0]+x*318,TREE[1]+y*152];
export const meadow=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#8fbf7c","#6fa765","#4f8a58");g.fillRect(0,0,W,H);
  const r=random(17);for(let i=0;i<900;i++){const x=r()*W,y=r()*H;line(g,[[x,y],[x+r()*4-2,y-4-r()*6]],i%3?"#4b875233":"#d5e9a455",1.4);}
  for(let i=0;i<70;i++)dot(g,r()*W,r()*H,1.6+r()*1.6,["#fff6d5","#f6c667","#e9a0b5"][i%3]);
  ellipse(g,...TREE,318,152);g.strokeStyle="#e7d5a366";g.lineWidth=26;g.stroke();grain(g,17,10);
},1.5);
const leaves=(()=>{const r=random(88);return Array.from({length:150},()=>{const a=r()*7,q=Math.sqrt(r());return [Math.cos(a)*q*92,-150+Math.sin(a)*q*72,9+r()*15,r()];}).sort((a,b)=>b[1]-a[1]);})();
export function tree(ctx,t=0){group(ctx,{x:TREE[0],y:TREE[1]},()=>{
  ellipse(ctx,12,4,88,26);ctx.fillStyle="#2f5f4433";ctx.fill();
  polygon(ctx,[[-22,8],[-11,-28],[-13,-104],[13,-104],[11,-28],[26,8],[8,4],[0,10],[-9,4]],gradient(ctx.createLinearGradient(-20,0,20,0),"#8a5a3a","#5f3b27"));
  for(const [x,y,s,k] of leaves)dot(ctx,x+Math.sin(t*.8+y*.05)*1.6,y,s,["#3f7d4b","#4d9156","#66a865","#82bd72"][Math.floor((k*.5+(-y-78)/150*.5)*3.99)]??"#4d9156");
});}
export function walker(ctx,[x,y],dir,t){group(ctx,{x,y,sx:dir<0?-1.25:1.25,sy:1.25},()=>{
  ellipse(ctx,0,2,17,5);ctx.fillStyle="#24503a55";ctx.fill();const s=Math.sin(t*5)*8;
  line(ctx,[[0,-26],[s,0]],"#2f4566",6.5);line(ctx,[[0,-26],[-s,0]],"#3b5680",6.5);
  line(ctx,[[0,-52],[0,-28]],"#e0693f",15);line(ctx,[[0,-50],[11,-36],[17,-40]],"#c9572f",5.5);
  dot(ctx,1,-68,9.5,"#eab98f");ctx.beginPath();ctx.arc(0,-70,10.5,Math.PI*.85,Math.PI*1.95);ctx.closePath();ctx.fillStyle="#5a3825";ctx.fill();
});}
export const hand=([x,y],dir)=>[x+(dir<0?-21:21),y-50];
export function hound(ctx,[x,y],dir,t){group(ctx,{x,y,sx:dir<0?-1.2:1.2,sy:1.2},()=>{
  ellipse(ctx,0,2,22,5);ctx.fillStyle="#24503a55";ctx.fill();const s=Math.sin(t*9)*5;
  for(const [a,b] of [[-13,s],[-9,-s],[10,-s],[14,s]])line(ctx,[[a,-13],[a+b,0]],"#a86b34",4.5);
  line(ctx,[[-17,-20],[-27,-31+Math.sin(t*12)*4]],"#d08c48",5);
  ellipse(ctx,0,-18,20,10);ctx.fillStyle="#d08c48";ctx.fill();line(ctx,[[14,-22],[20,-30]],"#d08c48",10);
  dot(ctx,23,-33,9,"#d99a57");ellipse(ctx,32,-30,7,4.5);ctx.fillStyle="#e8b67c";ctx.fill();dot(ctx,38,-31,2.4,"#33261f");dot(ctx,25,-35,1.8,"#33261f");
  polygon(ctx,[[17,-40],[21,-41],[19,-26],[13,-27]],"#8f5727");line(ctx,[[14,-28],[20,-24]],"#c8364a",4);
});}
export { group,line,polygon,dot,box,label,glow };

// Complex numbers as pairs.
export const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
export const cube=z=>mul(z,mul(z,z));
export const REST=[1.1,.9];
export const rest=([a,b])=>[-1.2*a+REST[0],-1.2*b+REST[1]];
export const p=z=>{const a=cube(z),b=rest(z);return [a[0]+b[0],a[1]+b[1]];};
export const on=(R,a)=>[R*Math.cos(a),R*Math.sin(a)];
export const roots=[[.41509165,.73537252],[1.02169759,-.55392704],[-1.43678924,-.18144549]];
export const turns=R=>roots.filter(z=>Math.hypot(...z)<R).length;
// All roots at once (Durand and Kerner), for a polynomial of degree 100 with random coefficients.
export const hundred=(()=>{
  const n=100,r=random(2024),c=Array.from({length:n},()=>[r()*2-1,r()*2-1]);
  let z=Array.from({length:n},(_,i)=>on(1+.02*(i%3),2*Math.PI*i/n+.1));
  for(let k=0;k<60;k++)z=z.map((x,i)=>{
    let v=[1,0];for(let j=0;j<n;j++){v=mul(v,x);v=[v[0]+c[j][0],v[1]+c[j][1]];}
    let q=[1,0];for(let j=0;j<n;j++)if(j!==i)q=mul(q,[x[0]-z[j][0],x[1]-z[j][1]]);
    const d=q[0]**2+q[1]**2,w=mul(v,[q[0]/d,-q[1]/d]);return [x[0]-w[0],x[1]-w[1]];
  });
  return z.sort((a,b)=>Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]));
})();
