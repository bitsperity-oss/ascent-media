import { streamBank } from "../material/stream-bank.js";
import { orbitFrame } from "../models/turn-orbit.js";
import { orbitTrail } from "../view/orbit-trail.js";
import { arrow,line,dot,label,box } from "../view/draw.js";
import { decimal } from "../view/plot.js";

const center=[410,268];
export const brookFrame=(orbit,t)=>orbitFrame(center,53,{zoom:Math.max(1,orbit.factor**t)});
export function brook(){
  const bank=streamBank();
  return function(ctx,orbit,t,{time=0,plain=false,axes=["x","y"],zoomLabel=true}={}){
    const frame=brookFrame(orbit,t),{screen,unit}=frame;
    const zoom=53/unit,step=10**Math.floor(Math.log10(zoom));
    const dx=unit*step*(zoom/step>5?5:zoom/step>2?2:1);
    if(plain){
      box(ctx,0,0,820,536,"#102d34");
      for(let i=-Math.floor(410/dx);i*dx<=410;i++)line(ctx,[[410+i*dx,0],[410+i*dx,536]],"#8cd7cb36",1.4);
      for(let i=-Math.floor(268/dx);i*dx<=268;i++)line(ctx,[[0,268+i*dx],[820,268+i*dx]],"#8cd7cb36",1.4);
    }else bank(ctx,time);
    const ink=plain?"#cfefdc":"#d6eed0b6";
    arrow(ctx,[113,268],[707,268],ink,1.8,10);
    arrow(ctx,[410,504],[410,27],ink,1.8,10);
    const caption={size:24,color:"#e5ffe0",weight:600,halo:"#102d34"};
    label(ctx,axes[0],677,243,caption);
    label(ctx,axes[1],438,26,caption);
    for(let j=-1;j<=1;j+=2){
      for(let k=1;k*dx<280;k++)line(ctx,[[410+j*k*dx,264],[410+j*k*dx,272]],ink,1.8);
      for(let k=1;k*dx<230;k++)line(ctx,[[406,268+j*k*dx],[414,268+j*k*dx]],ink,1.8);
    }
    const trail=orbitTrail(ctx,orbit,t,frame,{ornaments:!plain});
    if(zoomLabel){
      const size=decimal(dx/unit,4);
      box(ctx,21,467,182,50,"#0b292be8",12,"#fae2a543");
      label(ctx,"Schritt "+Math.floor(t),112,493,{size:25,color:"#ffe6a9",weight:600});
      box(ctx,608,467,191,50,"#0b292be8",12,"#fae2a543");
      label(ctx,"Teilung "+size,704,493,{size:23,color:"#cee9d6",max:174});
    }
    if(t===0&&orbit.radius>0){
      const q=screen(orbit.start);
      dot(ctx,...q,22,null,"#ffdf8697",1.7);
    }
    return trail;
  };
}
