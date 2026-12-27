import { random } from "../core/numbers.js";
import { gradient, layer } from "../view/surface.js";

// A frond drawn from a spine and alternating leaflets, also used in the plant-growth chapters.
export function frond(ctx, x, y, length, angle, seed = 12) {
  const rand = random(seed), bend = (rand()-0.35)*length*0.42;
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  const position = t => [t*length,Math.sin(t*2.7)*bend];
  ctx.strokeStyle="#706d39";
  ctx.lineWidth=length*0.006;
  ctx.beginPath();
  for(let i=0;i<=60;i++) ctx.lineTo(...position(i/60));
  ctx.stroke();
  for (let i=0;i<38;i++){
    const t=0.1+i*0.023, side=i%2 ? 1 : -1;
    const [u,v]=position(t);
    const s = length*0.29*(0.66+rand()*0.22)*Math.pow(Math.sin(Math.PI*t),0.63)*(1.3-t);
    ctx.save();
    ctx.translate(u,v);
    ctx.rotate(Math.atan(bend*2.7/length*Math.cos(t*2.7))+side*(1.16-0.6*t+0.16*rand()));
    const b = s*0.15;
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.bezierCurveTo(s*0.21,-b,s*0.56,-b*0.7,s,b*0.65);
    ctx.bezierCurveTo(s*0.53,b,s*0.25,b,0,0);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-b,0,b),"#385a40","#567448","#819152","#a8ab63");
    ctx.globalAlpha=0.77+rand()*0.22;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.quadraticCurveTo(s*0.55,-0.2*b,s,b*0.65);
    ctx.strokeStyle="#d6cc8090";
    ctx.lineWidth=Math.max(0.5,s*0.012);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

export function fern() {
  const spray=layer(500,260,ctx=>{
    frond(ctx,517,35,442,2.77,42);
    frond(ctx,488,-42,342,2.97,67);
    frond(ctx,535,75,283,2.51,13);
  },1.5);
  spray.className="fern";
  spray.setAttribute("aria-hidden","true");
  return spray;
}
