import { beech } from "../material/rain.js";
import { greenhouse,rainfallOverRoof,cask } from "../material/greenhouse.js";
import { crystal } from "../material/crystal.js";
import { track,linear } from "../core/motion.js";
import { clamp } from "../core/numbers.js";
import { interpolate } from "../models/plane.js";
import { group,dot,box,line,trace } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";

// The greenhouse is the one from the first school year. It also supplies
// the image refracted twice across a spherical bead of water. The tracked
// point is a tracer, not a promise that a droplet stays intact in the pipe.
export function roofJourney(){
  const leaves=beech([[376,46],[121,192],[557,-27]]);
  const garden=greenhouse();
  const world=layer(760,400,g=>{garden(g);cask(g,{fill:.4});},1.6);
  const lens=crystal(world,{index:1.333,size:388});
  const zoom=track([0,1.08],[5,1.65],[10,2.38],[17,2.02],[23,1.18]);
  const ridge=[210,48.5],eave=[338,129],touch=interpolate(ridge,eave,.31);
  const channel=[eave,[406,111],[432,113],[432,156],[460,156],[460,176]];
  function bead(ctx,m){
    leaves(ctx);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,680,200),"#0d302953","#12353512","#e6bd5d2f"));
    const r=128-3*m.range(3.2,5.1),f=m.range(4.5,7.4,t=>t*t);
    const y=202+14*m.range(1,5)+302*f;
    if(f<.068){
      const w=12*(1-f/.068),top=y-r;
      ctx.beginPath();
      ctx.moveTo(361,54);
      ctx.bezierCurveTo(380-w,62,380-w,top-5,344,top+9);
      ctx.lineTo(415,top+9);
      ctx.bezierCurveTo(380+w,top-4,380+w,64,398,57);
      ctx.quadraticCurveTo(382,52,361,54);
      ctx.fillStyle=gradient(ctx.createLinearGradient(360,0,398,0),"#d4f5d6e0","#307973db","#cdeedca9");
      ctx.fill();ctx.strokeStyle="#f5ffdcc4";ctx.lineWidth=1.6;ctx.stroke();
    }
    lens(ctx,380,y,r);
    dot(ctx,380,y,r,null,"#d4fff4cc",1.3);
    for(const [x,v,a] of [[121,210,14],[554,23,29],[314,32,9]])lens(ctx,x,v,a);
  }
  function roof(ctx,m){
    const t=m.reduced?1:m.t,z=m.at(zoom);
    const run=m.range(5.2,10.4,t=>t*t);
    const k=m.range(10.4,18,linear);
    const stop=trace(channel,k);
    const onRoof=interpolate(touch,eave,run);
    const at=k>0?stop.at(-1):onRoof;
    const point=[at[0],at[1]-62*(1-m.range(1.7,5.2,t=>t*t))+41*m.range(18,19.5,t=>t*t)];
    const x=clamp(380-z*point[0],760*(1-z),0),y=clamp(197-z*point[1],400*(1-z),0);
    group(ctx,{x,y,sx:z},()=>{
      garden(ctx);
      box(ctx,0,0,760,400,"#1e404a33");
      rainfallOverRoof(ctx,t,.73);
      cask(ctx,{t,stream:m.range(10,16),fill:.32+m.range(12,23)*.07});
      group(ctx,{opacity:m.range(0,2)-m.range(19.5,21)},()=>{
        line(ctx,[touch,onRoof,...stop],"#ffee9e",1.85);
        const halo=gradient(ctx.createRadialGradient(...point,1,...point,18),"#fff5acaf","#f9d07800");
        dot(ctx,...point,18,halo);
        dot(ctx,...point,5.2,"#fbd678","#754223",1);
        dot(ctx,point[0]-1.4,point[1]-1.4,2,"#fffee6");
      });
    });
  }
  return {bead,roof};
}
