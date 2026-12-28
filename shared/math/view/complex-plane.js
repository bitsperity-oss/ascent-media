import { orbitFrame } from "../models/turn-orbit.js";
import { polar as polarPoint } from "../models/rotation.js";
import { arrow,group,line,dot,label,polygon } from "./draw.js";
import { haloLabel } from "./halo.js";
import { decimal } from "./plot.js";
import { mix } from "../core/numbers.js";

const point=z=>Array.isArray(z)?z:z.point;

// Every length, radius, angle, pointer hit and snapped lattice point uses
// the same right-handed mathematical frame. Only screen y is inverted.
export function complexPlane({center=[380,200],unit=48,rx=5,ry=3.5,span=3,parts=1}={}){
  const grid=orbitFrame(center,unit,{span,parts}),[x,y]=center;
  const at=z=>grid.screen(point(z));
  const polar=(r,a)=>at(polarPoint(r,a));
  function axes(ctx,p,{numbers=true,tick=1,names=["Re","Im"],vertical=1,gridLines=true,
    size=23,zero=false,xNameAtStart=false}={}){
    const l=x-rx*unit,r=x+rx*unit,t=y-ry*unit,b=y+ry*unit;
    if(!(Number.isFinite(tick)&&tick>0&&Math.max(rx,ry)/tick<200))throw RangeError("Teilung prüfen");
    // Moving vectors may pass any interior tick. Keep grid values on
    // short continuations at its left and lower edge in those shots.
    const outer=numbers==="outer";
    const count=Math.floor(rx/tick),rows=Math.floor(ry/tick);
    group(ctx,{opacity:vertical},()=>{
      if(gridLines){
        for(let i=-count;i<=count;i++)line(ctx,[[x+i*tick*unit,t],[x+i*tick*unit,b]],p.grid,1.3);
        for(let j=-rows;j<=rows;j++)line(ctx,[[l,y+j*tick*unit],[r,y+j*tick*unit]],p.grid,1.3);
      }
      arrow(ctx,[x,b+6],[x,t-10],p.ink,1.8,11);
      for(let j=-rows;j<=rows;j++)if(j){
        const s=y-j*tick*unit;
        line(ctx,[[x-5,s],[x+5,s]],p.ink,1.9);
        if(outer)line(ctx,[[l-4,s],[l,s]],p.ink,1.8);
        if(numbers)label(ctx,decimal(j*tick),(outer?l:x)-11,s,{color:p.ink,size,align:"right"});
      }
      label(ctx,names[1],x+15,t-2,{size:size+1,color:p.ink,align:"left"});
    });
    arrow(ctx,[l-6,y],[r+12,y],p.ink,1.8,11);
    for(let i=-count;i<=count;i++)if(i){
      const s=x+i*tick*unit;
      line(ctx,[[s,y-5],[s,y+5]],p.ink,1.9);
      if(outer)line(ctx,[[s,b],[s,b+4]],p.ink,1.8);
      if(numbers)label(ctx,decimal(i*tick),s,outer?b+size*.83:y+size*.9,{color:p.ink,size});
    }
    label(ctx,names[0],xNameAtStart?l-9:r+16,y-20,{size:size+1,color:p.ink,align:xNameAtStart?"right":"left"});
    if(zero)label(ctx,"0",x-12,y+size*.9,{color:p.ink,size,align:"right"});
  }
  function vector(ctx,p,z,{from=[0,0],ink=p.mark,width=5,head=16,t=1,dash=[]}={}){
    const a=at(from),b=at(z);
    arrow(ctx,a,[mix(a[0],b[0],t),mix(a[1],b[1],t)],ink,width,head,dash);
  }
  function mark(ctx,p,z,{name="",ink=p.mark,offset=[17,-20],r=7,size=25,ring=false}={}){
    const [u,v]=at(z);
    if(ring)dot(ctx,u,v,r+7,null,ink,2.4);
    dot(ctx,u,v,r,ink,p.paper,2.3);
    if(name)haloLabel(ctx,p,name,u+offset[0],v+offset[1],{size,color:ink});
  }
  function drop(ctx,p,z,{ink=p.other,dash=[6,6]}={}){
    const [u,v]=at(z);
    line(ctx,[[u,y],[u,v],[x,v]],ink,2.2,dash);
  }
  function turn(ctx,p,r,from,sweep,{ink=p.other,t=1,fill=.13,title="",extra=.48,
    width=3,head=11,size=24}={}){
    if(!t||!sweep)return;
    const a=sweep*t;
    const n=Math.max(2,Math.ceil(Math.abs(a)*26));
    const pts=Array.from({length:n+1},(_,i)=>polar(r,from+a*i/n));
    group(ctx,{opacity:fill},()=>polygon(ctx,[center,...pts],ink));
    line(ctx,pts,ink,width);
    if(head){
      const j=Math.min(n,Math.max(1,Math.ceil(head*2*n/(r*unit*Math.abs(a)))));
      arrow(ctx,pts[n-j],pts[n],ink,.85,head);
    }
    if(title)haloLabel(ctx,p,title,...polar(r+extra,from+a/2),{size,color:ink});
  }
  return {...grid,at,polar,axes,vector,mark,drop,turn,center};
}
