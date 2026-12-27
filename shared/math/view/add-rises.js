import { line,arrow,dot,label,group,polygon } from "./draw.js";
import { decimal } from "./plot.js";
import { mix } from "../core/numbers.js";

// The horizontal step is shared. Only vertical displacements add. Keep
// opposite rises on separate lanes, with a guide at the join.
export function addRises(ctx,p,[a,b],{names=["u","v","u + v"],scale=49,unit=127,
  baseline=270,join=1,show=1}={}){
  if(!a.dx||a.dx!==b.dx)throw RangeError("Zwei Dreiecke mit genau demselben Schritt verwenden");
  const rises=[a.dy,b.dy,a.dy+b.dy],ink=[p.mark,p.other,p.ink];
  const d=a.dx*unit,at=j=>59+235*j+Math.max(0,-d);
  function paint(x,y,h,color){
    if(Math.abs(h)>1)arrow(ctx,[x,y],[x,y-h],color,5,Math.min(12,Math.abs(h)*.45));
    else dot(ctx,x,y,4,color);
  }
  for(const [j,dy] of rises.entries()){
    const x=at(j),y=baseline,z=x+d,v=y-dy*scale;
    group(ctx,{opacity:j===2?show:1},()=>{
      const color=ink[j];
      label(ctx,names[j],141+235*j,31,{size:31,color,max:200,face:"Fraunces"});
      polygon(ctx,[[x,y],[z,y],[z,v]],color+"15");
      line(ctx,[[x,y],[z,v]],color,3.8);
      arrow(ctx,[x,y],[z,y],p.ink,2.7,9);
      paint(z,y,scale*dy,color);
      label(ctx,"h = "+decimal(a.dx),x+d/2,y+(dy<0?-26:26),{size:22,color:p.ink});
      label(ctx,"Δ = "+decimal(dy),141+235*j,366,{size:28,color,max:215});
    });
  }
  if(!join)return;
  const x=at(2)+d,y=baseline,cut=y-scale*a.dy;
  for(let i=0;i<2;i++){
    const u=mix(at(i)+d,x+26+i*19,join),v=mix(y,i?cut:y,join);
    paint(u,v,scale*rises[i],ink[i]);
  }
  group(ctx,{opacity:join},()=>{
    for(const v of [y,cut,cut-scale*b.dy])line(ctx,[[x+2,v],[x+52,v]],p.ink+"a1",1.9,[3,4]);
  });
}
