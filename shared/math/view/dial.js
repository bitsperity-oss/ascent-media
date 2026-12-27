import { group,dot,line,label } from "./draw.js";

// Fractions of a turn, clockwise from twelve. The scale never follows the hand.
export function dial(ctx,p,x,y,r,turn,{ticks=12,readout,face=p.paper,hand=p.mark}={}){
  group(ctx,{x,y},()=>{
    dot(ctx,0,0,r,face,p.ink,3);
    const tau=2*Math.PI;
    const pos=(n,d)=>[d*r*Math.sin(tau*n),-d*r*Math.cos(tau*n)];
    if(turn>0){
      const u=turn%1||1;
      ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r*.91,-tau/4,tau*(u-.25));ctx.closePath();
      ctx.fillStyle=p.glow;ctx.fill();
    }
    for(let i=0;i<ticks;i++){
      const full=(4*i)%ticks===0;
      line(ctx,[pos(i/ticks,.97),pos(i/ticks,full?.74:.87)],p.ink,full?3:1.6);
    }
    line(ctx,[[0,0],pos(turn,.82)],hand,r*.065);
    dot(ctx,0,0,r*.085,p.ink);
    if(readout!==undefined)label(ctx,readout,0,r+30,{color:p.ink,size:28,max:r*3});
  });
}
