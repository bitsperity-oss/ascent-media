import { contacts,diameter } from "../models/thales.js";
import { group,dot,line } from "./draw.js";
import { sweep,vertex,straight,measure } from "./construction.js";
import { rightMark } from "./angles.js";

// Draw the construction backwards from the two required incidences, then
// forwards from a compass trace. The same geometry drives every layer.
export function tangents(ctx,p,O,r,P,{axis=1,mid=1,helper=1,hits=[1,1],radii=hits,
    paths=hits,angles=paths,names=["M","P","H","T","U"],tool=true,fade=1}={}){
  const pair=contacts(O,r,P),d=diameter(O,P);
  if(pair.length!==2||P[1]!==O[1]||P[0]<O[0])throw new RangeError("Außenpunkt rechts auf Höhe der Mitte erwartet");
  dot(ctx,...O,r,p.soft+"60",p.ink,3.8);
  measure(ctx,p,O,P,"",{ink:p.ink,t:axis});
  group(ctx,{opacity:fade},()=>{
    sweep(ctx,p,d.O,d.r,helper,{color:p.other,tool});
    if(mid)group(ctx,{opacity:mid},()=>vertex(ctx,p,d.O,names[2],{offset:[21,26],halo:p.paper}));
  });
  for(const [i,t] of pair.entries()){
    if(radii[i])measure(ctx,p,O,t,"",{ink:p.ink,t:radii[i]});
    if(paths[i])straight(ctx,P,t,p.mark,{t:paths[i],width:4,dash:[],length:560,center:t});
    if(angles[i])group(ctx,{opacity:angles[i]},()=>rightMark(ctx,p,O,t,P,{size:23,weight:3}));
    if(hits[i])group(ctx,{opacity:hits[i]},()=>vertex(ctx,p,t,names[3+i],{offset:[-4,i?32:-32],ink:p.mark,r:7}));
  }
  vertex(ctx,p,O,names[0],{offset:[-23,20]});
  vertex(ctx,p,P,names[1],{offset:[31,0]});
}
