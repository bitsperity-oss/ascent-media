import { lineThrough,sectionOfLine } from "../models/system.js";
import { interpolate } from "../models/plane.js";
import { rational } from "../models/triple.js";
import { columnSheet } from "./column-path.js";
import { arrow,dot,line,label,group } from "./draw.js";
import { haloLabel } from "./halo.js";

function panel(x,r){
  const g=columnSheet({center:[x,220],unit:147/r,rx:r,ry:r});
  const ends=coefficients=>sectionOfLine(coefficients,{x0:-r,x1:r,y0:-r,y1:r}).map(g.at);
  return {...g,ends,r};
}
const position=v=>v.map(t=>t.number());

// A rank-one plane map sends a whole affine line to a single point.
// Draw both spaces with their own scale. Compute membership and the
// preimage in Q, then clip each infinite line to the visible window.
export function fibrePair(T,{left=3,right=3,name="T",output=["x","y"]}={}){
  if(T.domain!==2||T.codomain!==2||T.rank!==1)throw RangeError("Rang eins in der Ebene benötigt");
  const source=panel(184,left),target=panel(565,right);
  const image=target.ends(lineThrough([0,0],T.image[0]));
  const idx=T.A.findIndex(row=>row.some(v=>v.n));
  function locate(goal){
    const y=goal.map(rational),result=T.preimage(y);
    const ends=result.kind==="empty"?[]:source.ends([...T.A[idx],y[idx]]);
    return {result,ends,point:target.at(position(y))};
  }
  function draw(ctx,p,{show=0,t=0,goal,showGoal=true,caption="",offset=[0,-27],mark=false}={}){
    const {ends,result,point}=locate(goal);
    const empty=result.kind==="empty";
    for(const [g,title] of [[source,"Eingaben"],[target,"Zielraum"]]){
      g.axes(ctx,p,{gridLines:true,tick:g.r>5?2:1,xNameAtStart:g===source,names:g===target?output:["x","y"]});
      label(ctx,title,g.center[0],31,{size:29,face:"Fraunces",color:p.ink});
    }
    // Give the map an arrow between the headings. The straight paths
    // of the points are then clear of all three labels in the gap.
    label(ctx,name,378,23,{size:30,color:p.ink,weight:600});
    arrow(ctx,[309,46],[447,46],p.ink,3.1,14);
    group(ctx,{opacity:show},()=>{
      line(ctx,image,p.other,5);
      if(ends.length){
        line(ctx,ends,p.mark,4);
        for(let i=0;i<9;i++){
          const a=interpolate(ends[0],ends[1],(i+.5)/9);
          dot(ctx,...a,5,p.paper,p.mark,2.4);
          if(t>0&&t<1)dot(ctx,...interpolate(a,point,t),6,p.mark,p.paper,1.4);
        }
      }
    });
    if(showGoal||t>=1){
      dot(ctx,...point,empty?4.7:8,p.mark,p.paper,empty?1.6:2.4);
      if(mark&&show>0)dot(ctx,...point,15,null,p.mark,2.5);
      if(caption)haloLabel(ctx,p,caption,point[0]+offset[0],point[1]+offset[1],{size:25,color:p.mark});
    }
    if(empty&&show>0)group(ctx,{opacity:show},()=>haloLabel(ctx,p,"kein Urbild",source.center[0],172,{color:p.mark,size:28,width:8}));
  }
  return {source,target,image,locate,draw};
}
