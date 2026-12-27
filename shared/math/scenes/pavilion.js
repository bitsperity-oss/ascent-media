import { spaceFrame } from "../models/space-frame.js";
import { drawingTable } from "../material/drawing-table.js";
import { polishedWire } from "../material/polished-wire.js";
import { wireHouse,tablePoint,tableShadow } from "../models/wire-house.js";
import { group,dot,line,arrow } from "../view/draw.js";
import { mix } from "../core/numbers.js";

// Shadows are drawn in the actual table plane before the camera
// projects them. A vertical wire and both beads have one foot.
function silhouette(ctx,objects,opacity){
  group(ctx,{opacity},()=>{
    ctx.beginPath();
    for(const {shape:{path,closed,radius}} of objects){
      const xy=path.map(tableShadow);
      if(path.length===1){dot(ctx,xy[0][0],xy[0][1],radius,"#442b29");continue;}
      line(ctx,closed?[...xy,xy[0]]:xy,"#442b29",2*radius);
    }
  });
}
export function pavilion(){
  const table=drawingTable(),house=wireHouse(),draw=polishedWire();
  return function(ctx,{low=.7,high=2,yaw=-.48,pitch=.56,unit=62,close=0,
    fade=0,shell=1,beams=0,light=0,guides=0,camera,geometry=true}={}){
    const target=[2,3-2*close,mix(1.86,1.35,close)];
    const c=camera??spaceFrame({target,unit,yaw,pitch,center:[380,200]});
    const data=house.at(low,high),wire=[data.thread,...data.beads];
    if(geometry)table(ctx,c,[2,3],g=>{
      silhouette(g,data.shell,.66*shell);
      silhouette(g,wire,.93);
      if(light)group(g,{opacity:light},()=>{
        for(const r of [.22,.31])dot(g,2,1,r,null,"#963620",.033);
        dot(g,2,1,.072,"#fbd476");
      });
      if(guides)group(g,{opacity:guides},()=>{
        for(let i=-1;i<=5;i++){
          line(g,[[i,0],[i,5]],"#254c4647",.019);
          line(g,[[-1,i],[5,i]],"#254c4647",.019);
        }
      });
    });
    if(beams)group(ctx,{opacity:beams},()=>{
      for(const x of [0,2,4]){
        const a=c.project([x,1,6.1]),b=c.project([x,1,0]);
        line(ctx,[a,b],"#fff4c254",11);
        line(ctx,[a,b],"#fffcdded",2.4);
        for(const z of [.74,2.31,3.8]){
          const point=c.project([x,1,z]);
          arrow(ctx,[point[0],point[1]-21],point,"#fff9c9",2.6,11);
        }
      }
    });
    if(fade<1)group(ctx,{opacity:1-fade},()=>{
      draw(ctx,c,wire,{ghost:data.shell,opacity:shell});
    });
    return {c,foot:c.project(tablePoint),beads:data.beads.map(b=>b.shape.path[0])};
  };
}
