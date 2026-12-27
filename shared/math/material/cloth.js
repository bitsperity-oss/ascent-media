import { gradient } from "../view/surface.js";
import { group,line } from "../view/draw.js";

// A translucent linen curtain. Its hem, warp threads and slanting sunlight
// use the same local displacement so the light follows the cloth.
export function linen(ctx,w,h,t,{y=0,light=true}={}){
  const shift=12*Math.sin(.63*t)+3*Math.sin(t*1.1);
  const hem=u=>y+8*Math.sin(.017*(u-shift))+.035*u;
  const warp=(u,z)=>u+shift*(1+z*.003)+7*Math.sin(z*.012+u/140+t*.66);
  if(light)group(ctx,{opacity:.43},()=>{
    for(let i=0;i<8;i++){
      const a=i*w/8-60;
      const start=warp(a,hem(a));
      const g=gradient(ctx.createLinearGradient(start,0,start+85,0),"#fff5b900","#fff9d6c9","#fff5b900");
      ctx.save();
      ctx.transform(1,0,.33,1,0,0);
      ctx.fillStyle=g;ctx.fillRect(start,hem(a),90,h);
      ctx.restore();
    }
  });
  group(ctx,{},()=>{
    const edge=Array.from({length:80},(_,i)=>{const u=(i-5)*w/68;return [warp(u,hem(u)),hem(u)];});
    ctx.beginPath();ctx.moveTo(-2,-10);
    for(const a of edge)ctx.lineTo(...a);
    ctx.lineTo(w+5,-10);ctx.closePath();
    ctx.fillStyle="#fff6daac";ctx.fill();
    line(ctx,edge,"#fff9dcdc",4);
    ctx.clip();
    for(let i=-12;i<w/4+16;i++){
      const u=i*4;
      const pts=Array.from({length:8},(_,j)=>{
        const z=(y+80)*j/7-8;
        return [warp(u,z),z];
      });
      line(ctx,pts,i%22<5?"#9a73551c":"#fffce84d",i%7===0?2:4.7);
    }
    for(let j=0;j<y+45;j+=4)line(ctx,[[0,j],[w,j+4]],"#fffdea50",1);
  });
}
