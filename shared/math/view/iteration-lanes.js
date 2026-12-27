import { mix } from "../core/numbers.js";
import { fixed } from "../models/roots.js";
import { rational } from "../models/triple.js";
import { box,line,label,dot,group,polygon } from "./draw.js";
import { haloLabel } from "./halo.js";

// Both estimates use the same x-axis. Moving markers interpolate only
// the picture. Numeric readouts refer exclusively to complete steps.
export function iterationLanes(ctx,p,rows,{i=0,t=0,root,bounds=false,places=7}={}){
  if(!(rows[i]&&t>=0&&t<=1&&(!t||rows[i+1])))throw RangeError("Schritt prüfen");
  const a=rows[i],b=t?rows[i+1]:a;
  const left=rows[0].lo.number(),right=rows[0].hi.number();
  if(!(left<right))throw RangeError("Vergleich ohne Anfangsbreite");
  const x=v=>66+628*(v-left)/(right-left);
  const u=x(root),text=t===1?String(i+1):t?i+" → "+(i+1):String(i);
  label(ctx,"Schritt "+text,380,34,{face:"Fraunces",size:32,color:p.ink});
  line(ctx,[[u,64],[u,359]],p.ink+"a1",2.4,[7,6]);
  haloLabel(ctx,p,"ξ",u,373,{size:25});
  for(const [j,y] of [146,303].entries()){
    const color=j?p.mark:p.other;
    const get=row=>j?[row.h.x,row.h.lo,row.h.hi]:[row.mid,row.lo,row.hi];
    const A=get(a),B=get(b);
    const [est,l,r]=A.map((v,k)=>x(mix(v.number(),B[k].number(),t)));
    label(ctx,j?"Newton":"Halbierung",65,y-56,{size:29,color,align:"left",weight:600});
    group(ctx,{opacity:t>.5?2*t-1:1-2*t},()=>{
      const q=(t>.5?B:A)[0],text=fixed(q,places),same=rational(text).equals(q);
      label(ctx,(same?"= ":"≈ ")+text,694,y-56,{size:28,color,align:"right"});
    });
    line(ctx,[[66,y],[694,y]],p.ink+"7d",2.6);
    for(let k=0;k<=10;k++)line(ctx,[[66+62.8*k,y-5],[66+62.8*k,y+6]],p.ink+"8f",1.9);
    for(const [z,v] of [[66,left],[694,right]])label(ctx,String(v).replace(".",","),z,y+31,{color:p.ink,size:23});
    if(!j||bounds){
      if(r>l)box(ctx,l,y-11,r-l,22,color+"35",4);
      line(ctx,[[l,y],[r,y]],color,5.4);
      for(const z of [l,r])line(ctx,[[z,y-16],[z,y+16]],color,3.8);
    }
    if(!j)dot(ctx,est,y,9,color,p.paper,2.4);
    else polygon(ctx,[[est,y-12],[est+12,y],[est,y+12],[est-12,y]],color,p.paper,2.4);
  }
}
