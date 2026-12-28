import { group,dot } from "./draw.js";
import { gradient,layer } from "./surface.js";
import { grain } from "../material/fibre.js";
import { random } from "../core/numbers.js";

// Quiet dark grounds for films, and one soft light. A ground is painted once.
export const night=(width,height,{stars=170,seed=5,colors=["#0a1128","#141f42","#0b1530"]}={})=>layer(width,height,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,width*.4,height),...colors);g.fillRect(0,0,width,height);
  const r=random(seed);
  for(let i=0;i<stars;i++)dot(g,r()*width,r()*height,.5+r()**3*1.5,i%6?"#dfe8ff8c":"#fff2d0d9");
  grain(g,seed,5);
},1.5);
export const board=(width,height)=>layer(width,height,g=>{
  g.fillStyle=gradient(g.createRadialGradient(width*.5,height*.4,40,width*.5,height*.5,width*.7),"#24423f","#142b2c","#0a1719");g.fillRect(0,0,width,height);
  grain(g,9,30);
},1.4);
export const glow=(ctx,x,y,r,opacity=1,rgb="255,214,120")=>group(ctx,{opacity},()=>dot(ctx,x,y,r,
  gradient(ctx.createRadialGradient(x,y,r*.05,x,y,r),`rgba(${rgb},.75)`,`rgba(${rgb},.22)`,`rgba(${rgb},0)`)));
// A quiet Earth, turned by an angle.
export function planet(ctx,x,y,r,turn=0){
  dot(ctx,x,y,r*1.13,gradient(ctx.createRadialGradient(x,y,r*.96,x,y,r*1.13),"rgba(143,208,255,.42)","rgba(143,208,255,0)"));
  ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();
  dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x-r*.4,y-r*.45,r*.05,x,y,r),"#7fc4ee","#2f78b8","#123a6b"));
  const q=random(31);
  for(const [lon,lat] of [[-.55,.62],[-.15,-.35],[.75,.5],[1.5,-.5],[2.2,.55],[3,-.1],[3.8,.7],[4.6,-.45],[5.2,.3]]){for(let i=0;i<34;i++){
    const a=lon+turn+(q()-.5)*.85,b=lat+(q()-.5)*.75,z=Math.cos(b)*Math.cos(a),s=r*(.05+q()*.075);if(z<=0)continue;
    ctx.beginPath();ctx.ellipse(x+r*Math.cos(b)*Math.sin(a),y-r*Math.sin(b),Math.max(.1,s*z),s,0,0,7);ctx.fillStyle=i%3?"#74b37a":"#93c285";ctx.fill();
  }}
  dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x-r*.45,y-r*.5,r*.3,x-r*.2,y-r*.2,r*1.25),"rgba(4,12,34,0)","rgba(4,12,34,.12)","rgba(4,12,34,.82)"));
  ctx.restore();
}
