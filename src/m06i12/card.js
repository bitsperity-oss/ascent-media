import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { wood } from "../../shared/math/material/wood.js";
import { grain } from "../../shared/math/material/fibre.js";
import { ring,strips,LONG,HALF,PITCH,RIM } from "./ring.js";

export const W=880,H=463;
export const desk=layer(W,H,g=>{wood(g,W,H,415);g.fillStyle=gradient(g.createRadialGradient(440,200,60,440,231,600),"#173a4070","#0b1f2ae0");g.fillRect(0,0,W,H);grain(g,8,17);},1.5);
export const room=layer(W,H,g=>{g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#1c3c4c","#2a5560","#1b3a40");g.fillRect(0,0,W,H);g.fillStyle=gradient(g.createLinearGradient(0,372,0,H),"#7a5230","#4a301d");g.fillRect(0,372,W,H-372);for(let i=0;i<12;i++)line(g,[[i*88-60,H],[180+i*48,372]],"#2d1b1066",2);grain(g,8,23);},1.5);
const mix3=(a,b,u)=>a.map((v,i)=>Math.round(v+(b[i]-v)*u));
const stops=[[232,103,79],[246,178,84],[142,204,176],[58,140,158]];
export const tint=u=>{const q=Math.min(2.999,Math.max(0,u*3)),i=Math.floor(q);return "rgb("+mix3(stops[i],stops[i+1],q-i).join(",")+")";};
const colors=ctx=>{const g=ctx.createLinearGradient(-LONG/2,0,LONG/2,0);for(let i=0;i<=6;i++)g.addColorStop(i/6,tint(i/6));return g;};
// One half of the card between the fold and the long edge. side -1 lies above the fold.
export function half(ctx,side){
  ctx.fillStyle=colors(ctx);ctx.fillRect(-LONG/2,side<0?-HALF:0,LONG,HALF);
  ctx.fillStyle="#ffffff24";ctx.fillRect(-LONG/2,side<0?-HALF:HALF-3,LONG,3);
}
export function cutLines(ctx,side,count){
  for(let k=1;k<strips&&k<=count;k++){
    const x=-LONG/2+k*PITCH,u=Math.min(1,count-k+1),odd=k%2===1,from=odd?0:HALF,to=odd?HALF-RIM:RIM;
    line(ctx,[[x,side*from],[x,side*(from+(to-from)*u)]],"#0d2530",.9);
  }
}
export function slit(ctx,u){line(ctx,[[-LONG/2+PITCH,0],[-LONG/2+PITCH+(LONG-2*PITCH)*u,0]],"#0d2530",1);}
export function open(ctx,u){
  const pts=ring(u);
  ctx.save();ctx.lineJoin="miter";ctx.lineCap="butt";
  for(const side of [-1,1])for(let i=0;i<strips;i++){
    const part=pts.slice(i*2,i*2+3).map(([x,y])=>[x,y*side]);
    ctx.beginPath();ctx.moveTo(...part[0]);for(const p of part.slice(1))ctx.lineTo(...p);ctx.lineWidth=PITCH-.9;ctx.lineCap="round";ctx.strokeStyle=tint(i/(strips-1));ctx.stroke();
  }
  ctx.restore();
}
// Front view of the hoop as it hangs around a person.
export function hoop(ctx,x,y,rx,ry,front){
  ctx.save();ctx.lineWidth=9;ctx.lineCap="round";
  for(let i=0;i<40;i++){const a=(front?0:Math.PI)+Math.PI*i/40,b=a+Math.PI/40+.02;ctx.beginPath();for(const q of [a,(a+b)/2,b])ctx.lineTo(x+rx*Math.cos(q),y+ry*Math.sin(q)+(i%2?2.5:-2.5));ctx.strokeStyle=tint(front?1-i/39:i/39);ctx.stroke();}
  ctx.restore();
}
export function child(ctx,x,ground){
  group(ctx,{x,y:ground},()=>{
    ellipse(ctx,0,2,74,11);ctx.fillStyle="#1a0f0a66";ctx.fill();
    for(const s of [-1,1]){
      line(ctx,[[s*17,-150],[s*19,-12]],"#2f5b8c",30);box(ctx,s*19-(s<0?24:14),-14,38,16,"#f0ead8",7);
      line(ctx,[[s*34,-246],[s*56,-300],[s*50,-352]],"#e8b48c",17);line(ctx,[[s*30,-248],[s*50,-286]],"#f3c14b",24);
      dot(ctx,s*50,-358,11,"#e8b48c");
    }
    box(ctx,-38,-262,76,124,"#f3c14b",20);box(ctx,-10,-280,20,26,"#dba47d");
    dot(ctx,0,-312,35,"#5a3423");for(const s of [-1,1])dot(ctx,s*33,-296,13,"#5a3423");
    dot(ctx,0,-306,29,"#efbd96");polygon(ctx,[[-30,-312],[-20,-340],[6,-344],[28,-330],[30,-312],[8,-326],[-12,-322]],"#5a3423");
    for(const s of [-1,1])dot(ctx,s*10,-304,3.4,"#33211a");
    ctx.beginPath();ctx.arc(0,-298,10,.25,Math.PI-.25);ctx.lineWidth=3;ctx.strokeStyle="#9c4a38";ctx.stroke();
  });
}
export { group,line,box,label,dot,LONG,HALF };
