import { random,mix } from "../core/numbers.js";
import { stalk } from "../models/stalk.js";
import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { mountainAir } from "./valley.js";
import { grain } from "./fibre.js";

function plume(seed,dark,light){
  return layer(80,144,ctx=>{
    const rng=random(seed);
    line(ctx,[[40,144],[40,20]],dark,3);
    for(let i=0;i<32;i++){
      const side=i%2?-1:1,t=i/32,w=4+Math.sin(Math.PI*(.17+.8*t))*14;
      const x=40+side*(.4+rng()*.58)*w,y=131-100*t-rng()*3;
      line(ctx,[[40,y],[x,y-13],[x+side*(4+rng()*6),y-23-rng()*8]],i%4?light:dark,1.3);
      ellipse(ctx,(x+40)/2,y-8,3.8,11,side*.54);
      ctx.fillStyle=i%3?light:dark;ctx.fill();
      line(ctx,[[40,y],[x,y-16]],"#fff2d6a5",1.3);
    }
  },1.65);
}

// A single plant ID links the moving head, straightened measurement,
// sorted rank and subsequent class. The length belongs to the centreline.
export function windGrass(values,{seed=773}={}){
  const rng=random(seed);
  const heads=[["#754322","#f4a54d"],["#8b4c29","#ffda76"],["#51502b","#d9cf78"],
    ["#532e28","#f8b280"],["#613d23","#fff0aa"]].map(([a,b],i)=>plume(seed+i,a,b));
  const order=values.map((_,i)=>i).sort((a,b)=>values[a]-values[b]||a-b);
  const ranks=Array(values.length);order.forEach((v,i)=>ranks[v]=i);
  const entries=values.map((v,i)=>({i,length:v,x:rng()*860-50,y:286+175*rng(),depth:rng(),
    lean:rng()*.37-.22,phase:rng()*6.28,head:heads[i%heads.length],shade:rng()})).sort((a,b)=>a.y-b.y);
  const field=layer(760,400,ctx=>{
    mountainAir(ctx,760,315,"autumn",157);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,164,0,400),"#f1bc64","#b08336","#666730","#213e30");
    ctx.beginPath();ctx.moveTo(-2,203);ctx.bezierCurveTo(263,224,471,145,762,187);
    ctx.lineTo(762,402);ctx.lineTo(-2,402);ctx.fill();
    for(let i=0;i<1750;i++){
      const x=rng()*760,y=228+rng()*185-27*Math.sin(x/293),r=(y-153)*.36*rng();
      line(ctx,[[x,y],[x+12,y-r*.6],[x+23,y-r]],i%2?"#ffd9826f":"#3e381d4f",.7+rng()*2.2);
    }
    const glow=ctx.createRadialGradient(595,104,28,596,105,192);
    ctx.fillStyle=gradient(glow,"#ffeca47f","#f9bf753b","#edab5900");
    ctx.fillRect(0,0,760,400);
    grain(ctx,9,seed);
  },1.8);
  const at=i=>56+648*(i+.5)/values.length;
  function paint(ctx,p,time,{straight=0,sort=0,opacity=1,fade=straight,unit=5.75,base=339}={}){
    group(ctx,{opacity:1-fade},()=>ctx.drawImage(field,0,0,760,400));
    const tips=Array(values.length);
    for(const row of entries){
      const {i,x,y,length:v,lean,phase,head,depth:d}=row;
      const L=v*mix(2.4+3.7*(y-286)/175+1.29*d,unit,straight);
      const wind=.24+.37*Math.sin(time*1.72-x/165)+.13*Math.sin(time*3.13-x/88+phase);
      const baseX=mix(x,mix(at(i),at(ranks[i]),sort),straight),baseY=mix(y,base,straight);
      const grass=stalk(baseX,baseY,L,lean*(1-straight),wind*(1-straight));
      const points=grass.points;
      tips[i]=grass.tip;
      group(ctx,{opacity},()=>{
        const color=row.shade>.67?"#374c29":row.shade>.37?"#77602c":"#60361f";
        line(ctx,points,color,mix(1.3+1.23*d,2.1,straight));
        if(straight<1){
          const j=3+i%4;
          group(ctx,{x:points[j][0],y:points[j][1],angle:grass.tangent[j],sx:(i%2?1:-1)*L/200*(1-straight),sy:L/200},()=>{
            ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(17,-48,66,-50);
            ctx.quadraticCurveTo(21,-41,0,0);ctx.fillStyle=color;ctx.fill();
          });
        }
        group(ctx,{x:grass.tip[0],y:grass.tip[1],angle:grass.angle,sx:L/630*(1-.7*straight),sy:L/713},
          ()=>ctx.drawImage(head,-40,0,80,144));
        if(straight)dot(ctx,...grass.tip,2.2,p.mark);
      });
    }
    return tips;
  }
  return {paint,order,ranks,at};
}
