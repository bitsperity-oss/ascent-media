import { group,label,line,box } from "./draw.js";

// Rows always specify the first coordinate, columns the second.
// A lens across a row and a column identifies a single ordered pair.
export function pairGrid({rows,cols=rows,x=78,y=58,cell=50,gap=3}){
  const center=(i,j)=>[x+(j+.5)*cell,y+(i+.5)*cell];
  const index=(u,v)=>{
    const i=Math.floor((v-y)/cell),j=Math.floor((u-x)/cell);
    if(i<0||i>=rows.length||j<0||j>=cols.length)return null;
    return [rows[i],cols[j]];
  };
  function paint(ctx,p,{head,content,fill=()=>p.soft,outline=()=>null,focus,fade=()=>1,size=cell*.5}={}){
    const header=head??((a,isRow)=>label(ctx,a,0,0,{size,color:isRow?p.mark:p.other}));
    for(const [i,a] of rows.entries()){
      group(ctx,{x:x-cell*.54,y:center(i,0)[1]},()=>header(a,true,i));
      for(const [j,b] of cols.entries()){
        const [u,v]=center(i,j);
        if(!i)group(ctx,{x:u,y:y-cell*.54},()=>header(b,false,j));
        group(ctx,{x:u,y:v,opacity:fade(a,b,i,j)},()=>{
          const r=(cell-gap)/2;
          box(ctx,-r,-r,r*2,r*2,fill(a,b,i,j),Math.min(11,cell*.12),outline(a,b,i,j));
          if(content)content(a,b,i,j);
          else label(ctx,a+" | "+b,0,0,{size:cell*.32,color:p.ink});
        });
      }
    }
    if(focus){
      const i=rows.indexOf(focus[0]),j=cols.indexOf(focus[1]);
      if(i<0||j<0)return;
      const [u,v]=center(i,j);
      // Follow both edges of each lane. A guide through the centre would
      // bisect the numbers (or specimens) that lead to the selected pair.
      for(const d of [-.439,.439]){
        const du=d*cell;
        if(j)line(ctx,[[x,v+du],[u-cell*.49,v+du]],p.mark,2.4);
        if(i)line(ctx,[[u+du,y],[u+du,v-cell*.49]],p.other,2.4);
      }
      box(ctx,u-cell*.5,v-cell*.5,cell,cell,null,6,p.ink);
    }
  }
  return {center,index,paint};
}
