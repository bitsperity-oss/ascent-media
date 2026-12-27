import { group,dot,line } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { clamp } from "../core/numbers.js";

const tau=2*Math.PI;
const petals={
  pearl:["#ffdb93","#fff2d6","#fffde9","#f3dfb2"],
  poppy:["#702829","#c13a21","#fc7641","#ffae62"],
  sky:["#1f4950","#498492","#9edce4","#d3edeb"],
  violet:["#593165","#a36895","#eeb6c5","#f3e7e1"]
};
export function petal(ctx,length,width,colors){
  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.bezierCurveTo(-width*.94,-length*.28,-width*.63,-length,0,-length);
  ctx.bezierCurveTo(width*.64,-length,width*.85,-length*.38,0,0);
  ctx.fillStyle=gradient(ctx.createLinearGradient(-width/3,0,width/3,-length),...colors);
  ctx.fill();
  ctx.strokeStyle="#39221639";ctx.lineWidth=.8;ctx.stroke();
  line(ctx,[[0,-length*.18],[1,-length*.78]],"#7d472239",.85);
}
export function bloom(ctx,x,y,r,{n=13,open=1,color="pearl",rotation=0}={}){
  const u=clamp(open);
  group(ctx,{x,y,sx:r/100,angle:rotation},()=>{
    for(let i=0;i<n;i++)group(ctx,{angle:tau*i/n+.072},()=>petal(ctx,49,21,["#1b4e34","#80a35b"]));
    for(let j=0;j<2;j++)for(let i=0;i<n;i++)group(ctx,{angle:tau*(i+j*.5)/n},()=>{
      const len=(29+71*u)*(1-.16*j);
      petal(ctx,len,Math.min(1.32*len*Math.PI/n,58),petals[color]);
    });
    const rr=10+16*u;
    dot(ctx,0,0,rr,gradient(ctx.createRadialGradient(-7,-8,2,0,0,rr),"#f9d36d","#d68227","#76491a"));
    for(let i=0;i<58;i++){
      const a=i*Math.PI*(3-Math.sqrt(5)),rho=rr*.9*Math.sqrt(i/58);
      dot(ctx,rho*Math.cos(a),rho*Math.sin(a),1.6,"#ffe7a4");
    }
  });
}
