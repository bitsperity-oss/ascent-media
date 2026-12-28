import { group,label,line } from "./draw.js";
import { notation } from "./notation.js";
import { readRegion } from "./reading.js";

// A sequence of complete, independently typeset statements. Never splice
// tokens of two valid identities into a spurious equation during a fade.
export function mathLines(ctx,p,m,rows,{x=380,y=10,w=690,h=380,size=43,span=1.5}={}){
  const gap=h/rows.length;
  for(const [i,[start,formula,reason]] of rows.entries()){
    // At time zero a worksheet is already complete. Several initial
    // rows can share that cue. Only later entries need a fade.
    const k=start===0?1:m.range(start,start+span);
    if(!k)continue;
    const active=!(rows[i+1]?.[0]<=m.t);
    const v=y+gap*(i+.5);
    group(ctx,{opacity:k,y:12*(1-k)},()=>{
      const rect=notation(ctx,p,formula,reason?x-w/2:x,v,{size,align:reason?"left":"center",
        height:gap*.83,width:reason?w*.64:w,ink:active?p.mark:p.ink});
      readRegion(ctx,x-(reason?w:rect.width)/2,v-rect.height/2,rect.width,rect.height);
      if(reason)label(ctx,reason,x+w/2,v,{size:Math.min(size*.69,gap*.38),max:w*.325,align:"right",color:p.other});
      if(i)line(ctx,[[x-w/2,v-gap*.5],[x+w/2,v-gap*.5]],p.grid,1.8);
    });
  }
}
