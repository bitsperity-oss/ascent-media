import { sowingBowl } from "../material/sowing-bowl.js";
import { layer,gradient } from "../view/surface.js";
import { boards } from "../material/jetty.js";
import { group,box,dot } from "../view/draw.js";
import { shareStacks } from "../view/share-stacks.js";
import { mix } from "../core/numbers.js";
import { toss } from "../core/motion.js";

// The actual observations become the dots. Each sprite retains its
// seed pattern and row identity until it fits in its destination.
export function bowlArray(data,{cols=10,seed=572}={}){
  const nrows=Math.ceil(data.count/cols);
  const step=Math.min(358/nrows,690/cols),r=step*.44;
  const place=i=>[380+(i%cols-(cols-1)/2)*step,200+(Math.floor(i/cols)-(nrows-1)/2)*step];
  const pot=sowingBowl(data.n,seed),table=boards(760,400,{planks:5,seed});
  const base=layer(760,400,ctx=>{
    table(ctx);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,760,0),
      "#452112db","#592e1888","#58312088","#482113db"));
  },1.65);
  const sprites=data.rows.map(row=>layer(86,86,ctx=>pot(ctx,43,43,39,row.bits),1.2));
  function paint(ctx,p,{start=()=>1,travel=()=>0,fade=0,focus=null,plot={}}={}){
    group(ctx,{opacity:1-fade},()=>ctx.drawImage(base,0,0,760,400));
    const pick=row=>row.k===focus;
    const dest=shareStacks(ctx,p,data,{...plot,pick,progress:row=>Number(travel(row)===1),
      top:p.ink,showTicks:travel(data.rows.at(-1))===1,guide:fade>.85});
    for(const row of data.rows){
      const amount=start(row),t=travel(row);
      if(t===1||amount===0)continue;
      const [x,y]=toss(place(row.i),dest.position(row),42,t),size=mix(r,dest.r,t)*amount;
      group(ctx,{x,y,sx:size/39},()=>{
        ctx.drawImage(sprites[row.i],-43,-43,86,86);
        if(t>.4)dot(ctx,0,0,39,(pick(row)?p.mark:p.other)+Math.round((t-.4)/.6*255).toString(16).padStart(2,"0"));
      });
    }
    return dest;
  }
  return {place,paint};
}
