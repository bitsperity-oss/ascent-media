import { orbit } from "./solid.js";
import { peak } from "./pyramid.js";
import { squarePeak } from "../models/pyramids.js";
import { line,polygon,label,dot } from "./draw.js";
import { interpolate } from "../models/plane.js";
import { contacts } from "../models/thales.js";

// A pyramid and a circular cone of equal area on the same baseline.
// The shears are horizontal and may be independent. Interpolate every
// generatrix from the tip, including those on the far side of the cone.
export function comparePeaks(ctx,p,u,{dx=-.43,offset=.95,annotate=true,base=2,h=8/3}={}){
  const radius=base/Math.sqrt(Math.PI);
  const pitch=.39;
  const c=x=>orbit({center:[x,294],yaw:0,pitch,scale:87});
  const a=c(188),b=c(550);
  const shape=squarePeak(base,h,{x:dx});
  const ring=Array.from({length:96},(_,i)=>[radius*Math.cos(i*Math.PI/48),radius*Math.sin(i*Math.PI/48),0]);
  const top=[offset,0,h];
  const cut=ring.map(q=>interpolate(top,q,u));
  const y=b.project(cut[0])[1];
  line(ctx,[[13,y],[744,y]],p.mark,2.4,[6,7]);
  peak(ctx,p,shape,{ghost:true,camera:a,section:u});
  polygon(ctx,ring.map(b.project),p.soft,p.other,2.5);
  for(const [x,y] of contacts([0,0],radius,[offset,h/Math.tan(pitch)]))
    line(ctx,[b.project(top),b.project([x,y,0])],p.ink,2.6);
  for(const i of [24,72])line(ctx,[b.project(top),b.project(ring[i])],p.ink,2.1,i===24?[5,4]:[]);
  if(u>0)polygon(ctx,cut.map(b.project),p.mark+"58",p.mark,3.8);
  dot(ctx,...b.project(top),5.5,p.glow,p.ink,2);
  if(annotate)for(const x of [188,550])label(ctx,"G",x,372,{size:30,color:p.other});
  return {shape,radius,ring,cut,top};
}
