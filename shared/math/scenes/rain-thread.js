import { beech } from "../material/rain.js";
import { drop,rings } from "../material/ripple.js";
import { glow } from "../material/fireflies.js";
import { intervalStrands } from "../view/interval-strands.js";
import { gradient,layer } from "../view/surface.js";
import { line,dot,group,box } from "../view/draw.js";
import { random,mix,clamp } from "../core/numbers.js";

export function rainThread(data,{seed=235,limits=[9.5,14.5]}={}){
  const grove=beech([[179,93],[134,196],[95,283]],seed);
  const bg=layer(760,400,ctx=>{
    grove(ctx);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,690,400),"#0d2f2c55","#0b252cb4","#0923279c","#082a2ce4"));
  },1.65);
  const rand=random(seed);
  const rain=Array.from({length:116},()=>[rand()*812,rand()*424,rand(),rand()]);
  const board=intervalStrands(data.rows,data.mu,{limits,view:[53,46,654,287]});
  const gold="#ffdc86",wet="#8cf4e5",red="#ff9b72";
  return (ctx,p,m,{extent=0,tension=1,opening=0,accent=0}={})=>{
    const time=m.reduced?0:m.t,x=board.x;
    ctx.drawImage(bg,0,0,760,400);
    for(const [a,b,q,r] of rain){
      const v=(b+(52+72*r)*time)%424-12,u=a-v*.13;
      line(ctx,[[u,v],[u-q*2,v+q*15]],q>.76?"#c0f8ec43":"#9bccd337",.6+q*.5);
    }
    for(const [i,[u,v]] of [[179,93],[134,196],[95,283]].entries()){
      const cycle=4.3+.6*i;
      const t=(time+1.3*i)%cycle;
      const fall=clamp((t-cycle+2)/.88);
      if(t<cycle-1.12)drop(ctx,u,v+3+(375-v)*fall*fall,2+Math.min(1,t/1.2)*5,{stretch:1+.16*fall});
      else rings(ctx,u,376,45,t-cycle+1.12,{duration:1.04});
    }
    const end=389*tension;
    if(tension){
      line(ctx,[[x,0],[x,end]],"#f9ba4661",9);
      line(ctx,[[x,0],[x,end]],gold,3.5);
      line(ctx,[[x-1.4,0],[x-1.4,end]],"#fffaded9",1.3);
      if(tension<1)glow(ctx,x,end,24,gold);
      else{
        const b=1+Math.sin(1.6*time);
        drop(ctx,x,382,7+b);
      }
    }
    const y=({y,i})=>mix(171+38*i,y,opening);
    const active=item=>clamp(extent-item.i);
    const opacity=item=>item.hit?1-.69*accent:1;
    board.paint(ctx,p,{thread:0,ink:wet,miss:red,pin:gold,curve:mix(13,5.2,opening),
      active,moveY:y,opacity,join:true,width:mix(4.4,2.6,opening),radius:mix(7,4.2,opening),dashed:false});
    for(const item of board.items){
      const t=extent-item.i;
      if(t<=0||t>=1)continue;
      const v=y(item),b=clamp(2*t);
      group(ctx,{opacity:1-t*t},()=>{
        glow(ctx,item.mid,v,21,item.hit?wet:red);
        for(const x of [item.left,item.right])dot(ctx,mix(item.mid,x,t),v,b*3,"#fff9d2");
      });
    }
    return board;
  };
}
