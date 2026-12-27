import { line,box,label,group } from "./draw.js";
import { decimal } from "./plot.js";

// Each row is a complete experiment. The scale may zoom in on small
// probabilities but shares its zero and maximum across all rows.
export function missBars(ctx,p,goal,rows,{max=1,name=r=>"n = "+r.n,progress=()=>1,digits=4}={}){
  const limit=goal.limit.number();
  if(!rows.length||rows.length>7||!(max>0&&max<=1)||!(limit<=max)||
      rows.some(r=>!(r.miss.number()<=max)))throw RangeError("Ausschnitt für die Versuche prüfen");
  const x=147,w=439,end=x+w,cut=x+limit/max*w,d=286/rows.length;
  label(ctx,"Kein Treffer",x,38,{size:29,color:p.ink,align:"left"});
  label(ctx,"Grenze   "+decimal(limit*100,4)+" %",709,38,{size:25,color:p.mark,align:"right"});
  for(const [i,row] of rows.entries()){
    const y=70+d*(i+.5),ink=row.enough?p.other:p.mark,amt=row.miss.number();
    label(ctx,name(row),x-15,y,{size:26,max:115,align:"right",color:p.ink});
    box(ctx,x,y-14,w,28,p.grid,3);
    const t=progress(i);
    box(ctx,x,y-14,w*t*amt/max,28,ink,2);
    group(ctx,{opacity:t},()=>label(ctx,decimal(amt*100,digits)+" %",727,y,{size:23,align:"right",max:132,color:ink}));
  }
  line(ctx,[[cut,72],[cut,358]],p.ink,2.7,[5,6]);
  for(const [u,v] of [[x,0],[end,max]])label(ctx,decimal(v*100,3)+" %",u,378,{size:22,color:p.ink});
}
