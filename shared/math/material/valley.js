import { gradient, layer } from "../view/surface.js";
import { group, polygon, line, dot } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { grain } from "./fibre.js";

export function pine(ctx,x,y,h,color,seed=182) {
  const rand=random(seed);
  group(ctx,{x,y,sx:h,sy:h},()=>{
    polygon(ctx,[[-0.014,0],[0,-1],[0.015,0]],color);
    const pts=[[0,-1]];
    for(let i=1;i<13;i++){
      const a=i/13, b=-1+0.9*a;
      pts.push([a*(0.1+rand()*0.1),b],[a*(0.05+rand()*0.06),b-0.032]);
    }
    for(let i=12;i>0;i--){
      const a=i/13, b=-1+0.9*a;
      pts.push([-a*(0.11+rand()*0.1),b],[-a*(0.05+rand()*0.06),b-0.035]);
    }
    polygon(ctx,pts,color);
  });
}

const light = {
  dawn:["#b5cbc7","#ffebbc","#fff0ae","#d4ba91","#9ca885","#607e67","#295549","#173d38"],
  lake:["#9dc5c9","#ecf1da","#fbe7ac","#b6c8b7","#90b7ad","#559592","#276b70","#113e48"],
  night:["#112434","#375363","#e8e5c4","#344d5c","#263e4d","#183547","#12293b","#0a1a29"],
  autumn:["#f5c69d","#ffe5b8","#fceb9f","#d49b6a","#ad754a","#835548","#574234","#243732"],
};

export function mountainAir(ctx,w,h,mode="dawn",seed=52) {
  const colors=light[mode], rng=random(seed);
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,0,h*0.68),colors[0],colors[1]);
  ctx.fillRect(0,0,w,h);
  if(mode==="night") {
    for(let j=0;j<125;j++) dot(ctx,w*rng(),h*0.65*rng(),rng()**2*1.6,"#fffbd49a");
  }
  const sun=[w*0.79,h*0.32];
  dot(ctx,...sun,h*0.37,gradient(ctx.createRadialGradient(...sun,h*0.08,...sun,h*0.37),colors[2]+"55",colors[2]+"00"));
  dot(ctx,...sun,h*0.102,colors[2]);
  const ridge=(f,k)=>h*(0.455 + k*0.094 - (f-0.51)**2*0.45 + 0.075*Math.sin(f*9+seed+k*7) +
    0.041*Math.sin(f*17+k*2) + 0.022*Math.cos(21*f+k) + 0.01*Math.sin(f*61+k));
  for(let k=0;k<5;k++){
    const color=colors[k+3], line=[];
    for(let i=0;i<=130;i++) line.push([w*i/130,ridge(i/130,k)+h*rng()*0.008]);
    polygon(ctx,[[0,h],...line,[w,h]],color);
    if(k>=2) {
      for(let j=0;j<160;j++){
        const f=rng();
        pine(ctx,w*f,ridge(f,k)+0.01*h,h*(0.015+0.013*k)*(0.35+rng()),color,seed+j);
      }
    }
  }
  for(const [x,h1] of [[0.02,0.64],[0.08,0.49],[0.14,0.34],[0.9,0.36],[0.97,0.56]]) pine(ctx,w*x,1.08*h,h*h1,colors[7],132+x*1000);
}
export function pond(ctx,w,h,y,t,p){
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,y,0,h),p.soft,p.other);
  ctx.fillRect(0,y,w,h-y);
  const rng=random(115);
  for(let j=0;j<58;j++){
    const x=w*rng()+4*Math.cos(1.7*t+j), v=y+(h-y)*rng();
    line(ctx,[[x,v],[x+w*0.12*rng(),v]],p.paper+"5e",0.7+rng());
  }
}

// Each work keeps at most one bitmap per scene family. No per-frame grain or random flicker.
export function landscape() {
  let key,air;
  return (ctx,w,h,mode,seed=52)=>{
    const next=[w,h,mode,seed].join("/");
    if(next!==key) {
      air=layer(w,h,g=>{mountainAir(g,w,h,mode,seed); grain(g,10,57);},1.6);
      key=next;
    }
    ctx.drawImage(air,0,0,w,h);
  };
}
