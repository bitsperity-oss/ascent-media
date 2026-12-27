import { random } from "../core/numbers.js";
import { ellipse, gradient, layer } from "../view/surface.js";
import { grain } from "./fibre.js";

export function wood(ctx,w,h,seed=1367) {
  const rng = random(seed);
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,w,h),"#edbf85","#e5ae70","#cd8746","#c68547","#b2753c");
  ctx.fillRect(0,0,w,h);
  // Growth rings bend at a knot. Long fibres remain attached to the board when it resizes.
  const kx = w*0.77, ky = h*0.15;
  for(let i=0;i<Math.round(h*1.75);i++){
    const sy = rng()*h*1.3-h*0.15, amp=0.4+rng()*1.8;
    const dark = rng()>0.33;
    ctx.strokeStyle = dark ? "#53240b" : "#fff3c9";
    ctx.globalAlpha = dark ? 0.02+rng()*0.13 : 0.04+rng()*0.25;
    ctx.lineWidth = 0.3 + rng()**5 * (dark ? 2.7 : 1.9);
    const a=sy*0.02;
    ctx.beginPath();
    for(let x=-2; x<w+8; x+=6){
      const offset=(x-kx)/(0.14*w), delta=(sy-ky)/(0.17*h);
      const bulge=delta*0.117*h*Math.exp(-offset*offset-delta*delta*2);
      const y=sy+bulge+Math.sin(3*x/w+a)*7+Math.sin(x/w*12-a*3)*amp+Math.sin(x*0.021+sy*0.31)*1.3+rng()*0.7;
      ctx.lineTo(x,y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha=1;
  grain(ctx,13,51+seed,2.5);
}

export function dish(ctx,cx,cy,rx,ry) {
  ctx.save();
  ctx.translate(cx,cy);
  ctx.scale(rx,ry);
  ellipse(ctx,0,0,1.024);
  ctx.lineWidth=0.012;
  ctx.strokeStyle=gradient(ctx.createLinearGradient(0,-1,0,1),"#502300a6","#b16621aa","#ffebaecc");
  ctx.stroke();
  ellipse(ctx,0,0,1);
  ctx.clip();
  ctx.fillStyle=gradient(ctx.createLinearGradient(-0.18,-1,0.18,1),"#45210cda","#63260684","#6a2c115e","#993f0f3f","#ffdb954b");
  ctx.fillRect(-1,-1,2,2);
  ctx.fillStyle=gradient(ctx.createRadialGradient(0.13,0.25,0.49,-0.08,-0.06,1.09),
     "#fad6a228","#d984361d","#5d2c0f35","#4319097a","#331004ad");
  ctx.fillRect(-1,-1,2,2);
  for(let i=0;i<12;i++){
    ellipse(ctx,0.002*i,0.011*i,0.99-i*0.04);
    ctx.strokeStyle=i%2 ? "#4c2b080d" : "#ffe79915";
    ctx.lineWidth=0.015;
    ctx.stroke();
  }
  ctx.restore();
}

export function tray(w,h,ratio,bowls) {
  return layer(w,h,ctx=>{
    ctx.beginPath();
    ctx.roundRect(0,0,w,h,Math.min(w,h)*0.1);
    ctx.save();
    ctx.clip();
    wood(ctx,w,h);
    ctx.restore();
    ctx.lineWidth=5;
    ctx.strokeStyle=gradient(ctx.createLinearGradient(0,0,w,h),"#ffe8b5","#d29451","#7a421c");
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(9,9,w-18,h-18,Math.min(w,h)*0.08);
    ctx.lineWidth=1.1;
    ctx.strokeStyle="#77341273";
    ctx.stroke();
    for(const {x,y,rx,ry} of bowls) dish(ctx,x,y,rx,ry);
  },ratio);
}
