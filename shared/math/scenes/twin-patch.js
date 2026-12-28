import { group,dot,polygon,line } from "../view/draw.js";
import { doublePatch } from "../models/strip-cut.js";
import { paperGarden } from "./paper-garden.js";

const cream="#fff7d4",gold="#ffcb64",ink="#123b36";
export function twinPatch(base,top,height,run,{unit=50,x=380,y=174,seed}={}){
  const pair=doublePatch(base,top,height,run);
  const {stage,patch}=paperGarden(seed);
  const map=([u,v])=>[x+(u-pair.center[0])*unit,y-(v-pair.center[1])*unit];
  const shape=pair.patch.map(map),whole=pair.whole.map(map);
  const M=map(pair.center);
  function paint(ctx,t,{mark=1,opacity=1,outline=false}={}){
    stage(ctx);
    patch(ctx,shape,{edge:cream});
    if(outline)polygon(ctx,whole,null,"#ffffd991",2);
    group(ctx,{opacity},()=>{
      patch(ctx,pair.copy(t).map(map),{edge:gold,tint:"#f5be3459",
        anchor:shape[0],angle:-Math.PI*t,shade:5+16*Math.sin(Math.PI*t)});
    });
    group(ctx,{opacity:mark},()=>{
      line(ctx,[shape[1],shape[2]],cream,3,[9,8]);
      dot(ctx,...M,10,gold,ink,3.8);
    });
  }
  return {paint,shape,whole,M,area:pair.area};
}
