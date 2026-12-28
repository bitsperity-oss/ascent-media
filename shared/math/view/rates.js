import { line,arrow,group,dot,label,polygon } from "./draw.js";
import { clipped,decimal } from "./plot.js";
import { readRegion } from "./reading.js";

// Draw a full affine line around a local anchor. This avoids computing
// an intercept by subtracting two large nearly equal quantities.
export function slopeLine(ctx,p,g,[a,u],slope,{progress=1,width=4,dash=[],ink=p.mark}={}){
  const at=x=>g.point(x,u+slope*(x-a));
  clipped(ctx,g,()=>{
    line(ctx,[at(a+(g.x0-a)*progress),at(a+(g.x1-a)*progress)],ink,width,dash);
  });
}
export function secantView(ctx,p,g,rate,{base=1,rise=1,through=1,guides=false,pointNames=[],
  showSecond=true,ink=p.mark,triangle=true,r=8,dash=[]}={}){
  const {a,b,u,v,dx,dy,slope}=rate;
  const A=g.point(a,u),B=g.point(b,v),C=g.point(b,u);
  if(showSecond&&pointNames.length===2){
    readRegion(ctx,Math.min(A[0],B[0])-32,Math.min(A[1],B[1])-35,
      Math.abs(A[0]-B[0])+32+r+3,Math.abs(A[1]-B[1])+35+r+3);
  }
  if(guides)for(const [x,y] of [[a,u],[b,v]])
    line(ctx,[g.point(g.x0,y),g.point(x,y),g.point(x,g.y0)],p.ink+"a0",2.4,[4,6]);
  if(triangle){
    if(rise>0)group(ctx,{opacity:rise},()=>polygon(ctx,[A,C,B],p.glow+"61"));
    arrow(ctx,A,g.point(a+base*dx,u),p.other,4,11);
    arrow(ctx,C,g.point(b,u+rise*dy),ink,4,11);
  }
  if(through)slopeLine(ctx,p,g,[a,u],slope,{progress:through,ink,dash});
  for(const [i,[x,y]] of [A,B].entries()){
    if(i===1&&!showSecond)continue;
    dot(ctx,x,y,r,i?ink:p.other,p.paper,2.4);
    if(pointNames[i])label(ctx,pointNames[i],x-18,y-21,{size:25,color:p.ink});
  }
}

export function changePair(ctx,p,x,y,rate,{xUnit="",yUnit="",run=1,rise=1,size=27,w=200}={}){
  for(const [j,[name,value,unit,show]] of [["Δt",rate.dx,xUnit,run],["Δs",rate.dy,yUnit,rise]].entries()){
    group(ctx,{opacity:show},()=>label(ctx,name+" = "+decimal(value)+" "+unit,x,y+j*62,{color:j?p.mark:p.other,size,max:w}));
  }
}
