import { group,label,line,dot,box } from "./draw.js";
import { ticks } from "../models/plane.js";
import { decimal } from "./plot.js";
import { dots } from "../models/boxplot.js";

export function scale(min,max,{left=69,right=699}={}){
  if(!(min<max&&left<right))throw new RangeError("Skala prüfen");
  const unit=(right-left)/(max-min);
  return {x:v=>left+(v-min)*unit,value:x=>min+(x-left)/unit,min,max,left,right};
}
export function baseline(ctx,p,s,y,{step=1,size=23,grid=0}={}){
  line(ctx,[[s.left,y],[s.right,y]],p.ink,2.4);
  for(const a of ticks(s.min,s.max,step)){
    const x=s.x(a);
    if(grid)line(ctx,[[x,y],[x,y-grid]],p.grid,1.3);
    line(ctx,[[x,y-6],[x,y+6]],p.ink,2);
    label(ctx,decimal(a),x,y+size+5,{size,color:p.ink});
  }
}
export function swarm(ctx,p,s,values,y,{r=14,gap=3,ink=p.other,fill=true,mark=()=>false}={}){
  for(const [i,d] of dots(values).entries()){
    const x=s.x(d.x),v=y-d.row*(2*r+gap);
    dot(ctx,x,v,r,fill?ink:p.paper,ink,2.3);
    if(mark(d.x,i))dot(ctx,x,v,r+5,null,p.mark,3);
  }
}

// Five independently animated marks. The two whiskers can end at an
// observed extremum or at the last non-flagged observation, as specified
// by the caller. Separate the whisker decision from the outlier glyph.
export function boxDiagram(ctx,p,s,marks,y,{h=88,ink=p.other,labels,handles=false,
    core=1,center=1,ends=1,outliers=[],style="circle"}={}){
  const [a,b,c,d,e]=marks.map(s.x);
  const ordered=marks.every((v,i)=>!i||marks[i-1]<=v);
  if(ordered){
    group(ctx,{opacity:ends},()=>{
      for(const [x,z] of [[a,b],[e,d]]){
        line(ctx,[[x,y],[z,y]],p.ink,4.2);
        line(ctx,[[x,y-h*.33],[x,y+h*.33]],p.ink,4);
      }
    });
    group(ctx,{opacity:core},()=>{
      box(ctx,b,y-h/2,d-b,h,ink+"23");
      line(ctx,[[b,y-h/2],[d,y-h/2],[d,y+h/2],[b,y+h/2],[b,y-h/2]],ink,4);
    });
    for(const n of outliers){
      const x=s.x(n);
      if(style==="circle")dot(ctx,x,y,10,null,p.mark,3);
      else for(const i of [-1,1])line(ctx,[[x-9,y+i*9],[x+9,y-i*9]],p.mark,3);
    }
  }else{
    [a,b,d,e].forEach(x=>line(ctx,[[x,y-h*.37],[x,y+h*.37]],p.ink,2.5,[6,6]));
  }
  group(ctx,{opacity:center},()=>line(ctx,[[c,y-h/2],[c,y+h/2]],p.mark,5));
  marks.forEach((v,i)=>{
    const x=s.x(v),color=i===2?p.mark:i===1||i===3?ink:p.ink;
    const pos=i%2?y-h/2:y+h*(i===2?.5:.33);
    if(handles)dot(ctx,x,pos,12,p.glow,p.ink,3);
    if(labels?.[i])label(ctx,labels[i],x,pos+(i%2?-1:1)*(handles?33:25),{size:24,color,weight:600,halo:p.paper});
  });
  return ordered;
}
