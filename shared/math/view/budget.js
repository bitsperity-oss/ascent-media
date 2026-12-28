import { group,label,line,box } from "./draw.js";
import { decimal } from "./plot.js";
import { mix } from "../core/numbers.js";

// Track the same unit width through roof, delivery and inventory. Uncollected
// water is never subtracted from the stock. Overflow is a separate exit.
export function budget(ctx,p,balance,{separate=1,add=1,spill=1,show=true}={}){
  const values=Object.fromEntries(Object.entries(balance).map(([k,v])=>[k,v.number()]));
  const {gross,lost,inlet,stock,overflow,available}=values;
  const u=508/Math.max(1,gross,stock+inlet);
  const x=184;
  function bar(y,amount,fill,opacity=1,shift=0){
    if(!amount)return;
    group(ctx,{opacity},()=>{
      const a=x+shift*u,w=amount*u;
      box(ctx,a,y,w,53,fill);
      for(let i=1;i<amount&&i<80;i++)line(ctx,[[a+i*u,y],[a+i*u,y+53]],p.paper+"80",1);
      box(ctx,a,y,w,53,null,0,p.ink);
    });
  }
  function note(y,t,v,ink=p.ink,opacity=1){
    group(ctx,{opacity},()=>{
      label(ctx,t,26,y+12,{color:ink,align:"left",size:23,max:141});
      if(show)label(ctx,decimal(v,3)+" l",26,y+44,{color:ink,align:"left",size:26,max:147,weight:600});
    });
  }
  note(35,"Regen",gross);
  bar(35,inlet,p.other);
  bar(35,lost,p.other,1,inlet);
  const a=mix(35,137,separate);
  bar(a,inlet,p.other,separate);
  bar(a,lost,p.mark,separate,inlet);
  note(137,"Zulauf",inlet,p.other,separate);
  if(lost>0)group(ctx,{opacity:(separate-.94)/.06},()=>{
    const q=x+(inlet+lost/2)*u;
    label(ctx,"Verlust"+(show?"   "+decimal(lost,3)+" l":""),Math.min(639,q),108,{color:p.mark,size:24,max:198});
    line(ctx,[[q,124],[q,137]],p.mark,2.1);
  });
  const b=mix(137,275,add);
  bar(b,inlet-overflow,p.other,add,stock);
  bar(b,stock,p.glow,add);
  if(stock)group(ctx,{opacity:add},()=>{
    label(ctx,"Vorrat"+(show?"   "+decimal(stock,2)+" l":""),x,355,{color:p.ink,size:23,align:"left"});
  });
  if(overflow)group(ctx,{opacity:spill},()=>{
    bar(b,overflow,p.mark,1,available);
    label(ctx,"Überlauf "+decimal(overflow)+" l",707,355,{color:p.mark,size:23,align:"right"});
  });
  note(275,"Im Fass",available,p.ink,add);
}
