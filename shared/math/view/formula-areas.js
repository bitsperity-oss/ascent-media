import { observingFormula } from "./formula-scan.js";

function capture(ctx,node,x,y,w,h,paint){
  const state=observingFormula(ctx);
  if(!state||ctx.globalAlpha<.5)return paint?.();
  const t=state.inverse.multiply(ctx.getTransform());
  const point=(u,v)=>[t.a*u+t.c*v+t.e,t.b*u+t.d*v+t.f];
  const corners=[point(x,y),point(x+w,y),point(x+w,y+h),point(x,y+h)];
  const us=corners.map(v=>v[0]),vs=corners.map(v=>v[1]);
  const left=Math.min(...us),top=Math.min(...vs),right=Math.max(...us),bottom=Math.max(...vs);
  const parent=state.current;
  const visible=right>0&&bottom>0&&left<state.width&&top<state.height&&w>0&&h>0&&
    Math.abs(t.a*t.d-t.b*t.c)>0;
  const complete=visible&&left>=-.5&&top>=-.5&&right<=state.width+.5&&bottom<=state.height+.5;
  // Children retain their logical position even if a camera clips the
  // edge of a matrix. A completely hidden top-level formula is omitted.
  const part={node,corners,box:[left,top,right-left,bottom-top],children:[],visible,complete};
  if(parent)parent.children.push(part);
  else if(visible)state.items.push(part);
  state.current=part;
  try{return paint?.();}
  finally{
    if(parent&&!part.complete)parent.complete=false;
    state.current=parent;
  }
}

// Two-level fractions drawn with older rulers or with words as labels.
export function fractionArea(ctx,a,b,x,top,bottom,w,s){
  if(!observingFormula(ctx))return;
  const left=x-w/2;
  capture(ctx,{kind:"fraction",a,b},left,top-s/2,w,bottom-top+s,()=>{
    capture(ctx,a,left,top-s/2,w,s);
    capture(ctx,b,left,bottom-s/2,w,s);
  });
}

// During an algebraic rearrangement only the two settled layouts have a
// complete meaning. Never read a fleeting juxtaposition as an equality.
export function settledRow(ctx,layout){
  if(!observingFormula(ctx)||!layout.size)return;
  const terms=Array.from(layout.values()).sort((a,b)=>a.x-b.x);
  const a=terms[0],b=terms.at(-1),x=a.x-a.width/2;
  capture(ctx,terms.map(t=>t.text),x,a.y-a.size/2,b.x+b.width/2-x,a.size,()=>{
    for(const t of terms)capture(ctx,t.text,t.x-t.width/2,t.y-t.size/2,t.width,t.size);
  });
}

export function measuredBox(ctx,node,box){
  if(!observingFormula(ctx)||node?.kind==="color")return box;
  return {...box,draw(x,y){
    return capture(ctx,node,x,y-box.up,box.w,box.up+box.down,()=>box.draw(x,y));
  }};
}

export function formulaBlock(ctx,node,x,y,w,h,paint){
  if(!observingFormula(ctx))return paint?.();
  return capture(ctx,node,x,y,w,h,paint);
}
