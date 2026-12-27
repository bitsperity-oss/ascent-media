import { complexPlane } from "./complex-plane.js";
import { basisNet } from "./basis-net.js";
import { group,dot,line } from "./draw.js";
import { haloLabel } from "./halo.js";

export function columnSheet({center=[221,204],unit=39,rx=4.5,ry=4.25,...rest}={}){
  const g=complexPlane({center,unit,rx,ry,...rest});
  return {...g,axes(ctx,p,opts={}){
    g.axes(ctx,p,{numbers:false,gridLines:false,names:["x","y"],...opts});
  }};
}

// A signed number of steps can include a last fractional step. Each
// individual stride has head and tail, even along a reversed column.
export function columnPath(ctx,p,g,basis,weights,{progress=[1,1],grid=1,n=2,showNet=true,
  name="",offset=[24,-18],first=p.mark,second=p.other,join=1,legs=true,dashes=true}={}){
  if(showNet)basisNet(ctx,p,g,basis,{n,grid,vectors:0});
  const [a,b]=weights,O=[0,0];
  const corner=basis.apply([a,0]),goal=basis.apply([a,b]);
  if(legs){
    for(const j of [0,1]){
      const ink=j?second:first,k=weights[j],a=Math.sign(k);
      const at=d=>basis.apply(j?[weights[0],d]:[d,0]);
      const count=Math.abs(k)*progress[j];
      for(let m=0;m<count;m++){
        const v=at(a*m),w=at(a*Math.min(m+1,count));
        g.vector(ctx,p,w,{from:v,ink,width:5,head:15});
        if(m)dot(ctx,...g.at(v),3.7,ink,p.paper,1.3);
      }
    }
  }
  group(ctx,{opacity:join},()=>{
    if(dashes)line(ctx,[g.at(O),g.at(basis.apply([0,b])),g.at(goal)],p.ink,1.9,[6,6]);
    g.vector(ctx,p,goal,{ink:p.ink,width:3.7,head:13});
    dot(ctx,...g.at(goal),6.8,p.ink,p.paper,1.9);
    const [x,y]=g.at(goal);
    if(name)haloLabel(ctx,p,name,x+offset[0],y+offset[1],{size:25});
  });
  return {corner,goal};
}
