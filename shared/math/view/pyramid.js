import { fit,paintPanels } from "./panels.js";
import { group,dot,line,label,polygon } from "./draw.js";

// Diagram mode makes the whole section visible, including the part
// behind a front face. A dotted line joins the two boundaries of a cut.
export function peak(ctx,p,shape,{camera,ghost=false,ink=p.other,fill=p.soft,
  edge=p.ink,weight=2.2,section=null,sections=[],sectionInk=p.mark,
  height=false,tip=true,base=false,...bounds}={}){
  const c=camera??fit(shape.panels,bounds);
  if(!ghost)paintPanels(ctx,c,shape.panels,(f,d)=>({fill,stroke:edge,width:weight,
    glaze:"rgba(45,34,11,"+.33*(1-Math.abs(d))+")"}));
  else{
    const poly=shape.base.map(c.project);
    polygon(ctx,poly,fill,ink,2.4);
    for(const q of poly)line(ctx,[q,c.project(shape.tip)],edge,2.3);
  }
  if(height){
    const T=c.project(shape.tip),H=c.project([shape.tip[0],shape.tip[1],shape.base[0][2]]);
    line(ctx,[T,H],ink,2.5,[6,5]);
    dot(ctx,...H,4.4,ink);
  }
  for(const u of sections)group(ctx,{opacity:.43},()=>polygon(ctx,shape.slice(u).vertices.map(c.project),null,ink,1.8));
  if(section!=null&&section>0)polygon(ctx,shape.slice(section).vertices.map(c.project),sectionInk+"58",sectionInk,3.8);
  if(height){
    const T=c.project(shape.tip),H=c.project([shape.tip[0],shape.tip[1],shape.base[0][2]]);
    label(ctx,typeof height==="string"?height:"h",T[0]-19,(H[1]+T[1])/2,{size:25,color:ink,halo:p.paper});
  }
  if(tip)dot(ctx,...c.project(shape.tip),5.5,p.glow,p.ink,1.9);
  if(base)dot(ctx,...c.project(shape.center),5.5,ink);
  return c;
}
