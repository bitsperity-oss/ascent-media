import { group,box,label,line } from "./draw.js";
import { layer,gradient } from "./surface.js";
import { random } from "../core/numbers.js";
import { grain } from "../material/fibre.js";
import { corolla } from "../material/bellflower.js";

// Locations and actual counts belong to the same grid. Repeated sampling
// never changes the population or the position of a single flower.
export function meadow(values,cols,{cell=70,seed=72,edge=false}={}){
  if(!values.length||values.length%cols||values.some(n=>!Number.isInteger(n)||n<0||n>25))throw new RangeError("Raster und Blütenzahlen prüfen");
  const w=cols*cell,h=values.length/cols*cell,r=random(seed);
  const x=i=>i%cols*cell,y=i=>Math.floor(i/cols)*cell;
  const g=layer(w,h,ctx=>{
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,w,h),edge?"#d1bf77":"#8ca25a","#6d894a","#4a7146");
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<values.length*85;i++){
      const X=w*r(),Y=h*r(),l=cell*(.03+.09*r());
      line(ctx,[[X,Y],[X+l*r(),Y-l]],i%2?"#dbef9752":"#1c452b47",cell*.018);
    }
    values.forEach((value,i)=>{
      const count=Math.ceil(Math.sqrt(value)),s=cell/(count+.24);
      for(let j=0;j<value;j++){
        const a=j%count,b=Math.floor(j/count);
        const d=Math.min(count,value-b*count);
        const u=(a-.5*(d-1))+(r()-.5)*.24,v=b-.5*(Math.ceil(value/count)-1)+(r()-.5)*.18;
        corolla(ctx,x(i)+cell/2+u*s,y(i)+cell/2+v*s,.40*Math.min(cell*.42,s),r()*6);
      }
    });
    grain(ctx,10,seed);
  },1.7);
  function paint(ctx,p,left,top,{selected=null,numbers=0,grid=1,ink="#fff8d5"}={}){
    group(ctx,{x:left,y:top},()=>{
      ctx.drawImage(g,0,0,w,h);
      values.forEach((n,i)=>{
        const chosen=!selected||selected.includes(i);
        if(!chosen)box(ctx,x(i),y(i),cell,cell,"#112d2b99");
        if(grid)group(ctx,{opacity:grid},()=>box(ctx,x(i),y(i),cell,cell,null,0,"#fffde0a5"));
        if(selected&&chosen){
          ctx.strokeStyle=ink;ctx.lineWidth=3.5;ctx.strokeRect(x(i)+2,y(i)+2,cell-4,cell-4);
        }
        const t=typeof numbers==="function"?numbers(i):numbers;
        if(t&&chosen)group(ctx,{opacity:t},()=>{
          box(ctx,x(i)+.23*cell,y(i)+.23*cell,cell*.54,cell*.54,p.paper,cell*.19);
          label(ctx,n,x(i)+cell*.5,y(i)+cell*.5,{size:cell*.39,color:p.ink,weight:600});
        });
      });
    });
  }
  return {w,h,cell,paint,middle:i=>[x(i)+cell/2,y(i)+cell/2]};
}
