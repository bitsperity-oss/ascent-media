import { line,label,dot,group } from "./draw.js";
import { mix } from "../core/numbers.js";

// Nodes carry time, position and a parent index. Links grow from the parent,
// then the two disks cover the line endings. Supports unbalanced trees.
export function tree(ctx,p,m,nodes,{radius=29,size=31,delay=.82,shape}={}){
  for(const [i,n] of nodes.entries()){
    if(n.parent===undefined)continue;
    const a=nodes[n.parent];
    if(!a||n.parent>=i)throw new Error("Unbekannter Vorgänger");
    const f=m.range(n.at,n.at+delay);
    line(ctx,[[a.x,a.y],[mix(a.x,n.x,f),mix(a.y,n.y,f)]],n.edge??p.ink,3);
  }
  for(const [i,n] of nodes.entries()){
    const f=m.range(n.at+delay*.55,n.at+delay*1.35);
    const r=n.r??radius;
    group(ctx,{x:n.x,y:n.y,opacity:f,sx:.85+.15*f},()=>{
      if(shape)return shape(ctx,p,n,i);
      dot(ctx,0,0,r,n.fill??(n.leaf?p.mark:p.soft),p.ink,2.4);
      label(ctx,n.text,0,1,{color:n.color??(n.leaf?p.paper:p.ink),size:n.size??size,max:r*1.62,face:"Fraunces"});
    });
  }
}
