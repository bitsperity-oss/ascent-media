import { random } from "../core/numbers.js";
import { group,line,polygon,box,dot } from "../view/draw.js";
import { gradient,layer } from "../view/surface.js";
import { snowRidge,snowLight } from "./snow-ridge.js";
import { pine } from "./valley.js";

// One mountain silhouette. Reflections sample the same shoreline
// in narrow horizontal strips. Small ripples move, the horizon does not.
export function alpineLake({seed=213,horizon=225}={}){
  if(horizon<170||horizon>310)throw RangeError("Horizont prüfen");
  const randomAt=random(seed),sky=snowLight(seed);
  const ridge=(x,high)=>horizon-58-high+20*Math.sin(.014*x+1.4*high)
    -29*Math.cos(.009*x-.3*high)-13*Math.sin(.032*x+.14*high)-5*Math.sin(.098*x);
  const far=snowRidge(x=>ridge(x,54),{seed,width:760,height:350,depth:0});
  const near=snowRidge(x=>ridge(x,3),{seed:seed+5,width:760,height:350,depth:1});
  const shore=layer(760,horizon,c=>{
    sky(c,0);
    far(c,0,0);near(c,0,0);
    for(let i=0;i<2;i++){
      const y=x=>horizon-((x-393)/360)**2*52-18+17*i+5*Math.sin(x*.021+i*3);
      const points=Array.from({length:191},(_,k)=>[k*4,y(k*4)]);
      const color=i?"#153944":"#254953";
      polygon(c,[[0,horizon],...points,[760,horizon]],color);
      for(let j=0;j<147;j++){
        const x=randomAt()*760;
        pine(c,x,y(x)+4,10+randomAt()*(14+Math.abs(x-370)*.103),color,j+seed);
      }
    }
    line(c,[[0,horizon-2],[760,horizon-2]],"#f2dcc2",2);
  },1.65);
  const mist=layer(970,66,c=>{
    for(let i=0;i<58;i++){
      const x=40+randomAt()*890,y=19+randomAt()*36;
      group(c,{x,y,sx:5,sy:1},()=>{
        dot(c,0,0,22,gradient(c.createRadialGradient(0,0,0,0,0,22),"#fff5cd23","#e8fafa00"));
      });
    }
  },1.3);
  const glints=Array.from({length:69},()=>[randomAt()*792-18,randomAt(),randomAt()**2*46+4]);
  const ripples=Array.from({length:55},()=>[randomAt()*89,randomAt(),randomAt()*41+6]);
  return (ctx,time,{shade=0}={})=>{
    ctx.drawImage(shore,0,0,760,horizon);
    const h=400-horizon;
    group(ctx,{x:0,y:horizon,sy:-1,sx:1},()=>{
      for(let j=0;j<h;j+=3){
        const distance=j/h,depth=Math.min(horizon-4,j*.95);
        const dx=(2+distance*4)*Math.sin(j*.9+time*1.6)+2*Math.sin(j*3.1-time*1.1);
        ctx.drawImage(shore,0,(horizon-4-depth)*shore.height/horizon,shore.width,4*shore.height/horizon,
          dx-9,-j-3,778,3.8);
      }
    });
    box(ctx,0,horizon,760,h,gradient(ctx.createLinearGradient(0,horizon,0,400),
      "#567a8854","#1955687e","#163d4ad4"));
    for(const [x,k,w] of glints){
      const y=horizon+k*h,u=x+(k*6+3)*Math.sin(time*.6+x);
      line(ctx,[[u,y],[u+w,y]],"#faeddd50",.86+k*1.3);
    }
    for(const [x,k,w] of ripples){
      const y=horizon+k*h,u=577+(x-45)*(.2+1.5*k)+6*Math.sin(time*.72+x);
      line(ctx,[[u-w*.5,y],[u+w*.5,y]],"#ffc67966",1.3);
    }
    const drift=time*.128;
    ctx.drawImage(mist,-107+78*Math.sin(drift),horizon-47,970,66);
    if(shade)group(ctx,{opacity:shade},()=>box(ctx,0,0,760,400,"#173456bb"));
  };
}
