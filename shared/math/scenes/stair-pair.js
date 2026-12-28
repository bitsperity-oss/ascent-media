import { stairTiles } from "../view/figurate.js";
import { group,label,line } from "../view/draw.js";
import { moss } from "../material/mosaic.js";
import { unfold } from "./unfold.js";

// Turn the copy at a distance. Even the farthest corner stays inside
// the right-hand disk. When it slides in, every row of the first stair
// ends exactly where the corresponding row of its complement begins.
export function stairPair(n,{alt,explain,start,finish,seed=192}){
  if(!(Number.isInteger(n)&&n>=1&&n<=12))throw RangeError("1 bis 12 Reihen wählen");
  const unit=Math.min(84,304/Math.hypot(n+1,n)),y=192;
  let backdrop;
  return unfold({paper:"dusk",body:365,develop:5.7,start,finish,alt,explain,
    draw({ctx,p,m,model,done,h}){
      backdrop??=moss(seed);
      group(ctx,{},()=>{
        ctx.beginPath();ctx.rect(0,0,760,h);ctx.clip();backdrop(ctx);
      });
      const step=(a,b)=>model.show?m.range(a,b):0;
      const join=step(3.55,5.25);
      const x=380+(unit/2)*(1-step(0,.92))-182*(step(0,.92)-join);
      stairTiles(ctx,n,{x,y,unit});
      stairTiles(ctx,n,{x:562-182*join,y,unit,angle:Math.PI*step(1.63,3.54),opacity:step(.92,1.56),mode:"blue"});
      if(done){
        const w=unit*(n+1),h=n*unit;
        const x=380+w/2+17,v=y-h/2-13;
        const text={size:30,color:p.ink,weight:600,halo:p.paper};
        line(ctx,[[380-w/2,v],[380+w/2,v]],p.ink,2.5);
        line(ctx,[[x,y-h/2],[x,y+h/2]],p.ink,2.5);
        label(ctx,n+1,380,v-22,text);
        label(ctx,n,x+31,y,text);
      }
    }});
}
