import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const board=ground(W,H);
// Light comes from the left along the x axis and meets the rim at angle a.
export const hit=a=>[Math.cos(a),Math.sin(a)];
export const back=a=>[-Math.cos(2*a),-Math.sin(2*a)];
export const touch=a=>{const [x,y]=hit(a),[u,v]=back(a),d=Math.cos(a)/2;return [x+u*d,y+v*d];};
export const angles=n=>Array.from({length:n},(_,i)=>Math.asin(-.985+1.97*i/(n-1)));
export const light=layer(520,520,g=>{
  g.translate(260,260);g.beginPath();g.arc(0,0,250,0,7);g.clip();g.globalCompositeOperation="lighter";
  for(const a of angles(620)){const [x,y]=hit(a),[u,v]=back(a);g.beginPath();g.moveTo(x*250,y*250);g.lineTo((x+2*u)*250,(y+2*v)*250);g.lineWidth=1.5;g.strokeStyle="rgba(255,196,96,.05)";g.stroke();}
},1.5);
const table=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,W,H),"#d9a878","#b97d4f","#8a5534");g.fillRect(0,0,W,H);
  for(let i=0;i<34;i++){const y=i*15-20;line(g,Array.from({length:23},(_,k)=>[k*42,y+6*Math.sin(k*.5+i*1.7)+k*1.5]),i%3?"#7d4c2c22":"#7d4c2c44",i%4?2:4);}
  g.fillStyle=gradient(g.createLinearGradient(0,0,W,0),"#fff0c066","#fff0c000");g.fillRect(0,0,W,H);grain(g,8,5);
},1.5);
export function mug(ctx,x,y,r,{shine=1,flat=.82,wood=true}={}){
  if(wood)ctx.drawImage(table,0,0,W,H);
  group(ctx,{x,y,sx:1,sy:flat},()=>{
    dot(ctx,r*.18,r*.2,r*1.55,"#3a1f1040");dot(ctx,0,0,r*1.5,gradient(ctx.createRadialGradient(-r*.5,-r*.4,r*.2,0,0,r*1.5),"#ffffff","#e9eef0","#b8c6cc"));ctx.beginPath();ctx.arc(0,0,r*1.36,0,7);ctx.lineWidth=2.5;ctx.strokeStyle="#9fb0b855";ctx.stroke();
    line(ctx,[[r*.75,r*.72],[r*1.22,r*1.05]],"#c9d6da",r*.24);line(ctx,[[r*.78,r*.7],[r*1.2,r*1]],"#f6fafb",r*.12);
    dot(ctx,0,0,r*1.13,gradient(ctx.createLinearGradient(-r,-r,r,r),"#ffffff","#dfe7ea","#aebdc4"));
    dot(ctx,0,0,r*1.02,gradient(ctx.createLinearGradient(-r,0,r,0),"#6d4326","#8f5a30","#a56a38"));
    group(ctx,{opacity:shine},()=>{ctx.save();ctx.globalCompositeOperation="lighter";ctx.drawImage(light,-r*1.04,-r*1.04,r*2.08,r*2.08);ctx.restore();});
  });
}
export { group,line,polygon,dot,box,label,glow };
