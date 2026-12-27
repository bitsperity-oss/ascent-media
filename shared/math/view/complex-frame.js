import { line,group,polygon } from "./draw.js";
import { haloLabel } from "./halo.js";

// Draw the moving image of a square grid, not a rescaled bitmap. Its
// origin, unit arrows and the two legs of the construction share a frame.
export function complexFrame(ctx,p,g,basis,{n=2,names=["1","i"],grid=1,legs,
  ink=p.mark,second=p.other,vectors=1,point="",box=true}={}){
  const at=v=>g.at(basis.apply(v));
  group(ctx,{opacity:grid},()=>{
    if(box)polygon(ctx,[[0,0],[1,0],[1,1],[0,1]].map(at),p.other+"2a");
    for(let i=-n;i<=n;i++){
      const paint=vs=>line(ctx,vs.map(at),p.grid,i?2.1:3.3);
      paint([[-n,i],[n,i]]);paint([[i,-n],[i,n]]);
    }
  });
  group(ctx,{opacity:vectors},()=>{
    for(const [j,z] of [basis.first,basis.second].entries()){
      const color=j?second:ink;
      g.vector(ctx,p,z,{ink:color,width:5});
      if(!names[j])continue;
      const [x,y]=g.at(z),dx=x-g.center[0],dy=y-g.center[1],r=Math.hypot(dx,dy);
      if(r>8)haloLabel(ctx,p,names[j],x+25*dx/r,y+25*dy/r,{size:25,color});
    }
  });
  if(legs){
    const [x,y]=legs,target=basis.apply(legs);
    const corner=basis.apply([x,0]);
    g.vector(ctx,p,corner,{ink,width:4});
    g.vector(ctx,p,target,{ink:second,from:corner,width:4});
    line(ctx,[at([0,0]),at([0,y]),at(legs)],second,2.1,[7,6]);
    g.vector(ctx,p,target,{ink:p.ink,width:4});
    g.mark(ctx,p,target,{ink:p.ink,name:point,offset:[36,-12],size:25});
  }
}
