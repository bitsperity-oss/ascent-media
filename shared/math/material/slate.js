import { random } from "../core/numbers.js";
import { cross } from "../models/plane.js";
import { unit3,move3,delta3 } from "../models/space-frame.js";
import { line,group,dot,polygon,box } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";

// Strata, quartz and glints share a plane-local coordinate system. Tilting
// the rock changes the foreshortening of every flake, including its grain.
export function slate(seed=44){
  const rand=random(seed);
  const texture=layer(640,640,ctx=>{
    box(ctx,0,0,640,640,gradient(ctx.createLinearGradient(0,0,623,600),
      "#273d52","#537080","#a7b3b0","#5d7886","#364c68","#8f978c"));
    for(let i=0;i<690;i++){
      const y=rand()*920-80,s=.36*rand()-.44,t=rand()*18;
      const path=Array.from({length:51},(_,j)=>{
        const x=j*13;
        return [x,y+s*x+5*Math.sin(.033*x+t)+4*rand()];
      });
      line(ctx,path,i%4?"#10243925":"#eff8ee33",.7+rand()**3*6);
    }
    for(let i=0;i<20;i++){
      let x=rand()*820-40;
      const vein=Array.from({length:90},(_,j)=>[x+=rand()*14-8.5,j*8]);
      line(ctx,vein,"#19314c48",5);
      line(ctx,vein,i%3?"#ede8cc8a":"#ffdc9cbe",1.3+rand());
      for(const [x,y] of vein)if(rand()>.5)dot(ctx,x+rand()*8,y,rand()*1.7,"#ffecb3ca");
    }
    for(let j=0;j<17500;j++)dot(ctx,640*rand(),640*rand(),.3+rand()*.84,j%2?"#ede7cd50":"#10284450");
  });
  return function(ctx,c,section,center,extent,{direction=[1,0,0],opacity=1}={}){
    const {unit:n,points}=section;
    if(points.length<3)return;
    const a=cross(n,direction),v=unit3(Math.hypot(...a)<1e-6?cross(n,[0,1,0]):a),u=cross(v,n);
    const mid=c.project(center),basis=k=>delta3(mid,c.project(move3(center,k,extent/640)));
    const U=basis(u),V=basis(v);
    if(Math.abs(U[0]*V[1]-U[1]*V[0])<1e-8)return;
    group(ctx,{opacity},()=>{
      polygon(ctx,points.map(c.project),"#546776");ctx.clip();
      ctx.transform(...U,...V,...mid);
      ctx.drawImage(texture,-320,-320);
    });
  };
}
