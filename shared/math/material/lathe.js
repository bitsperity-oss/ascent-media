import { dotProduct } from "../models/plane.js";
import { group,dot,line } from "../view/draw.js";
import { ellipse,gradient } from "../view/surface.js";

export function maple(turn){
  const co=Math.cos(turn),si=Math.sin(turn);
  return ([x,y,z],n,part,eye)=>{
    const a=x*co+y*si,b=y*co-x*si;
    const rings=Math.hypot(a-.33+.05*Math.sin(z*4),b+.31+.12*Math.cos(z*2.7));
    const grain=.09*Math.cos(45*rings+z*2)+.052*Math.sin(69*rings-z*4);
    const lambert=Math.max(0,-.63*n[0]-.41*n[1]+.66*n[2]);
    const light=(part==="front"?.75:part==="back"?.48:.49+.73*lambert)+grain;
    const rim=(1-Math.abs(dotProduct(n,eye)))**3;
    const gloss=Math.max(0,-.48*n[0]-.61*n[1]+.63*n[2])**14*45;
    return [236*light+rim*65+gloss,163*light+rim*53+gloss,86*light+rim*30+gloss];
  };
}
export function chuck(ctx,x,y,r,squeeze=.31){
  group(ctx,{x,y,sy:squeeze,sx:1},()=>{
    ellipse(ctx,0,28,r*1.23,r*1.13);
    ctx.fillStyle=gradient(ctx.createRadialGradient(0,20,r*.74,0,21,r*1.24),"#071412a8","#07141200");ctx.fill();
    const metal=gradient(ctx.createLinearGradient(-r,0,r,0),"#412b1e","#f4bc62","#695329","#c08944","#332a1d");
    for(let i=21;i>0;i-=3)dot(ctx,0,i,r,metal);
    dot(ctx,0,0,r,metal,"#49351c",3);
    dot(ctx,0,0,.91*r,"#4e4732","#fcd578",3);
    for(let i=0;i<36;i++)group(ctx,{angle:i*Math.PI/18},()=>line(ctx,[[.92*r,0],[.99*r,0]],"#3a2b1d",2.3));
  });
}
