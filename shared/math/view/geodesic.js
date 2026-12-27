import { orbit } from "./solid.js";
import { dotProduct } from "../models/plane.js";
import { offset3 } from "../models/hinges.js";
import { pyramid } from "../models/pyramids.js";
import { polygon } from "./draw.js";
import { paintPanels } from "./panels.js";

function pigment(normal){
  const light=Math.max(0,dotProduct(normal,[-.62,-.54,.56]));
  return "hsl("+(165+16*(1-light))+" 40% "+(22+47*light)+"%)";
}
// A closed convex shell needs only its outward-facing facets. When
// opening the initial octahedron, depth-order all tetrahedral faces.
export function facets(ctx,p,g,{center=[194,200],scale=156,yaw=-.75,pitch=.51,gap=0}={}){
  const c=orbit({center,scale,yaw,pitch});
  const weight=[2.6,2.1,1.55,1,.65,.4][g.order];
  if(gap){
    if(g.order!==0)throw RangeError("Nur das erste Oktaeder wird zerlegt");
    const panels=g.faces.flatMap(({vertices,normal},i)=>{
      const move=q=>offset3(q,normal,gap);
      const body=pyramid(vertices.map(move),move([0,0,0]),"p"+i);
      return body.panels;
    });
    paintPanels(ctx,c,panels,f=>({
      fill:f.name.endsWith("base")?pigment(g.faces[Number(f.name[1])].normal):
        ["#d69953","#e8bd79","#bc7140"][Number(f.name.at(-1))],
      stroke:p.ink,width:weight
    }));
  }else{
    for(const f of g.faces)if(dotProduct(f.normal,c.normal)>0)
      polygon(ctx,f.vertices.map(c.project),pigment(f.normal),p.ink,weight);
  }
  return c;
}
