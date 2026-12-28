import { fractionArea,settledRow } from "./formula-areas.js";
import { clamp, mix } from "../core/numbers.js";
import { group, label, box, line } from "./draw.js";

// Glyphs keep an ID when they change position. A missing ID really leaves the expression.
export function arrange(ctx,terms,x,y,{gap=9,size=35,maxWidth=Infinity}={}) {
  ctx.save();
  ctx.font="500 "+size+"px Fraunces,Georgia,serif";
  const widths=terms.map(t=>ctx.measureText(t.text).width);
  ctx.restore();
  const length=widths.reduce((s,w)=>s+w+gap,0)-gap;
  const factor=Math.min(1,maxWidth/length);
  let u=x-length*factor/2;
  const result=new Map();
  terms.forEach((t,i)=>{
    const w=widths[i]*factor;
    if(result.has(t.id)) throw new Error("Gleiche Zeichen-ID in einer Formel");
    result.set(t.id,{...t,x:u+w/2,y,size:size*factor,width:w});
    u+=w+gap*factor;
  });
  return result;
}
export function morph(ctx,from,to,t,p,{height=26}={}) {
  t=clamp(t);
  if(!t||t===1)settledRow(ctx,t?to:from);
  const ids=new Set([...from.keys(),...to.keys()]);
  for(const id of ids){
    const a=from.get(id)??to.get(id), b=to.get(id)??a;
    const dx=Math.abs(a.x-b.x);
    const bend=Math.sin(t*Math.PI)*Math.min(height,dx*0.27)*(a.x>b.x?1:-1);
    const x=mix(a.x,b.x,t), y=mix(a.y,b.y,t)+bend;
    const alpha=(!from.has(id)? t : !to.has(id)?1-t:1);
    const draw=(term,opacity)=>group(ctx,{opacity},()=>{
      label(ctx,term.text,x,y,{color:term.color??p.ink,size:mix(a.size,b.size,t),face:"Fraunces"});
    });
    if(a.text===b.text && a.color===b.color) draw(a,alpha);
    else {
      // Changing glyphs cross the baseline in succession. Never superpose two numerals.
      group(ctx,{y:-t*0.52*a.size},()=>draw(a,clamp(1-2*t)*alpha));
      group(ctx,{y:(1-t)*0.52*b.size},()=>draw(b,clamp(2*t-1)*alpha));
    }
  }
}

export function fractionBar(ctx, x, y, w, h, parts, filled, p, color=p.other) {
  if(!Number.isInteger(parts) || parts<1) throw new RangeError("Ganze Teile erwartet");
  box(ctx,x,y,w,h,p.soft,0);
  box(ctx,x,y,w*clamp(filled/parts),h,color);
  for(let i=1;i<parts;i++){
    const a=x+i*w/parts;
    line(ctx,[[a,y],[a,y+h]],p.paper,1.8);
  }
  box(ctx,x,y,w,h,null,1,p.ink);
}
export function fraction(ctx,num,den,x,y,p,size=24){
  ctx.save();
  ctx.font="500 "+size+"px Fraunces,Georgia,serif";
  const w=Math.max(ctx.measureText(num).width,ctx.measureText(den).width)+12;
  ctx.restore();
  fractionArea(ctx,num,den,x,y-size*.68,y+size*.68,w,size);
  label(ctx,num,x,y-size*0.68,{color:p.ink,size,face:"Fraunces"});
  label(ctx,den,x,y+size*0.68,{color:p.ink,size,face:"Fraunces"});
  line(ctx,[[x-w/2,y],[x+w/2,y]],p.ink,1.8);
}
