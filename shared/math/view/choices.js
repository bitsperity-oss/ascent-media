import { line,group,dot,label } from "./draw.js";

// Compact prefix tree for a small finite sample space. Children inherit
// their vertical extent from their distinct leaves, even for ragged levels.
export function choices(rows){
  const root={items:new Map(),path:[],count:0};
  if(!rows.length||rows.length>128)throw Error("Zahl der Pfade prüfen");
  for(const row of rows){
    if(row.length!==rows[0].length||row.length>12)throw Error("Gleiche Stufenzahl erwartet");
    let branch=root;
    root.count++;
    for(const value of row){
      if(!branch.items.has(value))branch.items.set(value,{items:new Map(),path:[...branch.path,value],count:0});
      branch=branch.items.get(value);
      branch.count++;
    }
    if(branch.count>1)throw Error("Pfad doppelt");
  }
  return root;
}
export function choiceTree(ctx,p,root,{x=46,y=44,w=656,h=312,steps=4,selected=[],reveal=()=>1,
  labelDepth=1,radius=23,r=5,describe=(c)=>String(c.path.at(-1)),leaf=null}={}){
  const draw=(node,first)=>{
    const depth=node.path.length,highlight=depth<=selected.length&&node.path.every((v,i)=>selected[i]===v);
    const center=[x+depth*w/steps,y+(first+node.count/2)*h/root.count];
    const children=[];
    for(const child of node.items.values()){
      children.push(draw(child,first));
      first+=child.count;
    }
    const size=depth<=labelDepth?radius:r;
    for(const child of children){
      const on=child.highlight;
      const d=Math.hypot(center[0]-child.center[0],center[1]-child.center[1]);
      const end=child.center.map((v,i)=>v+(center[i]-v)*child.size/d);
      group(ctx,{opacity:reveal(depth+1)},()=>line(ctx,[center,end],on?p.mark:p.other,on?4.6:1.75));
    }
    group(ctx,{opacity:reveal(depth)},()=>{
      dot(ctx,...center,size,highlight?p.glow:depth<=labelDepth?p.paper:p.other,p.ink,1.8);
      if(depth&&depth<=labelDepth)label(ctx,describe(node),...center,{color:p.ink,size:size*1.12,max:2*size-3});
      if(!node.items.size)leaf?.(node,center,highlight);
    });
    return {center,highlight,size};
  };
  draw(root,0);
}
