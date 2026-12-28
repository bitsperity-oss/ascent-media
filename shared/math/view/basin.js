import { group,dot,label,line,polygon } from "./draw.js";
import { gradient,ellipse } from "./surface.js";
import { rightMark } from "./angles.js";

// Axis section of an upright vessel. All measuring handles, auxiliary
// triangles and chords share these coordinates, including when h = 0.
export function elevation(cup,{x=193,y=344,height=288}={}){
  const k=height/cup.H,w=k*cup.R;
  function cut(u){
    const s=cup.level(u),X=k*s.r,Y=y-height*u;
    return {...s,Y,mid:[x,Y],left:[x-X,Y],right:[x+X,Y]};
  }
  return {x,y,k,w,height,cut,tip:cut(0),rim:cut(1)};
}
export function sectionView(ctx,p,v,u,{ratio=0,labels=0,marks=0,ink=p.other,fill=1,radiusLabel=1}={}){
  const {tip,rim,x,w}=v,s=v.cut(u);
  polygon(ctx,[tip.left,tip.right,rim.right,rim.left],p.paper+"96");
  if(u>0)group(ctx,{opacity:fill},()=>{
    const band=gradient(ctx.createLinearGradient(x-w,0,x+w,0),"#26787a98","#6dc8bd99","#16768c85");
    polygon(ctx,[tip.left,tip.right,s.right,s.left],band);
  });
  line(ctx,[rim.left,tip.left,tip.right,rim.right,rim.left],p.ink,3.2);
  line(ctx,[tip.mid,rim.mid],p.ink,2,[7,6]);
  line(ctx,[s.left,s.right],ink,4.4);
  group(ctx,{opacity:ratio},()=>{
    line(ctx,[rim.mid,rim.right,tip.mid,rim.mid],p.ink,3.5);
    polygon(ctx,[tip.mid,s.mid,s.right],p.glow+"5e",ink,4);
    rightMark(ctx,p,rim.right,rim.mid,tip.mid,{size:15});
    if(s.r*v.k>20&&u<.91)rightMark(ctx,p,s.right,s.mid,tip.mid,{size:13,ink});
  });
  group(ctx,{opacity:labels},()=>{
    label(ctx,"R",x+w*.5,rim.Y-22,{size:27,color:p.ink});
    label(ctx,"H",x-w-18,(rim.Y+tip.Y)/2,{size:27,color:p.ink});
    if(u>.22&&u<.8){
      group(ctx,{opacity:radiusLabel},()=>label(ctx,"r",(s.right[0]+x)/2,s.Y-22,{size:26,color:ink}));
      const at=s.left[0]-13;
      line(ctx,[[at+6,tip.Y],[at,tip.Y],[at,s.Y],[at+6,s.Y]],ink,2.1);
      label(ctx,"h",at-15,(s.Y+tip.Y)/2,{size:26,color:p.ink});
    }
  });
  group(ctx,{opacity:marks},()=>{for(const pt of [tip.mid,s.mid,s.right])dot(ctx,...pt,5,p.glow,p.ink,2);});
  return s;
}
export function disc(ctx,p,x,y,r,{aspect=1,ink=p.other,spoke=true}={}){
  if(r<=0)return;
  ellipse(ctx,x,y,r,r*aspect);
  ctx.fillStyle=gradient(ctx.createLinearGradient(x-r,y-r,x+r,y+r),"#deffe6","#7bcacc","#5aaba5");
  ctx.fill();
  ctx.strokeStyle=ink;ctx.lineWidth=3.1;ctx.stroke();
  if(spoke){
    line(ctx,[[x,y],[x+r,y]],p.ink,3);
    dot(ctx,x,y,4.4,p.ink);
  }
}
