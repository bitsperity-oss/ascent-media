import { unfold } from "./unfold.js";
import { table } from "../view/table.js";

// A column stays a pair. The two arrow captions can be different, for
// instance when comparing direct and inverse proportionality. Marked
// entries keep a question mark until the calculation is complete.
export function pairTable(rows,{alt,explain,start,finish,paper="linen",from=0,to=rows[0].length-2,
  arrows,hidden=[[1,to]],key=177,develop}){
  const n=rows[0].length-1;
  const col=i=>Number.isSafeInteger(i)&&i>=0&&i<n;
  if(n<2||n>8||rows.length!==2||rows.some(r=>r.length!==n+1)||!col(from)||!col(to)||from===to||
    hidden.some(([r,i])=>![0,1].includes(r)||!col(i))||arrows&&arrows.length!==2)
    throw Error("Paarige Werte, Ziel und verdeckte Felder prüfen");
  const blank=rows.map((r,j)=>r.map((v,k)=>hidden.some(([y,x])=>x===k-1&&y===j)?null:v));
  return unfold({alt,explain,start,finish,paper,develop,body:273,
    draw({ctx,p,progress,done}){
      table(ctx,p,done?rows:blank,{x:34,y:64,width:692,h:74,size:36,key,active:progress===0?to:[from,to],
        rule:arrows?{from,to,labels:arrows,opacity:Math.min(1,progress*3)}:undefined});
    }});
}
