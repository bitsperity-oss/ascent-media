import { group } from "./draw.js";
import { readRegion } from "./reading.js";

// One observation keeps its rim while a whole population changes order.
// Include the rim in the given footprint. Two edges keep it recognisable
// over a pale board, a dark bed and in the space between them.
export function followPiece(ctx,x,y,w,h,{oval=false,opacity=1}={}){
  const stroke=Math.max(2.1,Math.min(3.2,w*.04));
  const pad=stroke*.95;
  group(ctx,{x,y,opacity},()=>{
    ctx.beginPath();
    if(oval)ctx.ellipse(0,0,w/2-pad,h/2-pad,0,0,Math.PI*2);
    else ctx.roundRect(-w/2+pad,-h/2+pad,w-pad*2,h-pad*2,4.2);
    ctx.strokeStyle="#113b37";ctx.lineWidth=2*pad;ctx.stroke();
    ctx.strokeStyle="#ffe184";ctx.lineWidth=stroke;ctx.stroke();
    readRegion(ctx,-w/2,-h/2,w,h);
  });
}
