import { glass } from "./vessel.js";
import { group,line } from "./draw.js";
import { rings } from "../material/ripple.js";
import { shadow } from "../material/bench.js";

// Draw the flow and reflected band on the same centreline as the
// elevation. A horizontal rule through the centre of each ellipse reads h.
export function pour(ctx,cup,{x,y,height,part,time=0,stream=0,band=0,edge="#163a3a",reach=0}){
  const scale=height/cup.H,R=cup.R*scale;
  const {h,r,V}=cup.fill(part),Y=y-h*scale,w=scale*r;
  const pointed=cup.kind==="cone";
  shadow(ctx,x,y+5,R*1.45,22);
  if(pointed){
    for(const [ink,width] of [["#382821",10],["#a76c41",5],["#f2b75e",1.3]]){
      const size=.32*R;
      line(ctx,[[x-R*.63,y],[x-size,y-height*.32],[x+size,y-height*.32],[x+R*.63,y]],ink,width);
      line(ctx,[[x-15,y],[x+15,y]],ink,width);
    }
  }
  glass(ctx,{model:cup.shape,x,y,height,volume:V,edge,color:"#1a888c"});
  group(ctx,{opacity:stream},()=>{
    const width=Math.min(w*1.5,9);
    if(width>0){
      line(ctx,[[x,y-height-43],[x,Y]],"#419797e0",width);
      line(ctx,[[x-.24*width,y-height-43],[x-.24*width,Y]],"#eafff8de",.33*width);
      rings(ctx,x,Y,w*.87,time%2.1,{aspect:.19,duration:1.04});
    }
  });
  group(ctx,{opacity:band},()=>{
    for(const [ink,b] of [["#fffba030",17],["#f8ff9b63",8],["#ffffc8",3.3]]){
      line(ctx,[[x-w,Y],[x+w,Y]],ink,b);
      if(reach)line(ctx,[[x+Math.sign(reach)*w,Y],[x+reach,Y]],ink,b*.74,[8,6]);
    }
  });
  return {Y,w};
}
