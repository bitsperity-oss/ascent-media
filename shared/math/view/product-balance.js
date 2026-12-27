import { label,box,line } from "./draw.js";
import { decimal } from "./plot.js";
import { mix } from "../core/numbers.js";
import { gradient } from "./surface.js";

// Endpoints are exact. The fill during a pour preserves the sum at
// each sampled frame. The transfer need not stop at the two-way mean.
export function balanceBars(ctx,p,model,position,{view=[74,59,612,191],range,caption=true}={}){
  const [x,y,w,h]=view;
  const max=range??Math.max(...model.factors.map(v=>v.number()))*1.1;
  const i=Math.floor(position),s=model.steps[i];
  const final=model.steps.at(-1)?.after??model.factors;
  const state=s?s.before.map((v,k)=>mix(v.number(),s.after[k].number(),position-i)):final.map(x=>x.number());
  const dx=w/state.length,baseline=y+h;
  let product=1;
  for(const [j,v] of state.entries()){
    const H=h*v/max,x0=x+(j+.5)*dx;
    const ink=s&&[s.small,s.large].includes(j)?p.mark:p.other;
    const paint=gradient(ctx.createLinearGradient(x0-.28*dx,0,x0+.28*dx,0),ink,ink+"ae",ink);
    box(ctx,x0-.29*dx,baseline-H,.58*dx,H,paint,4);
    label(ctx,decimal(v,3),x0,baseline+24,{size:23,color:p.ink,max:dx-7});
    product*=v;
  }
  const level=baseline-model.mean.number()*h/max;
  line(ctx,[[x-9,level],[x+w+9,level]],p.ink,2.7,[5,6]);
  label(ctx,"Mittel ≈ "+decimal(model.mean.number(),3),x+w,y-29,{size:24,color:p.ink,align:"right"});
  line(ctx,[[x,baseline],[x+w,baseline]],p.ink,2.5);
  if(caption)label(ctx,"Produkt ≈ "+decimal(product,5),380,baseline+79,{size:34,color:p.mark});
}
