import { random } from "../core/numbers.js";
import { openRadius } from "../models/regrowth.js";
import { clearing } from "./clearing.js";
import { dot,line,group } from "../view/draw.js";
import { ellipse,gradient,layer } from "../view/surface.js";

// Share the same forest in every aperture. There is a measured circular
// plot inside the forest, and a distinct inner line for unoccupied land.
export function treeLine(seed=671){
  const forest=clearing(seed),rnd=random(seed);
  const canopy=layer(324,324,c=>{
    group(c,{x:0,y:-16,sx:1.04},()=>forest(c));
    group(c,{},()=>{
      c.beginPath();c.rect(162,0,162,324);c.clip();
      group(c,{x:-436,y:-16},()=>forest(c));
    });
    // The crowns meet at the seam in the middle.
    for(let i=0;i<2410;i++){
      const x=324*rnd(),y=324*rnd();
      ellipse(c,x,y,1+rnd()*3,.7+rnd(),rnd()*Math.PI);
      c.fillStyle=i%4?"#bec64432":"#1c3220a1";c.fill();
    }
  },1.8);
  return (ctx,x,y,r,covered,area,t=0,{guide=true,prior}={})=>{
    const free=openRadius(covered,area,r);
    group(ctx,{x,y},()=>{
      dot(ctx,0,0,r+6,"#0a1c17","#e9d799",1.9);
      group(ctx,{},()=>{
        ellipse(ctx,0,0,r);ctx.clip();
        ctx.drawImage(canopy,-r,-r,r*2,r*2);
        if(free>0)group(ctx,{},()=>{
          ellipse(ctx,0,0,free);ctx.clip();
          group(ctx,{x:-380*r/165,y:-200*r/165,sx:r/165},()=>forest(ctx,t));
          dot(ctx,0,0,free,gradient(ctx.createRadialGradient(0,0,free*.67,0,0,free),
            "#ffec6e00","#ffda690a","#263822bd"));
        });
        if(free>0)dot(ctx,0,0,free,null,"#ffec93",2.3);
        if(prior!==undefined){
          const q=openRadius(prior,area,r);
          const path=Array.from({length:121},(_,i)=>[q*Math.cos(i*Math.PI/60),q*Math.sin(i*Math.PI/60)]);
          line(ctx,path,"#ffffeff0",2.2,[5,6]);
        }
      });
      if(guide)dot(ctx,0,0,r,null,"#f8eaca",2.2);
    });
  };
}
