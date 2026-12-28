import { group,label,line,polygon } from "./draw.js";
import { rightMark,wedge } from "./angles.js";
import { measure } from "./construction.js";
import { sail,ocean } from "../material/sail.js";

export function canvasTriangle(x,y,l){
  return [[x,y],[x+4*l,y],[x,y-3*l]];
}

// The correspondence is encoded by the ordered vertices. Mirroring
// changes the winding, so choose the exterior for measurements again.
export function triangleMeasures(ctx,p,pts,lengths,show){
  const [a,b,c]=pts;
  const turn=Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));
  for(const [i,t] of show.entries()){
    if(t>0)measure(ctx,p,pts[i],pts[(i+1)%3],lengths[i],{ink:p.ink,t,offset:-turn*27,size:28,halo:p.paper});
  }
}

export function compareTriangle(ctx,p,pts,{oceanBlue=false,opacity=1,cloth=.64,
    show=[],lengths=[],angles=0,side=0,r=26}={}){
  const [a,b,c]=pts;
  const ink=oceanBlue?p.other:p.mark;
  group(ctx,{opacity},()=>{
    if(cloth)sail(ctx,pts,{...(oceanBlue?ocean:{}),opacity:cloth});
    else polygon(ctx,pts,ink+"19",ink,3.8);
    if(show.length)triangleMeasures(ctx,p,pts,lengths,show);
    if(side){
      line(ctx,[a,b],ink,5);
      label(ctx,side,(a[0]+b[0])/2,a[1]+29,{size:28,color:ink});
    }
    if(angles)group(ctx,{opacity:angles},()=>{
      rightMark(ctx,p,b,a,c,{size:r*.63,ink:p.ink,weight:3});
      wedge(ctx,p,a,b,c,{r:r*1.35,ink:p.ink,weight:3});
      wedge(ctx,p,b,c,a,{r,ink:p.ink,arcs:2,weight:3});
    });
  });
}
