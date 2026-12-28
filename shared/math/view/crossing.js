import { polar,rad,corner,deg } from "../models/geometry.js";
import { group,dot,line,box,label } from "./draw.js";
import { wedge,parallelMark } from "./angles.js";
import { mix } from "../core/numbers.js";

// Two intersections on one fixed transversal. The first sector is between
// the right-hand ray of the plank and the upward ray of the transversal.
// Sectors follow counterclockwise in the drawing. Match by role, not by colour.
export function crossings(ctx,p,{alpha=0,beta=0,light=58,deck=false,spacing=197,
  center=[380,200],marks=true,highlight=p.mark,water=false}={}){
  const A=polar(center,spacing/2,-rad(light)),B=polar(center,spacing/2,rad(180-light));
  const beam=o=>polar(o,520,-rad(light));
  const road=(o,angle,i)=>{
    const a=polar(o,-540,-rad(angle)),b=polar(o,540,-rad(angle));
    if(deck){
      group(ctx,{x:o[0],y:o[1],angle:-rad(angle)},()=>{
        box(ctx,-500,-19,1000,43,"#1b2b2877");
        for(let j=-15;j<=15;j++){
          box(ctx,j*33,-17,32,34,j%2?"#ecb96f":"#dba15d",3,"#624221");
          for(const y of [-12,12])dot(ctx,j*33+12,y,2,"#5e3a18");
          line(ctx,[[j*33+3,-6],[j*33+30,-4]],"#fff2ac91",1.3);
        }
      });
    }
    line(ctx,[a,b],p.ink,deck?2.3:4);
    if(marks&&alpha===beta)parallelMark(ctx,a,b,p.ink,{size:11,t:i===0?.34:.66});
  };
  if(water){
    box(ctx,0,0,760,400,"#1c6266");
    for(let i=0;i<148;i++){
      const x=760*((i*1.4246)%1),y=400*((i*1.6129)%1);
      line(ctx,[[x,y],[x+5+i%23,y]],"#fff3cb24",1.6);
    }
  }
  road(A,alpha,0);road(B,beta,1);
  const a=beam(center),b=polar(center,-520,-rad(light));
  if(deck)line(ctx,[a,b],"#fadc5c88",19);
  line(ctx,[a,b],deck?"#ffffc6":p.other,4);
  for(const [i,o] of [A,B].entries()){
    dot(ctx,...o,6,deck?"#81291e":p.ink);
    // Centre the name inside the obtuse sector, clear of the second arc.
    const name=polar(o,deck?37:25,-rad(90+(light+(i?beta:alpha))/2));
    label(ctx,i?"B":"A",...name,{size:24,color:deck?"#fffae5":p.ink,halo:deck?"#163837":p.paper});
  }
  const angle=(where,sector,options={})=>{
    const f=typeof where==="number"?where:where==="A"?0:1;
    const o=A.map((x,j)=>mix(x,B[j],f)),d=-rad(mix(alpha,beta,f));
    const rays=[polar(o,100,d),beam(o),polar(o,-100,d),polar(o,-520,-rad(light))];
    const a=rays[sector],b=rays[(sector+1)%4];
    const value=Math.round(deg(corner(a,o,b).size)*100)/100;
    const text=options.text===true?String(value).replace(".",",")+"°":options.text;
    return wedge(ctx,p,a,o,b,{r:49,ink:highlight,arcs:sector%2?2:1,weight:3.3,offset:35,...options,text});
  };
  return {A,B,angle};
}
