import { mountainAir } from "./valley.js";
import { grain } from "./fibre.js";
import { layer,gradient } from "../view/surface.js";
import { line,box } from "../view/draw.js";
import { random } from "../core/numbers.js";

// The actual waterline has a known ordinate. Only the landscape is
// refracted by the ripples. Mathematical overlays reflect isometrically.
export function mirrorWater({seed=347,width=760,horizon=200,light="night"}={}){
  const sky=layer(width,horizon,c=>{
    mountainAir(c,width,horizon,light,seed);
    grain(c,8,seed);
  },2);
  const k=sky.height/horizon;
  const rand=random(seed+17);
  const trails=Array.from({length:87},()=>({
    x:rand()*width,y:horizon*(1+rand()),w:rand()*61,r:rand()*7,phase:rand()*6.28
  }));
  return (ctx,time=0,{wind=1}={})=>{
    ctx.drawImage(sky,0,0,width,horizon);
    ctx.save();ctx.translate(0,horizon);ctx.scale(1,-1);
    for(let i=0;i<horizon;i+=2){
      const h=Math.min(2,horizon-i),y=horizon-i-h;
      const d=(i/horizon)**1.39*(6*Math.sin(time*1.1+i*.7)+13*Math.cos(time*.7-i*.196))*wind;
      ctx.drawImage(sky,0,y*k,sky.width,h*k,d,-i-h,width,h+.35);
    }
    ctx.restore();
    box(ctx,0,horizon,width,horizon,gradient(ctx.createLinearGradient(0,horizon,0,horizon*2),
      "#588a962a","#1457556b","#051736a1"));
    for(const s of trails){
      const x=s.x+s.r*Math.sin(time+s.phase)*wind;
      line(ctx,[[x,s.y],[x+s.w,s.y]],"#fafce82b",.73+s.r*.15);
    }
    line(ctx,[[0,horizon],[width,horizon]],"#fff2ac9b",1.3);
  };
}
