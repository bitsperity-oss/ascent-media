import { random } from "../core/numbers.js";
import { group,dot,box,line } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { sprout } from "../view/garden.js";

// A row can reuse the same plant by ID through a turn, a thinning or a
// regrouping. Optional rings give edge plants a second, non-colour cue.
export function nursery(seed=208){
  const pots=Array.from({length:12},(_,i)=>layer(72,72,g=>{
    const r=random(seed+i*77);
    dot(g,36,39,31,"#351c1a55");
    dot(g,36,35,31,gradient(g.createLinearGradient(0,0,66,71),"#f1ae72","#9a533a","#7f351f"),"#69341e",1);
    dot(g,36,35,27,"#65351e","#ffcb89",1.3);
    for(let k=0;k<76;k++){
      const a=r()*Math.PI*2,l=Math.sqrt(r())*25;
      dot(g,36+Math.sin(a)*l,35+Math.cos(a)*l,.4+r()*2,k%2?"#af80547a":"#34150599");
    }
    sprout(g,36,35,32,i*70+seed);
  },1.65));
  return (ctx,x,y,id,{size=56,ring,opacity=1}={})=>{
    if(size<=0)return;
    group(ctx,{x,y,opacity,sx:size/72},()=>{
      ctx.drawImage(pots[Math.abs(id)%pots.length],-36,-36,72,72);
      if(ring){
        dot(ctx,0,0,33,null,ring,3.8);
        line(ctx,[[-6,-38],[6,-38]],ring,4.7);
      }
    });
  };
}
export function plantRack(w,h,seed=48){
  const image=layer(w,h,g=>{
    const rand=random(seed);
    box(g,1,1,w-2,h-2,gradient(g.createLinearGradient(0,0,w,h),"#905331","#714528","#4b2d1f"),14,"#432317");
    for(let i=0;i<1300;i++)dot(g,10+rand()*(w-20),10+rand()*(h-20),.4+rand()*1.7,i%2?"#3b1a0d63":"#f5c38140");
    line(g,[[6,h-12],[6,9],[w-9,9]],"#d29a65",3);
  },1.6);
  return (ctx,x,y)=>ctx.drawImage(image,x,y,w,h);
}
