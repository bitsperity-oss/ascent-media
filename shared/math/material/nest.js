import { ellipse,gradient,layer } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { random } from "../core/numbers.js";

// The centre of the bowl sits exactly on the target point.
export function nest(seed=818){
  const rand=random(seed);
  const texture=layer(212,154,ctx=>{
    ctx.translate(106,59);
    const straw=["#cea866","#a66531","#70421e","#e8c48a","#5b3821","#804a2a"];
    function woven(level,width,count,front=false){
      for(let j=0;j<count;j++){
        const a=rand()*(front?Math.PI:2*Math.PI),l=.65*rand()+.17;
        const x=(width+rand()*12)*Math.cos(a),y=level+(width/3+rand()*5)*Math.sin(a);
        const u=Math.sin(a)*width*l,v=Math.cos(a)*width*l/3;
        line(ctx,[[x+u,y-v+rand()*7],[x,y],[x-u,y+v+rand()*6]],straw[Math.floor(rand()*straw.length)],1+rand()*3);
      }
    }
    ellipse(ctx,0,21,76,45);
    ctx.fillStyle="#593821";ctx.fill();
    for(let i=0;i<5;i++)woven(41-i*9,37+8*i,96);
    ellipse(ctx,0,1,69,29);
    ctx.fillStyle="#3f271e";ctx.fill();
    for(let j=-1;j<=1;j++){
      group(ctx,{x:j*31,y:2+Math.abs(j)*8,angle:j*.43},()=>{
        ellipse(ctx,0,-13,17,26);
        ctx.fillStyle=gradient(ctx.createRadialGradient(-6,-19,1,0,-13,28),"#e4f6db","#9ed5c4","#55756b");ctx.fill();
        for(let i=0;i<12;i++){
          const a=rand()*2*Math.PI,r=rand()*.84;
          dot(ctx,16*r*Math.cos(a),-13+25*r*Math.sin(a),.8+1.6*rand(),"#6436169c");
        }
      });
    }
    for(let i=0;i<3;i++)woven(9+i*7,67-5*i,43,true);
  },1.9);
  return (ctx,x,y,r)=>group(ctx,{x,y,sx:r/93},()=>ctx.drawImage(texture,-106,-59,212,154));
}
