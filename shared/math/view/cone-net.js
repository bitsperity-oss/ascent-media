import { fit } from "./panels.js";
import { line,trace,dot } from "./draw.js";
import { clay } from "./turned.js";

export function openCone(ctx,p,render,net,open,{progress=1,strips=false,...bounds}={}){
  const n=128;
  const vertices=Array.from({length:n+1},(_,i)=>net.point(i*net.U/n));
  const top=[0,0,0];
  const c=fit([{vertices:[top,...vertices]}],{yaw:-.53*(1-open),pitch:.33*(1-open)+open*Math.PI/2,...bounds});
  const shade=clay([111,179,161]);
  render(ctx,c,mesh=>{
    const tint=i=>{
      const a=net.alpha*(i/n-.5);
      const normal=[net.H/net.s*Math.sin(a),-net.H/net.s*Math.cos(a),net.R/net.s];
      return shade(vertices[i],normal,"side",c.normal);
    };
    for(let i=0;i<n;i++){
      const left=tint(i),right=tint(i+1);
      mesh.triangle(mesh.vertex(top,left),mesh.vertex(vertices[i],left),mesh.vertex(vertices[i+1],right));
    }
  });
  const rim=vertices.map(c.project),tip=c.project(top);
  // Edge nearest to the eye is solid. Hidden portions of the rim
  // are made explicit with a fine broken guide.
  if(open<1){
    line(ctx,rim,p.ink+"98",1.9,[4,6]);
    for(let j=1;j<=n;j++){
      const a=net.alpha*((j-.5)/n-.5);
      const q=net.H*Math.cos(a+.53*(1-open))*Math.cos(.33*(1-open)+open*Math.PI/2)
        +net.R*Math.sin(.33*(1-open)+open*Math.PI/2);
      if(q>0)line(ctx,[rim[j-1],rim[j]],p.mark,4.6);
    }
  }else{
    line(ctx,rim,p.ink,2.4);
    if(strips)for(let i=8;i<n;i+=8)line(ctx,[tip,rim[i]],p.ink+"58",1.5);
    line(ctx,trace(rim,progress),p.mark,5.2);
  }
  for(const i of [0,n]){
    const a=vertices[i];
    const visible=open===1||c.depth([a[0],a[1],0])>=0;
    line(ctx,[tip,rim[i]],visible?p.ink:p.ink+"8a",visible?3:1.9,visible?[]:[4,7]);
  }
  dot(ctx,...tip,5,p.glow,p.ink,2);
  return {c,tip,rim};
}
