import { label,box,line,group,arrow } from "./draw.js";
import { decimal } from "./plot.js";

// Each column is one observation. Keep its axis label, unit and cells aligned
// while an observation is being revealed, hidden or compared with a neighbour.
export function table(ctx,p,rows,{x=40,y=80,width=680,h=78,key=168,active=-1,tone=p.mark,
  show=()=>1,size=32,missing="?",rule}={}){
  const n=rows[0]?.length-1;
  if(!n||!(width>key)||rows.some(row=>row.length!==n+1))throw new Error("Unvollständige Tabelle");
  const w=(width-key)/n;
  const col=i=>x+key+w*(i+.5),row=j=>y+h*(j+.5);
  for(const [j,[name,...data]] of rows.entries()){
    box(ctx,x,y+j*h,width,h-3,j%2?p.soft:p.grid,7);
    label(ctx,name,x+16,row(j),{color:p.ink,size:size*.86,align:"left",max:key-30});
    for(const [i,d] of data.entries()){
      const hot=Array.isArray(active)?active.includes(i):active===i;
      const a=show(i,j,d);
      line(ctx,[[col(i)-w/2,y+j*h+5],[col(i)-w/2,y+(j+1)*h-8]],p.grid,2);
      if(hot)box(ctx,col(i)-w*.46,y+j*h+5,w*.92,h-13,p.paper,7,tone);
      group(ctx,{opacity:a},()=>{
        label(ctx,d==null?missing:typeof d==="number"?decimal(d):d,col(i),row(j),
          {size,max:w*.84,color:hot?tone:p.ink,weight:hot?600:500});
      });
    }
  }
  if(rule){
    const {from,to,labels,opacity=1}=rule;
    group(ctx,{opacity},()=>{
      for(const [j,value] of labels.entries()){
        const v=j===0?y-15:y+h*rows.length+15;
        arrow(ctx,[col(from),v],[col(to),v],tone,3,13);
        label(ctx,value,(col(from)+col(to))/2,v+(j===0?-25:25),{size:size*.85,color:tone});
      }
    });
  }
  return {col,row,w};
}
