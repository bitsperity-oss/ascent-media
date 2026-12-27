import { patterns } from "../models/bernoulli.js";
import { seedTray } from "../material/seed-tray.js";
import { mix } from "../core/numbers.js";
import { group,label,line } from "../view/draw.js";

// Vertical position within a column follows the original binary order.
// All rectangles retain their slots, including the two extreme columns.
export function trayColumns(n,{tray=seedTray(n),x=37,w=686,y=313,height=266}={}){
  const paths=patterns(n);
  const totals=Array.from({length:n+1},(_,k)=>paths.filter(r=>r.k===k).length);
  const pitch=w/(n+1),dy=Math.min(height/Math.max(...totals),pitch*.38);
  const width=Math.min(pitch*.86,(58*n+20)*dy/92);
  const center=k=>x+pitch*(k+.5);
  const slot=({k,rank})=>[center(k),y-dy*(rank+.5)];
  function draw(ctx,p,{start,amount=()=>1,focus=null,counts=true,opacity=1,axes=true}={}){
    if(axes)group(ctx,{opacity},()=>{
      line(ctx,[[x,y],[x+w,y]],p.ink,2.1);
      for(const [k,count] of totals.entries()){
        label(ctx,"X = "+k,center(k),y+31,{size:25,color:k===focus?p.mark:p.ink});
        if(counts)label(ctx,count,center(k),y-dy*count-19,{size:29,color:p.mark,weight:600});
      }
    });
    for(const row of paths){
      const [x,y]=slot(row),[a,b,d]=start?start(row):[x,y,width];
      const k=amount(row);
      group(ctx,{opacity:focus!==null&&row.k!==focus ? .43 : 1},()=>{
        tray(ctx,mix(a,x,k),mix(b,y,k),mix(d,width,k),row.bits,{active:focus===row.k});
      });
    }
  }
  return {paths,totals,slot,draw};
}
