import { label,box,line,group } from "./draw.js";
import { clamp,random } from "../core/numbers.js";

// Integer tiles in an axis-aligned courtyard. Leftovers stay visible, never rounded up.
export function paving(ctx,p,{cols,rows,side,x,y,unit,show=true,progress=1}){
  const w=cols*unit,h=rows*unit,a=side*unit;
  const nx=Math.floor(cols/side),ny=Math.floor(rows/side);
  const rng=random(12);
  box(ctx,x,y,w,h,p.soft,1,p.ink);
  for(let i=1;i<cols;i++)line(ctx,[[x+i*unit,y],[x+i*unit,y+h]],p.grid,1.3);
  for(let i=1;i<rows;i++)line(ctx,[[x,y+i*unit],[x+w,y+i*unit]],p.grid,1.3);
  for(let j=0;j<ny;j++) for(let i=0;i<nx;i++){
    const q=clamp(nx*ny*progress-(j*nx+i));
    const u=x+i*a,v=y+j*a;
    group(ctx,{opacity:q,y:(q-1)*15},()=>{
      box(ctx,u+1,v+1,a-2,a-2,"#8d5031",a*.047);
      box(ctx,u+1,v+1,a-3.5,a-4,["#dd9963","#ebb27b","#da8e59","#e4a775"][Math.floor(rng()*4)],a*.04);
      for(let t=0;t<Math.min(14,side*3);t++){
        const s=u+a*(.15+.68*rng()),z=v+a*(.15+.68*rng());
        line(ctx,[[s,z],[s+a*.05,z-.7]],"#7d452135",1.3);
      }
    });
  }
  if(show&&cols%side)line(ctx,[[x+nx*a,y],[x+nx*a,y+h]],p.other,3,[4,5]);
  if(show&&rows%side)line(ctx,[[x,y+ny*a],[x+w,y+ny*a]],p.other,3,[4,5]);
  label(ctx,cols,x+w/2,y-26,{size:31,color:p.ink});
  label(ctx,rows,x-19,y+h/2,{size:31,align:"right",color:p.ink});
  return {nx,ny,full:nx*ny,left:cols%side,bottom:rows%side};
}
