import { group,line,polygon,dot,box,label,arrow } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { night,glow } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const sky=night(W,H,{seed:14,stars:210});
export const dusk=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,330),"#1a2550","#54557f","#b8808a","#e9b98c");g.fillRect(0,0,W,H);
  const r=random(6),ridge=(base,high,seed,color)=>polygon(g,[[-5,H],...Array.from({length:62},(_,i)=>[i*15-5,base-high*(.5+.5*Math.sin(i*.19+seed))-r()*4]),[W+5,H]],color);
  ridge(290,66,1,"#5b5a7e");ridge(322,44,4,"#38446a");ridge(372,26,2,"#1d2f49");
  for(let i=0;i<34;i++){const x=i*27+r()*14,h=26+r()*30,y=372+r()*12;polygon(g,[[x-h*.24,y],[x,y-h],[x+h*.24,y]],"#152540");}
  grain(g,4,8);
},1.5);
export function pencil(ctx,x,s,opacity=1){
  group(ctx,{x,y:H,sx:s,opacity},()=>{
    const c=["#f7cf6b","#e3a63e","#b87a2a"];
    c.forEach((q,i)=>box(ctx,-24+i*16,-300,16.5,320,q));
    polygon(ctx,[[-24,-300],[0,-372],[24,-300],[16,-306],[8,-300],[0,-306],[-8,-300],[-16,-306]],"#f0d9b0");
    polygon(ctx,[[-7,-351],[0,-372],[7,-351]],"#2b3348");
  });
}
// Two eyes. Only one of them is open.
export function eyes(ctx,open){
  for(const i of [0,1]){
    const x=72+i*74,y=58;
    if(i===open){
      ctx.beginPath();ctx.moveTo(x-28,y);ctx.quadraticCurveTo(x,y-28,x+28,y);ctx.quadraticCurveTo(x,y+28,x-28,y);
      ctx.fillStyle="#fff6df";ctx.fill();dot(ctx,x,y,10.5,"#3b6f8c");dot(ctx,x,y,5,"#101a30");dot(ctx,x+3,y-4,2,"#ffffff");
    }else{ctx.beginPath();ctx.moveTo(x-28,y);ctx.quadraticCurveTo(x,y+19,x+28,y);ctx.lineWidth=5;ctx.lineCap="round";ctx.strokeStyle="#fff6df";ctx.stroke();}
  }
}
export function sun(ctx,x,y,r=22){glow(ctx,x,y,r*3.4);dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r),"#fffbe2","#ffd76a","#f3a531"));}
export function earth(ctx,x,y,r=13){
  dot(ctx,x,y,r+5,"#8fd0ff2b");dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x-r*.4,y-r*.4,1,x,y,r),"#b9e6ff","#3f8fce","#143a6e"));
  ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();for(const [a,b,q] of [[-.3,-.2,.42],[.45,.35,.36],[.1,-.75,.3]])dot(ctx,x+a*r,y+b*r,q*r,"#7dbb7ccc");ctx.restore();
}
export function star(ctx,x,y,r=9,o=1){group(ctx,{opacity:o},()=>{glow(ctx,x,y,r*4.5);for(const a of [0,Math.PI/2])group(ctx,{x,y,angle:a},()=>polygon(ctx,[[-r*2.2,0],[0,-r*.3],[r*2.2,0],[0,r*.3]],"#fff3c4"));dot(ctx,x,y,r*.55,"#ffffff");});}
export function coin(ctx,x,y,r){
  dot(ctx,x,y,r,gradient(ctx.createLinearGradient(x-r,y-r,x+r,y+r),"#ffe9a4","#d8a63e","#93681f"));
  dot(ctx,x,y,r*.7,gradient(ctx.createLinearGradient(x-r,y-r,x+r,y+r),"#f4f7f8","#b3bdc4","#7b8790"));
  label(ctx,"1",x,y+r*.05,{face:"Fraunces",size:r*1.05,color:"#4d5a63",weight:700});
}
export { group,line,polygon,dot,box,label,arrow,glow };
