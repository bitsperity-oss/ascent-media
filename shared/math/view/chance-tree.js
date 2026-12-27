import { group,line,label,box,trace,dot } from "./draw.js";
import { marble } from "../material/pouch.js";
import { interpolate } from "../models/plane.js";

// At each fork, painted widths partition their parent exactly. The fraction
// on an edge is conditional, the number next to a leaf is the path mass.
export function chanceTree(ctx,p,tree,{first=1,second=1,numbers=1,totals=1,focus,
    text=node=>node.ratio.join("/"),result=node=>node.mass.toString(),token,
    columns=[60,285,529],unit=34,top=53,gap=97,root,letters=true}={}){
  if(tree.draws!==2||tree.kinds.length!==2)throw new RangeError("Zwei Farben und zwei Züge erwartet");
  const [x0,x1,x2]=columns;
  const finalY=i=>top+gap*(i+.1);
  const position=path=>{
    const i=tree.kinds.indexOf(path[0]),j=tree.kinds.indexOf(path[1]);
    return !path.length?[x0,finalY(1.5)]:path.length===1?[x1,finalY(2*i+.5)]:[x2,finalY(2*i+j)];
  };
  const branch=(node,parent)=>{
    const depth=node.path.length;
    const phase=depth===1?first:second;
    const key=node.path.at(-1),rank=tree.kinds.indexOf(key);
    const ink=rank?p.other:p.mark;
    const start=position(parent.path),end=position(node.path);
    const t=typeof phase==="function"?phase(node):phase;
    if(t<=0)return;
    const opacity=!focus||focus(node)?1:.21;
    const width=node.mass.number()*unit;
    group(ctx,{opacity},()=>{
      const v=trace([start,end],t);
      line(ctx,v,ink,width);
      if(t<1)return;
      const tag=interpolate(start,end,.55);
      const n=typeof numbers==="function"?numbers(node):numbers;
      const mark=text(node);
      if(n&&mark!=null)group(ctx,{opacity:n},()=>{
        box(ctx,tag[0]-37,tag[1]-19,74,38,p.paper,13,ink);
        label(ctx,mark,...tag,{color:ink,size:25,weight:600,max:66});
      });
      if(depth===2){
        const m=typeof totals==="function"?totals(node):totals;
        if(m)group(ctx,{opacity:m},()=>{
          if(letters)label(ctx,node.path.join(""),end[0]+37,end[1],{color:p.ink,size:24,weight:600,align:"left"});
          label(ctx,result(node),letters?end[0]+145:(end[0]+776)/2,end[1],{color:p.ink,size:28,max:letters?116:740-end[0]});
        });
      }
    });
    if(t===1)node.branches.forEach(child=>branch(child,node));
  };
  tree.root.branches.forEach(child=>branch(child,tree.root));
  for(const node of tree.nodes){
    const q=position(node.path);
    if(!node.path.length){
      if(root)root(ctx,p,q);
      else dot(ctx,...q,18,p.ink,p.paper,3);
      continue;
    }
    const phase=node.path.length===1?first:second;
    if((typeof phase==="function"?phase(node):phase)!==1)continue;
    group(ctx,{opacity:!focus||focus(node)?1:.28},()=>{
      if(token)token(ctx,p,q,node);
      else marble(ctx,...q,node.path.length===2?24:29,node.path.at(-1));
    });
  }
}
