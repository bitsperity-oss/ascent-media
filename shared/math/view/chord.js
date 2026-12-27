import { polar,rad } from "../models/geometry.js";
import { dot,line,label,group } from "./draw.js";
import { arc } from "./geometry.js";
import { wedge } from "./angles.js";

export function sightLines(ctx,p,model,{central=true,measure=true,ghosts=[],labels=true}={}){
  const {A,B,C,O,r,start,angle,endpoint,nearest}=model;
  dot(ctx,...O,r,null,p.ink,2.1);
  arc(ctx,O,r,-rad(start),-rad(start+angle),p.mark,6);
  line(ctx,[A,B],p.mark,2.8);
  if(central){
    line(ctx,[A,O,B],p.ink,2.1,[7,6]);
    wedge(ctx,p,A,O,B,{ink:p.mark,r:r*.26});
    dot(ctx,...O,4,p.ink);
  }
  for(const c of ghosts)group(ctx,{opacity:.35},()=>{
    line(ctx,[A,c,B],p.other,2.4,[4,4]);
    dot(ctx,...c,6,p.other);
  });
  if(!endpoint){
    line(ctx,[A,C,B],p.other,4);
    if(measure)wedge(ctx,p,A,C,B,{ink:p.other,r:Math.min(52,nearest*.64),weight:4,fill:.23});
    dot(ctx,...C,10,p.glow,p.ink,3);
  }
  for(const [i,t] of [A,B].entries()){
    dot(ctx,...t,7,p.mark,p.ink,2);
    if(labels)label(ctx,i?"B":"A",...polar(O,r+26,-rad(start+i*angle)),{color:p.ink,size:26});
  }
}
