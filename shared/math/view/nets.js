import { fit,paintPanels } from "./panels.js";
import { group,label,line } from "./draw.js";
import { painterOrder } from "../models/hinges.js";
import { dotProduct } from "../models/plane.js";

export function vesselNet(ctx,net,fold,{accent="#f0b666",side="#69b7af",edge="#133e42",
  yaw=-.62*fold,pitch=.43*fold,style,omit=[],...bounds}={}){
  const {sides,panels,r}=net;
  const visible=panels.filter(q=>!omit.includes(q.name));
  const c=fit(visible,{yaw,pitch,...bounds});
  function tint(f,d){
    const cap=!f.name.startsWith("side");
    if(style)return style(f,d,cap);
    const shade=.42*(1-Math.abs(d));
    return {fill:cap?accent:side,glaze:"rgba(4,38,38,"+shade+")",stroke:edge,width:1.55};
  }
  if(!r)paintPanels(ctx,c,visible,tint);
  else{
    // Edge strokes on a tessellated cylinder belong only to the rims and seam.
    // Slight overdraw on adjacent strips prevents antialiasing pinholes.
    for(const entry of painterOrder(visible,c.normal)){
      const f=entry.plate,d=dotProduct(f.normal,c.normal);
      if(Math.abs(d)<1e-8)continue;
      if(!f.name.startsWith("side")){
        paintPanels(ctx,c,[f],tint);
        continue;
      }
      const {fill,glaze}=tint(f,d);
      const points=entry.vertices.map(c.project);
      const [a,b,e,g]=f.vertices.map(c.project);
      group(ctx,{},()=>{
        ctx.beginPath();
        for(const q of points)ctx.lineTo(...q);
        ctx.closePath();
        ctx.lineWidth=1.2;
        for(const color of [fill,glaze].filter(Boolean)){
          ctx.fillStyle=ctx.strokeStyle=color;ctx.fill();ctx.stroke();
        }
        line(ctx,[a,b],edge,2.4);line(ctx,[e,g],edge,2.4);
        if(f===sides[0])line(ctx,[a,g],edge,2.5);
        if(f===sides.at(-1))line(ctx,[b,e],edge,2.5);
      });
    }
  }
  return c;
}

// Use on a front-facing net. Endpoints are taken from the actual chain.
export function stripLegend(ctx,p,c,net,{width="U",height="h",parts=[],caps="G",progress=1}={}){
  const {sides,panels}=net;
  const [x,y]=c.project(sides[0].origin),[right,top]=c.project(sides.at(-1).vertices[2]);
  const ink="#143b35";
  for(const [i,text] of parts.entries()){
    const f=sides[i];
    label(ctx,text,...c.project(f.at([f.w/2,f.h/2])),{color:ink,size:26,max:c.scale*f.w*.86});
  }
  if(caps)for(const f of panels.slice(-2)){
    label(ctx,caps,...c.project(f.at([f.w/2,f.h/2])),{color:ink,size:25,max:c.scale*f.w*.83});
  }
  if(height)label(ctx,height,right+27,(top+y)/2,{color:p.ink,size:27,align:"left"});
  const end=x+(right-x)*progress;
  line(ctx,[[x,y],[end,y]],p.mark,5);
  for(const u of [x,end])line(ctx,[[u,y-8],[u,y+8]],p.mark,3);
  if(width)label(ctx,width,(x+right)/2,(y+top)/2+(parts.length?41:0),{color:ink,size:29,max:right-x-15,halo:"#bce0d4"});
}
