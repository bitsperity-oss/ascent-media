import { group,line,dot } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { wood } from "../../shared/math/material/wood.js";
import { grain } from "../../shared/math/material/fibre.js";
import { mountainAir } from "../../shared/math/material/valley.js";
import { random } from "../../shared/math/core/numbers.js";

export const W=880,H=463,FLOOR=372;
export const room=layer(W,H,g=>{
  g.save();g.beginPath();g.rect(0,0,W,H);g.clip();mountainAir(g,1240,H,"night",61);g.restore();
  g.fillStyle="#0914298c";g.fillRect(0,0,W,H);
  dot(g,440,300,430,gradient(g.createRadialGradient(440,300,10,440,300,430),"#ffb45c47","#ffb45c00"));
  g.save();g.translate(0,300);g.beginPath();g.rect(0,0,W,170);g.clip();wood(g,W,170,93);
  g.fillStyle=gradient(g.createRadialGradient(440,40,30,440,70,560),"#4a260a26","#120a08d9");g.fillRect(0,0,W,170);g.restore();
  line(g,[[0,300],[W,300]],"#ffdca080",2);grain(g,8,14);
},1.5);
export const cloth=layer(W,H,g=>{
  g.fillStyle=gradient(g.createRadialGradient(420,210,40,440,231,600),"#1f4650","#122b38","#0a1822");g.fillRect(0,0,W,H);
  const r=random(9);for(let i=0;i<900;i++){const x=r()*W,y=r()*H;line(g,[[x,y],[x+7,y]],i%2?"#ffffff08":"#00000014",1);}
},1.4);
// Upside down, 150 wide and 168 high at full size. The origin is the rim on the table.
const body=layer(170,190,g=>{
  g.translate(85,178);
  g.beginPath();g.moveTo(-75,0);g.lineTo(-56,-160);g.quadraticCurveTo(-54,-170,-44,-170);g.lineTo(44,-170);g.quadraticCurveTo(54,-170,56,-160);g.lineTo(75,0);g.quadraticCurveTo(0,16,-75,0);g.closePath();
  g.save();g.clip();g.save();g.translate(-85,-178);wood(g,170,190,277);g.restore();
  g.fillStyle=gradient(g.createLinearGradient(-75,0,75,0),"#3a1a08b3","#ffd79a4d","#7a3b1500","#240f05c7");g.fillRect(-85,-178,170,196);
  for(const [y,c] of [[-138,"#2a1208a6"],[-134,"#ffdca066"],[-30,"#2a1208a6"],[-26,"#ffdca066"]])line(g,[[-80,y],[0,y+7],[80,y]],c,3);
  g.restore();g.lineWidth=2;g.strokeStyle="#2c1509";g.stroke();
},2);
export function pebble(ctx,x,y,r,glow=1){
  if(glow)dot(ctx,x,y,r*2.8,gradient(ctx.createRadialGradient(x,y,r*.6,x,y,r*2.8),"#ffe08a73","#ffe08a00"));
  group(ctx,{x,y,sx:r},()=>{
    ellipse(ctx,.05,.62,1.05,.34);ctx.fillStyle="#1206038c";ctx.fill();
    ellipse(ctx,0,0,1.08,.84,-.12);ctx.fillStyle=gradient(ctx.createRadialGradient(-.4,-.4,.05,0,0,1.15),"#fffbe0","#ffd05c","#c9812a","#7a4413");ctx.fill();
    ellipse(ctx,-.36,-.32,.26,.13,-.4);ctx.fillStyle="#ffffffb3";ctx.fill();
  });
}
export function cup(ctx,x,y,s,{lift=0,see=1,gold=false,chosen=0,dim=1}={}){
  group(ctx,{x,y,sx:s,opacity:dim},()=>{
    ellipse(ctx,0,2,82*(1-.12*lift),15*(1-.12*lift));ctx.fillStyle=lift>.02?"#0a040273":"#0a0402a6";ctx.fill();
    if(chosen>0)group(ctx,{opacity:chosen},()=>{ellipse(ctx,0,3,98,23);ctx.lineWidth=7;ctx.strokeStyle="#9fe0dc";ctx.stroke();});
    if(gold&&(lift>.02||see<1))pebble(ctx,0,-22,24);
    group(ctx,{y:-lift*150,x:lift*16,angle:lift*.16,opacity:see},()=>ctx.drawImage(body,-85,-178,170,190));
  });
}
