import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { landscape } from "./valley.js";
import { grain } from "./fibre.js";
import { bloom } from "./flower.js";

function bell(ctx,x,y,r,angle){
  group(ctx,{x,y,sx:r/34,angle},()=>{
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.bezierCurveTo(-19,3,-17,27,-32,37);
    ctx.quadraticCurveTo(-26,39,-20,36);
    ctx.quadraticCurveTo(-12,46,-7,44);
    ctx.quadraticCurveTo(1,36,7,43);
    ctx.quadraticCurveTo(15,46,22,36);
    ctx.quadraticCurveTo(26,38,31,34);
    ctx.bezierCurveTo(16,28,21,4,0,0);
    ctx.fillStyle=gradient(ctx.createLinearGradient(-24,29,25,11),"#554286","#9f8adc","#dec7ff","#8f7ace","#564b90");
    ctx.fill();ctx.strokeStyle="#453562";ctx.lineWidth=1.3;ctx.stroke();
    for(let i=-1;i<=1;i++){
      ctx.beginPath();ctx.moveTo(i*4,4);
      ctx.quadraticCurveTo(i*15,21,i*18,38);
      ctx.strokeStyle="#5946877a";ctx.lineWidth=1.2;ctx.stroke();
    }
    ellipse(ctx,0,37,22,4.7);ctx.fillStyle="#61519a";ctx.fill();
    for(const i of [-1,0,1]){
      const q=[i*6,48-Math.abs(i)*3];
      line(ctx,[[0,35],q],"#f5e0bb",1.8);
      dot(ctx,...q,2.4,"#ffe9a8");
    }
    for(const i of [-1,0,1])line(ctx,[[0,-2],[i*9,5],[i*14,13]],"#416541",2.4);
  });
}
function sprig(ctx,x,y,h,sway,dir){
  group(ctx,{x,y,sx:h/280*dir,sy:h/280,angle:sway*dir},()=>{
    const shift=v=>v*v*22-18*v;
    const stem=Array.from({length:34},(_,i)=>[shift(i/33),-i/33*266]);
    line(ctx,stem,"#1d4e33",4.4);
    line(ctx,stem,"#75984a",2);
    for(let j=0;j<6;j++){
      const side=j%2?1:-1;
      group(ctx,{x:shift(j/7),y:-22-j*27,angle:side*.8,sx:1-j*.07},()=>{
        ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-17,-34,-10,-40,1,-76);
        ctx.quadraticCurveTo(20,-44,0,0);
        ctx.fillStyle=gradient(ctx.createLinearGradient(-9,-42,12,-42),"#1d5138","#62843b","#b1b94c");
        ctx.fill();
        line(ctx,[[0,0],[1,-71]],"#bfc75e",1);
      });
    }
    for(const [a,b,x,y,r,d] of [[-2,-131,-62,-156,27,.56],[0,-179,55,-207,32,-.49],[3,-218,-50,-235,24,.4],[4,-253,35,-271,20,-.44]]){
      ctx.beginPath();ctx.moveTo(a,b);ctx.bezierCurveTo(a,b-29,x*.8,y-22,x,y);
      ctx.strokeStyle="#466b31";ctx.lineWidth=3.1;ctx.stroke();
      bell(ctx,x,y,r,d+sway);
    }
  });
}
export function bellMeadow(seed=141){
  const sky=landscape(),r=random(seed);
  const air=layer(760,400,ctx=>{
    sky(ctx,760,400,"dawn",seed);
    for(let i=0;i<380;i++){
      const x=r()*760,y=256+155*r(),h=(y-202)*(.24+r()*.4);
      line(ctx,[[x,y],[x+10,y-h*.63],[x+27*r(),y-h]],i%2?"#aec15f":"#577638",2+r()*2);
      if(i%11===2)bloom(ctx,x,y-h,h*.14,{n:9});
    }
    for(const [x,h,d] of [[-12,203,1],[202,160,-1],[413,184,1],[652,156,-1],[705,244,1]])sprig(ctx,x,404,h,.05,d);
    grain(ctx,9,seed);
  },1.6);
  return (ctx,t)=>{
    ctx.drawImage(air,0,0,760,400);
    for(const [x,h,d] of [[70,295,-1],[253,376,1],[495,271,-1],[769,291,1]]){
      sprig(ctx,x,423,h,.075*Math.sin(t*.84+x)-.035,d);
    }
    for(let i=0;i<38;i++){
      const y=380-(i*47+t*(3+i%6))%357;
      dot(ctx,(63*i+22*Math.cos(i+t*.42))%760,y,1+i%4*.41,"#fff9c9b9");
    }
  };
}

// A five-lobed corolla seen from above. Its centre is the counted point.
export function corolla(ctx,x,y,r,phase=0){
  group(ctx,{x,y,sx:r,angle:phase},()=>{
    const coords=Array.from({length:51},(_,i)=>{
      const a=i/50*Math.PI*2,s=.79+.17*Math.cos(5*a);
      return [s*Math.cos(a),s*Math.sin(a)];
    });
    ctx.beginPath();
    for(const q of coords)ctx.lineTo(...q);
    ctx.closePath();
    ctx.fillStyle=gradient(ctx.createRadialGradient(0,.1,.02,0,0,1),"#4c3587","#9785d2","#ede1ff");
    ctx.fill();ctx.lineWidth=.08;ctx.strokeStyle="#392d65";ctx.stroke();
    dot(ctx,0,0,.2,"#ffe8a3");
  });
}
