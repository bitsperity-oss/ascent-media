import { label,line,polygon,dot } from "./draw.js";
import { staff } from "../material/staff.js";
import { dimension } from "./solid.js";
import { clamp } from "../core/numbers.js";

// Cabinet projection keeps the front face and the adjacent staff at the
// identical scale. A horizontal level and the dragged mark share one datum.
export function trough(ctx,p,{x=169,y=318,scale=13,length=30,depth=20,height=17,
  level=0,mark=null,inscription="",ticks,dimensions=true,unit="cm"}={}){
  const u=scale*.5*Math.cos(Math.PI/6),v=scale*.5*Math.sin(Math.PI/6);
  const at=(a,b,c)=>[x+a*scale+b*u,y-b*v-c*scale];
  const rim=z=>[at(0,0,z),at(length,0,z),at(length,depth,z),at(0,depth,z)];
  const bottom=rim(0),upper=rim(height);
  const edge=(a,b,ink=p.ink,weight=2.2)=>line(ctx,[a,b],ink,weight);
  polygon(ctx,bottom,p.soft,p.ink);
  for(const [a,b] of [[0,3],[3,2]])polygon(ctx,[bottom[a],bottom[b],upper[b],upper[a]],p.other+"15",p.ink,2.1);
  if(level>0){
    const water=rim(clamp(level,0,height));
    polygon(ctx,[bottom[0],bottom[1],water[1],water[0]],"#3a999dd9","#257478");
    polygon(ctx,[bottom[1],bottom[2],water[2],water[1]],"#286b7ce0","#205c61");
    polygon(ctx,water,"#8bdedbdc","#275c66");
    edge(water[0],water[1],"#fcfbdc",3.3);
  }
  for(const [a,b] of [[0,1],[1,2]])polygon(ctx,[bottom[a],bottom[b],upper[b],upper[a]],"#f9fff326",p.ink,2.6);
  polygon(ctx,upper,"#ffffff15",p.ink,2.7);
  for(const s of [.05,.085])edge(at(length*s,0,1),at(length*s,0,height-1),"#fffff77a",3.5);
  staff(ctx,{x:x-38,y,height:height*scale,w:61,
    ticks:ticks??Array.from({length:height+1},(_,i)=>[i*scale,i%2?null:i]),size:25});
  label(ctx,unit,x-87,y-height*scale-13,{size:23,color:p.ink});
  if(mark!==null){
    const Y=y-scale*mark;
    line(ctx,[[x-8,Y],[x+length*scale,Y]],"#fff8d8",7);
    line(ctx,[[x-8,Y],[x+length*scale,Y]],p.mark,3);
    dot(ctx,x+9,Y,10,p.mark,p.paper,2.5);
    if(inscription)label(ctx,inscription,x+length*scale*.72,Y-28,{size:27,color:p.ink,halo:p.paper});
  }
  if(dimensions){
    dimension(ctx,p,bottom[0],bottom[1],length+" "+unit);
    dimension(ctx,p,bottom[1],bottom[2],depth+" "+unit,{dx:24,dy:18,tx:22,ty:24});
  }
  return at;
}
