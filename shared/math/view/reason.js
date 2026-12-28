import { arrange,morph } from "./algebra.js";
import { readRegion } from "./reading.js";
import { group,label,line,dot } from "./draw.js";

// Keep both equations intact while moving to a new line. An arbitrary pause
// must never show a moving symbol as part of the wrong product or fraction.
export function derivation(ctx,p,m,steps,{x=380,y=174,size=49,width=690,gap=12,span=1.6}={}){
  const n=Math.max(0,steps.findLastIndex(([t])=>t<=m.t));
  const [start,,why]=steps[n];
  const row=i=>arrange(ctx,steps[i][1].map(([id,text,color])=>({id,text,color:p[color??"ink"]})),
    x,y,{size,gap,maxWidth:width});
  const k=n===0?1:m.range(start,start+span);
  const current=row(n);
  if(n>0&&k<1){
    const previous=row(n-1);
    group(ctx,{opacity:1-k,y:-76*k},()=>morph(ctx,previous,previous,0,p));
  }
  group(ctx,{opacity:k,y:76*(1-k)},()=>morph(ctx,current,current,0,p));
  const from=x-(steps.length-1)*18;
  for(let i=0;i<steps.length;i++){
    const u=from+i*36;
    if(i>0)line(ctx,[[u-36,y-93],[u,y-93]],i<=n?p.mark:p.grid,2);
    dot(ctx,u,y-93,i===n?8:5,i<=n?p.mark:p.soft);
  }
  if(why)group(ctx,{opacity:Math.max(0,k*2-1)},()=>{
    label(ctx,why,x,y+100,{color:p.other,size:29,max:width});
  });
}

// Numeric rows are intentionally distinct from the classes used for interactive proofs.
export function proofLines(ctx,p,m,rows,{top=57,gap=73,left=50,right=708,size=35}={}){
  for(const [i,[start,formula,reason]] of rows.entries()){
    const k=m.range(start,start+.9), y=top+gap*i;
    const active=!(rows[i+1]?.[0]<=m.t);
    group(ctx,{opacity:k,y:(1-k)*16},()=>{
      const width=(right-left)*(reason ? .62 : 1);
      label(ctx,formula,left,y,{color:active?p.mark:p.ink,size,align:"left",face:"Fraunces",max:width});
      readRegion(ctx,left,y-size*.63,width,size*1.26);
      if(reason)label(ctx,reason,right,y,{color:p.other,size:size*.7,align:"right",max:(right-left)*.34});
      line(ctx,[[left,y+gap*.5],[right,y+gap*.5]],p.grid,2);
    });
  }
}
