import { line,polygon,label } from "./draw.js";

// Cabinet projection. The front preserves lengths, the receding axis has half scale.
// x goes right, y goes back, z goes up. Draw from bottom to top so each layer
// masks the ones below. Points returned by the same map also anchor dimensions.
export function blocks(ctx,p,{x,y,cell,a,b,c,gap=0,highlight=-1,labels=false,unit="",grid=true,
  depthAngle=Math.PI/5}){
  const u=Math.cos(depthAngle)/2,v=Math.sin(depthAngle)/2;
  const point=(i,j,k)=>[x+cell*(i+j*u),y-cell*(k+j*v)];
  for(let k=0;k<c;k++){
    const z=k*(1+gap);
    const top=(i,j)=>point(i,j,z+1);
    const on=k===highlight;
    const edge=on?p.mark:p.ink;
    const frontFill=on?p.glow:p.soft;
    const face=(points,color)=>polygon(ctx,points,color,edge,1.9);
    face([point(0,0,z),point(a,0,z),top(a,0),top(0,0)],frontFill);
    face([point(a,0,z),point(a,b,z),top(a,b),top(a,0)],on?p.glow:p.soft);
    polygon(ctx,[point(a,0,z),point(a,b,z),top(a,b),top(a,0)],"#001c2e2e");
    face([top(0,0),top(a,0),top(a,b),top(0,b)],on?p.glow:p.paper);
    if(grid){
      for(let i=1;i<a;i++) line(ctx,[point(i,0,z),top(i,0),top(i,b)],edge,1.15);
      for(let j=1;j<b;j++) line(ctx,[top(0,j),top(a,j),point(a,j,z)],edge,1.15);
    }
  }
  if(labels){
    const text={color:p.ink,size:26};
    const [dx,dy]=point(a,b/2,0);
    label(ctx,a+unit,x+cell*a/2,y+26,text);
    label(ctx,b+unit,dx+40,dy+19,text);
    label(ctx,c+unit,x-16,point(0,0,(c+(c-1)*gap)/2)[1],{...text,align:"right"});
  }
  return point;
}
