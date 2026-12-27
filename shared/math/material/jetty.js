import { gradient,layer } from "../view/surface.js";
import { group,dot,box,line } from "../view/draw.js";
import { wood } from "./wood.js";
import { grain } from "./fibre.js";
import { frond } from "./botany.js";
import { random } from "../core/numbers.js";
import { rings } from "./ripple.js";
import { bloom } from "./flower.js";

export function lilyPond(seed=88){
  const r=random(seed);
  const surface=layer(760,400,g=>{
    g.fillStyle=gradient(g.createLinearGradient(0,0,731,232),"#16474c","#427467","#336761","#153d46","#376f73");
    g.fillRect(0,0,760,400);
    for(let i=0;i<120;i++){
      const x=r()*760,y=r()*400,L=8+r()*50;
      line(g,[[x,y],[x+L*.48,y+r()*4-2],[x+L,y]],i%2?"#b8e3cc22":"#07293628",r()*5);
    }
    for(const [x,y,size] of [[37,81,69],[124,103,54],[19,183,36],[683,313,72],[743,219,57],[588,386,53],[720,407,46]]){
      group(g,{x,y,sx:size,angle:r()*6},()=>{
        function pad(v,fill){
          g.beginPath();g.moveTo(0,v);g.arc(0,v,.93,.14,Math.PI*2-.21);g.closePath();
          g.fillStyle=fill;g.fill();
        }
        pad(.07,"#123128ab");pad(0,gradient(g.createLinearGradient(-1,-1,.5,.7),"#ced472","#7d9d4e","#426c48"));
        for(let i=1;i<17;i++){
          const a=Math.PI*i/8.5;
          line(g,[[0,0],[.9*Math.cos(a),.9*Math.sin(a)]],"#d4ec894a",.012);
        }
      });
    }
    for(const [x,y,s] of [[102,68,35],[663,328,42],[746,252,29]])bloom(g,x,y,s,{color:"pearl",n:12});
    for(const [x,y,angle] of [[-8,367,-.52],[30,414,-1.08],[760,21,2.52],[703,-10,2.24]])
      frond(g,x,y,211,angle,Math.floor(r()*500));
    grain(g,11,seed);
  },1.65);
  return (ctx,t)=>{
    ctx.drawImage(surface,0,0,760,400);
    for(const [x,y,start] of [[137,221,2.3],[623,102,.4],[355,331,1.3],[690,173,4.7]]){
      rings(ctx,x,y,87,(t+start)%7,{aspect:.98,color:"#c4dfcd81",duration:4.7});
    }
  };
}

// A cached panel of straight planks in local coordinates. A rigid camera
// move carries the grooves and nailheads along with the panel.
export function boards(w,h,{seed=821,planks=4,stain="#76412233"}={}){
  const texture=layer(w,h,g=>{
    wood(g,w,h,seed);
    box(g,0,0,w,h,stain);
    const depth=h/planks;
    for(let i=0;i<planks;i++){
      const y=i*depth;
      box(g,0,y,w,depth,i%2?"#5628181c":"#ffe6b017");
      line(g,[[0,y+1],[w,y+1]],"#f9d189",1.4);
      line(g,[[0,y+depth-1],[w,y+depth-1]],"#563421",2);
      for(const x of [9,w-9]){
        dot(g,x,y+depth/2,2.2,"#5a4130");
        dot(g,x-.4,y+depth/2-.6,1,"#d1bc8e");
      }
    }
    box(g,1,1,w-2,h-2,null,1,"#4d301f");
  },1.85);
  return (ctx,x=0,y=0)=>ctx.drawImage(texture,x,y,w,h);
}
