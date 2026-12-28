import { digitGroups } from "../models/digit-groups.js";
import { group,box,label } from "./draw.js";

export function digitCheck(ctx,p,n,tests,{reveal=()=>0,sum=0}={}){
  const tally=digitGroups(n);
  const parts=[...tally.digits].reverse();
  const dx=Math.min(80,595/parts.length);
  for(const [i,d] of parts.entries()){
    const x=380+dx*(i-(parts.length-1)/2);
    box(ctx,x-dx*.45,21,dx*.9,92,i===parts.length-1?p.glow:p.soft,8);
    label(ctx,d,x,68,{size:59,weight:600,color:p.ink});
  }
  group(ctx,{opacity:sum},()=>label(ctx,parts.join(" + ")+" = "+tally.sum,380,171,
    {size:42,color:p.ink,max:688}));
  const width=690/tests.length;
  for(const [i,d] of tests.entries()){
    const x=380+(i-(tests.length-1)/2)*width;
    const right=tally.fits[d];
    box(ctx,x-width*.45,220,width*.9,148,p.paper,13,p.grid);
    label(ctx,"durch "+d,x,258,{size:32,max:width*.81,color:p.ink});
    group(ctx,{opacity:reveal(i,d)},()=>{
      label(ctx,right?"ja":"nein",x,323,{size:44,weight:600,color:right?p.ink:p.mark});
    });
  }
}
