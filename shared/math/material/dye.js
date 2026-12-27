import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { random,clamp } from "../core/numbers.js";
import { rings } from "./ripple.js";
import { grain } from "./fibre.js";

// Top view of one fixed-depth basin. Density changes, the water level
// does not. Colour is an illustration, measurements use the label.
const colors=[["#ffe9d9","#ac2c2d","#4e1532"],["#d1ebed","#205f89","#13203f"]];
export function dyeBowl(seed=723){
  const rand=random(seed);
  const surface=layer(418,418,c=>{
    c.translate(209,209);
    const band=(r,...inks)=>dot(c,0,0,r,gradient(c.createLinearGradient(-r,-r,r,r),...inks));
    band(198,"#e3bf7b","#9a5732","#fae7a9","#683818","#f3c571");
    band(190,"#ffe7c0","#93632d","#fffbc8");
    band(186,"#ffebc1","#e4a95c","#c57a3b","#f6ba62","#ffdd94");
    for(let i=0;i<180;i++){
      const a=i/90*Math.PI,w=i%5?3:7;
      line(c,[[Math.cos(a)*184,Math.sin(a)*184],[Math.cos(a)*(184-w),Math.sin(a)*(184-w)]],"#693719",i%5?1:1.75);
    }
    band(174,"#522b26","#9b502d","#fff5d5");
    dot(c,0,0,162,"#e6f4df");
    for(let i=0;i<1600;i++){
      const a=rand()*6.29,r=rand()**.5*155;
      dot(c,r*Math.cos(a),r*Math.sin(a),.3+rand()*2.2,i%2?"#39727326":"#fefddd67");
    }
    grain(c,19,seed);
  },1.65);
  return (ctx,x,y,r,f,{time=0,ink=0}={})=>group(ctx,{x,y,sx:r/200},()=>{
    ellipse(ctx,7,10,204,201);ctx.fillStyle="#140b0ed1";ctx.fill();
    ctx.drawImage(surface,-209,-209,418,418);
    const [,middle,deep]=colors[ink];
    group(ctx,{opacity:1-Math.exp(-3.1*clamp(f))},()=>{
      dot(ctx,0,0,162,gradient(ctx.createRadialGradient(-52,-53,18,0,0,162),middle,deep));
    });
    group(ctx,{},()=>{
      ellipse(ctx,0,0,162);ctx.clip();
      const a=Math.sin(time*.46)*.06;
      group(ctx,{angle:a-.54},()=>{
        for(const [x,w] of [[-106,43],[-63,23],[74,6]]){
          line(ctx,[[x,-240],[x,240]],"#ffffdf20",w);
        }
      });
      rings(ctx,56,-47,97,(time+1.5)%4.5,{aspect:1,duration:2.9,color:"#fff1eb61"});
      for(let i=0;i<32;i++){
        const a=i*2.39+time*.018,q=136+19*Math.sin(i*3.71);
        const x=Math.cos(a)*q,y=Math.sin(a)*q;
        dot(ctx,x,y,i%6+1,"#e7fffb18","#fffdea77",1);
        dot(ctx,x-.5,y-.5,.82,"#fff4d8");
      }
    });
    ctx.beginPath();ctx.arc(0,0,158,3.55,4.76);ctx.strokeStyle="#fffbe4ac";ctx.lineWidth=4;ctx.stroke();
  });
}
