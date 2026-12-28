import { measuredBox,formulaBlock } from "./formula-areas.js";
import { readRegion } from "./reading.js";
import { typeset } from "./notation.js";
import { group,line } from "./draw.js";

// Grid cells share row baselines and column centres. The column vector
// and the augmented matrix use the same fitting and fraction rules.
export const matrix=(rows,options={})=>({rows,...options});
export const col=(items,options)=>matrix(items.map(x=>[x]),options);
function grid(ctx,cells,s,ink,bar){
  if(!cells.length||!cells[0].length||cells.some(row=>row.length!==cells[0].length))throw RangeError("Rechteckige Matrix erwartet");
  const values=cells.map(row=>row.map(x=>typeset(ctx,x,s,ink)));
  const widths=values[0].map((_,i)=>Math.max(...values.map(row=>row[i].w)));
  const sizes=values.map(row=>[Math.max(...row.map(a=>a.up)),Math.max(...row.map(a=>a.down))]);
  const dx=.62*s,dy=.145*s,lead=.46*s;
  const w=2*lead+widths.reduce((a,b)=>a+b)+(widths.length-1)*dx;
  const h=.14*s+sizes.flat().reduce((a,b)=>a+b)+(values.length-1)*dy;
  return {w,up:h/2,down:h/2,draw(x,y){
    for(const side of [1,-1]){
      const u=side>0?x+lead-.12*s:x+w-lead+.12*s;
      line(ctx,Array.from({length:33},(_,i)=>{
        const k=i/32;
        return [u-side*.285*s*4*k*(1-k),y+h*(k-.5)];
      }),ink,.054*s);
    }
    let top=y-h/2+.07*s;
    for(const [j,row] of values.entries()){
      let left=x+lead;
      for(const [i,t] of row.entries()){
        if(bar===i&&j===0)line(ctx,[[left-dx/2,y-h/2],[left-dx/2,y+h/2]],ink,.05*s);
        t.draw(left+(widths[i]-t.w)/2,top+sizes[j][0]);left+=widths[i]+dx;
      }
      top+=sizes[j][0]+sizes[j][1]+dy;
    }
  }};
}
export function arrayMath(ctx,p,items,x,y,{size=41,width=700,height=380,ink=p.ink}={}){
  const boxes=items.map(v=>v.rows?measuredBox(ctx,v,grid(ctx,v.rows,size*.89,v.ink??ink,v.bar)):typeset(ctx,v,size,ink));
  const pad=.22*size,w=boxes.reduce((n,a)=>n+a.w,0)+(boxes.length-1)*pad;
  const up=Math.max(...boxes.map(v=>v.up)),down=Math.max(...boxes.map(v=>v.down));
  const k=Math.min(1,width/w,height/(up+down));
  group(ctx,{x,y,sx:k},()=>{
    formulaBlock(ctx,items,-w/2,-(up+down)/2,w,up+down,()=>{
      let u=-w/2;
      for(const part of boxes){
        part.draw(u,(up-down)/2);
        u+=part.w+pad;
      }
    });
  });
  readRegion(ctx,x-k*w/2,y-k*(up+down)/2,k*w,k*(up+down));
  return {width:w*k,height:(up+down)*k};
}
