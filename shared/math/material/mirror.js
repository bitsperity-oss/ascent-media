import { gradient,layer } from "../view/surface.js";
import { group,line } from "../view/draw.js";
import { random } from "../core/numbers.js";

// Keep the mathematical drawing intact above the bank. Reflect a second
// rendering into turbulent water. Both use the same scene state and clock.
export function mirrorWater({width=760,height=400,bank=243,seed=163}={}){
  if(!(bank>0&&bank<height))throw new RangeError("Ufer außerhalb des Bilds");
  const pool=height-bank,buffer=layer(width,bank,()=>{},1.6);
  const surface=buffer.getContext("2d"),rand=random(seed);
  const flecks=Array.from({length:63},()=>[rand()*width,rand()*pool,rand()*31,rand()]);
  return (ctx,draw,{time=0,tint="#13374a",wave=1,opacity=.71}={})=>{
    surface.clearRect(0,0,width,bank);
    group(surface,{},()=>draw(surface,width,bank));
    ctx.drawImage(buffer,0,0,width,bank);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,bank,0,height),tint,"#0b192c");
    ctx.fillRect(0,bank,width,pool);
    group(ctx,{x:0,y:bank,sy:-1,sx:1,opacity},()=>{
      // Map horizontal strips into the mirror. Slight overlap absorbs
      // subpixel seams when embedded in small or high-DPI player windows.
      for(let d=0;d<pool;d+=2){
        const q=d/pool,dx=wave*q*(4*Math.sin(d*.7+time*2)+7*Math.cos(d*.3-time*1.7));
        const source=buffer.height*(1-q);
        const delta=buffer.height*Math.min(2,pool-d)/pool;
        ctx.drawImage(buffer,0,source-delta,buffer.width,delta,dx-1,-d-2.2,width+2,2.4);
      }
    });
    for(const [x,d,w,a] of flecks){
      const u=x+wave*5*Math.sin(d+time*.85),y=bank+d;
      line(ctx,[[u,y],[u+w,y]],a>.5?"#fff0c72c":"#07182969",a+.65);
    }
    line(ctx,[[0,bank],[width,bank]],"#b9dece70",1.3);
  };
}
