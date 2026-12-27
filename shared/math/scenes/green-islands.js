import { sowingBowl } from "../material/sowing-bowl.js";
import { boards } from "../material/jetty.js";
import { frond } from "../material/botany.js";
import { shareStacks } from "../view/share-stacks.js";
import { box,label } from "../view/draw.js";
import { gradient,layer } from "../view/surface.js";

export function greenIslands(seed=132){
  const pots=new Map();
  const bench=boards(302,400,{planks:4,seed});
  const base=layer(302,400,ctx=>{
    bench(ctx);
    box(ctx,0,0,302,400,gradient(ctx.createLinearGradient(0,0,294,400),"#4c281651","#79331822","#522715ba"));
    frond(ctx,278,-6,154,2.83,541);
    frond(ctx,-18,302,124,1.18,321);
    frond(ctx,326,380,122,-2.14,53);
  },1.6);
  return function({ctx,p,m,data,from,count},{axis="count",stepLimit=31,move=1}={}){
    const {n,rows}=data;
    if(!pots.has(n))pots.set(n,sowingBowl(n,seed));
    const last=rows.at(-1),pot=pots.get(n);
    ctx.drawImage(base,0,0,302,400);
    box(ctx,282,0,490,400,p.paper,20);
    const x=141,y=175;
    pot(ctx,x,y,122,last.bits,{growth:i=>from===count?1:m.stagger(i,.32/n,0,.49)});
    box(ctx,24,319,233,54,"#193723ee",17,"#d4b989");
    label(ctx,last.k+" von "+n,x,346,{color:p.ink,size:29,weight:550});
    label(ctx,count===1?"1 Schale":count+" Schalen",519,39,{color:p.ink,size:31,face:"Fraunces"});
    const progress=row=>{
      if(row.i<from)return 1;
      const t=.42+.66*(row.i-from)/Math.max(1,count-from-1);
      return m.range(t,t+.53);
    };
    shareStacks(ctx,p,data,{view:[323,94,400,207],counts:axis==="count",axis,
      axisSize:axis==="count"?23:20,guide:n<=12,progress,stepLimit,
      source:move?()=>[x,y]:null,pick:row=>row===last});
    label(ctx,axis==="count"?"Keimlinge je Schale":"Anteil je Schale",523,371,{size:26,color:p.ink});
  };
}
