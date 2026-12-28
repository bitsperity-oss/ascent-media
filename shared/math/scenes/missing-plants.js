import { seedbed } from "../material/seedbed.js";
import { group,dot,line,label,box } from "../view/draw.js";
import { unfold } from "./unfold.js";

// The known prefix is drawn with the very same seed in both beds.
// Two covering boards hide only whole columns. Opening them shows
// two logically possible extremes, never newly obtained data.
export function missingPlants(bits,{cols=10,rows=10,seed=519,start,finish,alt,explain}){
  if(![cols,rows].every(n=>Number.isSafeInteger(n)&&n>1&&n<=12)||
    !Array.isArray(bits)||!bits.length||bits.length>=cols*rows||bits.length%rows||
    !Array.from(bits).every(b=>b===0||b===1))throw RangeError("Bekannte Spalten vollständig belegen");
  const side=Math.floor(320/Math.max(cols,rows));
  const w=cols*side,h=rows*side,closed=bits.length/rows*side,missing=cols*rows-bits.length;
  const n=bits.reduce((a,b)=>a+b,0),beds=[];
  return unfold({paper:"linen",body:h+82,develop:3.85,start,finish,alt,explain,
    draw({ctx,p,m,model,done}){
      for(const i of [0,1]){
        const left=192+376*i-w/2;
        const open=model.show?m.range(.48+i*.81,2.7+i*.81):0;
        beds[i]??=seedbed(cols,rows,j=>(bits[j]??i)?"green":"seed",{side,seed});
        group(ctx,{x:left,y:59},()=>{
          beds[i].draw(ctx);
          if(open<1){
            const width=w-closed,y=-open*h;
            group(ctx,{},()=>{
              ctx.beginPath();ctx.rect(closed-1,0,width+2,h);ctx.clip();
              box(ctx,closed,y,width,h,p.soft,2,p.ink);
              for(let k=0;k<rows;k++)line(ctx,[[closed,y+k*side],[w,y+k*side]],p.ink+"39",1.3);
              for(const x of [closed+8,w-8])for(const q of [y+8,y+h-8])dot(ctx,x,q,3,p.ink);
            });
          }
          line(ctx,[[closed,0],[closed,h]],p.glow,3.8,[7,6]);
        });
        const title=done?(i?"Höchstens ":"Mindestens ")+(n+i*missing):i?"Möglichkeit B":"Möglichkeit A";
        label(ctx,title,left+w/2,28,{size:31,color:p.ink,max:331});
      }
    }});
}
