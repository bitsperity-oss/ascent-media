import { spaceFrame,basis,scale3,origin } from "../models/space-frame.js";
import { axes3,planeGrid } from "./space.js";
import { polygon,label,dot } from "./draw.js";

// The x-axis is shortened by half at 45°. Derive dragging along each
// projected axis from its own screen vector, including this shortening.
export function interceptFrame({limit=6,center=[307,261],unit=34,oblique=true,...options}={}){
  const c=spaceFrame({target:origin,center,unit,oblique,...options,
    box:Array.from({length:3},()=>[0,limit+.48])});
  const O=c.project(origin);
  const anchor=(i,x)=>scale3(basis[i],x);
  function grip(i,value,key){
    const [u,v]=c.directions[i];
    return {at:c.project(anchor(i,value)),pick:(x,y)=>({[key]:((x-O[0])*u+(y-O[1])*v)/(u*u+v*v)})};
  }
  function paint(ctx,p,values,{grid=2,fill=p.mark+"30",edge=p.mark,grips=false,
    show=true,codes="ABC",after,skip=[],ticks=false}={}){
    const points=values.map((v,i)=>anchor(i,v)),path=points.map(c.project);
    if(grid!==null)planeGrid(ctx,p,c,grid,{fill:p.grid});
    polygon(ctx,path,fill,edge,2.4);
    axes3(ctx,p,c,{originName:"",labels:ticks,numberEvery:2});
    after?.(points,path);
    if(show)for(const [i,[x,y]] of path.entries()){
      if(skip.includes(i))continue;
      dot(ctx,x,y,grips?15:6.7,p.ink,p.paper,2);
      const [dx,dy]=grips?[0,0]:[[-20,-14],[0,23],[21,0]][i];
      label(ctx,codes[i],x+dx,y+dy,{size:grips?20:25,weight:600,color:grips?p.paper:p.ink});
    }
    return points;
  }
  return {c,anchor,grip,paint};
}
