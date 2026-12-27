import { group,label,line,box } from "../view/draw.js";
import { tile } from "../models/dissection.js";
import { piece } from "../view/pieces.js";
import { lengths } from "./square.js";

// Inclusion and exclusion, not a physical negative area. Each hatch
// belongs to a full strip. Crosshatching identifies double subtraction.
export function crossedStrips(ctx,p,{side=8,cut=3,x=108,y=79,unit=34,
  first=1,second=1,corner=0,grid=1,sideText="x",cutText=String(cut),restText="x − "+cutText,
  result="",cornerText="",remaining=1}={}){
  if(!(side>cut&&cut>0&&unit>0))throw RangeError("Zwei positive Teilstücke erwartet");
  const w=side*unit,d=cut*unit,r=w-d;
  piece(ctx,p,tile("all",0,0,side,side),{x,y,unit,grid});
  lengths(ctx,p,x,y,r,d,{left:restText,right:cutText});
  line(ctx,[[x,y+w+9],[x+w,y+w+9]],p.ink,1.8);
  label(ctx,sideText,x+w/2,y+w+30,{color:p.ink,size:24});
  function hatch(v,ink,a,b,width,height,slope){
    group(ctx,{opacity:v},()=>{
      box(ctx,a,b,width,height,ink+"43",0,ink);
      ctx.clip();
      for(let j=-height;j<=width+height;j+=12)
        line(ctx,[[a+j,b],[a+j+slope*height,b+height]],ink,2.1);
    });
  }
  hatch(first,p.other,x,y,w,d,1);
  hatch(second,p.mark,x+r,y,d,w,-1);
  group(ctx,{opacity:corner},()=>{
    box(ctx,x+r,y,d,d,p.glow+"ef",0,p.ink);
    label(ctx,cornerText,x+r+d/2,y+d/2,{color:p.ink,size:31,face:"Fraunces",max:d*.89});
  });
  group(ctx,{opacity:remaining},()=>{
    box(ctx,x,y+d,r,r,null,0,p.ink);
    if(result){
      box(ctx,x+6,y+d+r/2-26,r-12,52,p.paper+"ec",9);
      label(ctx,result,x+r/2,y+d+r/2,{size:31,color:p.ink,face:"Fraunces",max:r-18});
    }
  });
  return {x:x+r+d/2,y:y+d/2,unit};
}
