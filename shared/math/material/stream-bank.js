import { random } from "../core/numbers.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { line,group,dot } from "../view/draw.js";
import { pebble } from "./stone.js";
import { frond } from "./botany.js";
import { bloom } from "./flower.js";
import { grain } from "./fibre.js";

const tau=2*Math.PI;
function shore(ctx,rng,w,h,side){
  group(ctx,{x:side===1?0:w,sx:side,sy:1},()=>{
    const reach=y=>64+34*Math.sin(y*.012+side)+13*Math.cos(y*.025+2)+17*Math.cos(y*.006-3);
    for(let i=0;i<38;i++){
      const y=i*16-14,r=11+31*rng();
      pebble(ctx,12+i*3,reach(y)+r*(.35+1.5*rng()),y,r);
    }
    for(let k=0;k<8;k++){
      const path=Array.from({length:98},(_,i)=>{
        const y=i*h/97;
        return [reach(y)+27+5*k+2.9*Math.sin(y*.087+k/2),y];
      });
      line(ctx,path,k%3===0?"#c5f9cf45":"#4eaf933e",.6+rng());
    }
    ctx.beginPath();ctx.moveTo(-2,-2);
    for(let i=0;i<=h+1;i+=2)ctx.lineTo(reach(i),i);
    ctx.lineTo(-2,h+2);ctx.closePath();
    ctx.fillStyle="#273323";ctx.fill();
    for(let i=0;i<40;i++){
      const y=16*i-20,r=16+rng()*32;
      pebble(ctx,20+i*5,reach(y)-r*.46,y,r);
    }
    for(let i=0;i<570;i++){
      const y=rng()*h,r=1.5+10*rng()**2;
      dot(ctx,rng()*(reach(y)+4),y,r,["#344824","#172e25","#607736","#688445","#afaf4c","#4e6736"][i%6]+"cc");
    }
    for(let i=0;i<13;i++){
      const y=rng()*(h+90)-45,x=-23+41*rng();
      const a=(i%2?.54:-.97)+(rng()-.5)*.81;
      const len=67+118*rng();
      group(ctx,{opacity:.43,x:5,y:9},()=>frond(ctx,x,y,len,a,159+i));
      frond(ctx,x,y,len,a,159+i);
    }
    const flowers=side===1?[[71,78,25],[94,102,13],[27,116,17],[72,421,14],[59,451,21],[98,433,11]]:
      [[42,295,23],[63,262,12],[88,306,14],[29,325,9],[48,77,14]];
    for(const [x,y,r] of flowers){
      dot(ctx,x+3,y+6,r,"#14281e70");
      bloom(ctx,x,y,r,{n:6+Math.floor(4*rng()),color:r>17?"pearl":"sky",rotation:rng()*tau});
    }
  });
}

// The center is kept still for a calibrated overlay. Only the surface
// glints drift. Rocks, washes, grain and fronds are rasterized once.
export function streamBank(seed=185){
  const w=820,h=536,rng=random(seed);
  const base=layer(w,h,ctx=>{
    ctx.fillStyle=gradient(ctx.createLinearGradient(94,0,615,h),"#2b6c66","#163e3e","#0c2731","#255251");
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<440;i++){
      const x=rng()*w,y=rng()*h;
      const deep=1-Math.abs(x-410)/410;
      group(ctx,{opacity:.12+.5*(1-deep)**2},()=>pebble(ctx,i,x,y,6+32*rng()));
    }
    ctx.fillStyle=gradient(ctx.createRadialGradient(410,240,5,410,266,430),"#041e2af3","#063132d4","#155455b7","#4f9b7a56");
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<530;i++){
      const x=rng()*w,y=rng()*h,sw=Math.abs(x-410)/410;
      const a=12+rng()*61;
      const flow=Array.from({length:17},(_,j)=>{
        const t=y+a*j/16;
        return [x+6*Math.sin(.024*t+x/72)+2*Math.sin(.057*t+.11*x)+.07*(t-y),t];
      });
      group(ctx,{opacity:.06+.21*sw**3},()=>line(ctx,flow,i%3?"#8ae3b4":"#022125",.5+rng()**3*3.2));
    }
    for(let i=0;i<14;i++){
      const y=rng()*h,x=i%2?rng()*118:w-156*rng();
      ctx.fillStyle=gradient(ctx.createRadialGradient(x,y,0,x,y,108),"#fce29b47","#9efac923","#86edb800");
      ctx.fillRect(x-109,y-109,218,218);
    }
    for(const side of [1,-1])shore(ctx,rng,w,h,side);
    ctx.fillStyle=gradient(ctx.createRadialGradient(396,271,211,400,273,475),"#182b2200","#0e242517","#05192077");
    ctx.fillRect(0,0,w,h);
    grain(ctx,13,seed,1);
  },1.6);
  const foam=Array.from({length:98},(_,i)=>({x:i%2?100+109*rng():w-100-111*rng(),y:rng()*h,
    speed:9+18*rng(),phase:tau*rng(),r:.5+1.6*rng()}));
  return function(ctx,time=0){
    ctx.drawImage(base,0,0,w,h);
    for(const k of foam){
      const y=(k.y+time*k.speed)%(h+18)-9;
      const x=k.x+6*Math.sin(y*.024+k.x/72)+2*Math.sin(y*.057+.11*k.x);
      group(ctx,{opacity:.29+.23*Math.sin(time*1.35+k.phase)},()=>{
        ellipse(ctx,x,y,k.r,1.56*k.r,.1);
        ctx.fillStyle="#fffbd3";ctx.fill();
      });
    }
  };
}
