import { clamp } from "../core/numbers.js";
import { box,line } from "./draw.js";

// Emphasise an existing quantity without ever animating a false height.
// base and tip are canvas coordinates. Their order preserves the sign.
// For a changing quantity, sample the model first and pass its actual tip.
export function fixedBar(ctx,x0,x1,base,tip,ink,{phase=1,fill=ink,opacity=1,outline=1.9,cap=3}={}){
  if(tip===base||x0===x1)return;
  const u=clamp(phase),alpha=ctx.globalAlpha;
  ctx.save();
  try{
    ctx.globalAlpha=alpha*clamp(opacity)*(.08+.92*u);
    box(ctx,Math.min(x0,x1),Math.min(base,tip),Math.abs(x1-x0),Math.abs(base-tip),fill);
    ctx.globalAlpha=alpha*(.4+.6*u);
    if(outline>0)line(ctx,[[x0,base],[x0,tip],[x1,tip],[x1,base]],ink,outline);
    if(cap>0)line(ctx,[[x0,tip],[x1,tip]],ink,cap);
  }finally{ctx.restore();}
}
