import { landscape } from "../material/valley.js";
import { slate } from "../material/slate.js";
import { spaceFrame } from "../models/space-frame.js";
import { planeWindow,paneOrder } from "../models/plane-window.js";
import { lineWindow } from "../models/line-window.js";
import { line,polygon,group,dot } from "../view/draw.js";
import { path3 } from "../view/line-window.js";

// Split the strata at the seam before shading. Each half still samples
// the same texture coordinates as its uncut plane.
export function stoneSeam(planes,edge,box){
  const sky=landscape(),rocks=[slate(182),slate(72)];
  const center=box.map(([a,b])=>(a+b)/2),size=Math.hypot(...box.map(([a,b])=>b-a));
  const parts=planes.map((E,i)=>({...planeWindow(E.row.map(x=>x.number()),box),i}));
  const w=lineWindow(edge,box);
  return function(ctx,p,{turn=0,highlight=1,texture=1}={}){
    const c=spaceFrame({box,view:[56,11,648,379],yaw:1.55-.84*turn,pitch:.4+.27*turn});
    group(ctx,{opacity:texture},()=>sky(ctx,760,400,"autumn",78));
    for(const piece of paneOrder(parts,c.normal)){
      const color=piece.i?"#a15225":"#256076";
      const corners=piece.points.map(c.project);
      group(ctx,{opacity:.78},()=>{
        rocks[piece.i](ctx,c,piece,center,size,{opacity:texture});
        polygon(ctx,corners,color+"80","#fff3d4",2.3);
      });
    }
    group(ctx,{opacity:highlight},()=>{
      path3(ctx,c,w,"#633519",{width:10});
      path3(ctx,c,w,"#ffd375",{width:6});
      path3(ctx,c,w,"#fff8d5",{width:1.8});
      for(const q of [w.from,w.to])dot(ctx,...c.project(w.at(q)),7,"#ffdd8f","#663214",2);
    });
    return c;
  };
}
