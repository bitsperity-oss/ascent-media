import { group,dot,line } from "../view/draw.js";
import { gradient,ellipse,layer } from "../view/surface.js";
import { random } from "../core/numbers.js";

// Local axes: head along +x. The wing base stays on the thorax. Each
// pair rotates about its own longitudinal hinge, seen from above.
export function wingPlate(hind,shade){
  return layer(113,44,ctx=>{
    const seed=random(hind?92:183);
    const tip=hind?99:109;
    ctx.beginPath();ctx.moveTo(0,22);
    ctx.bezierCurveTo(26,16,76,-2,tip,13);
    ctx.bezierCurveTo(tip+9,24,80,30,61,31);
    ctx.bezierCurveTo(34,hind?46:32,15,hind?45:33,0,22);
    ctx.closePath();
    if(shade){ctx.fillStyle="#051f28";ctx.fill();return;}
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,4,0,42),"#c9ffff8e","#cce7e567","#fffac3b2","#65bdce77");
    ctx.fill();ctx.strokeStyle="#d0fcf8";ctx.lineWidth=1.6;ctx.stroke();
    ctx.clip();
    for(let i=0;i<38;i++){
      const x=6+i*2.9;
      line(ctx,[[x,0],[x+5+seed()*6,19],[x-3,29],[x+2,43]],"#162e347d",.55);
    }
    for(let i=-1;i<5;i++){
      line(ctx,[[1,22],[38,16+i*5],[73,11+i*5],[109,14+i]],i===0?"#fafffa":"#1d4c55a6",i===0?1.9:.7);
    }
    line(ctx,[[tip-24,9],[tip-13,9]],"#703329",4.4);
  },2);
}
export function dragonfly(){
  const wings=[false,true].map(shade=>[false,true].map(hind=>wingPlate(hind,shade)));
  return (ctx,x,y,{angle=0,scale=1,t=0,shadow=[10,18]}={})=>{
    for(const dark of [true,false]){
      group(ctx,{x:x+(dark?shadow[0]:0),y:y+(dark?shadow[1]:0),angle,sx:scale,opacity:dark?.32:1},()=>{
        for(const s of [-1,1])for(let i=0;i<3;i++)
          line(ctx,[[5-5*i,0],[16-10*i,s*8],[14-i*13,s*17]],"#0c2834",1.3);
        for(let i=0;i<10;i++){
          const w=4+1.6*Math.cos(i*.63);
          line(ctx,[[-10-i*9,0],[-18-i*9,0]],"#0c252c",w+2);
          if(!dark)line(ctx,[[-10-i*9,-.6],[-15-i*9,-.6]],i%3?"#55d8de":"#158399",w-1.6);
        }
        for(const dir of [-1,1])for(const i of [1,0]){
          const flap=.9*Math.sin(2*Math.PI*4.4*t-i*1.5);
          const yaw=dir*(1.46+i*.53+.105*Math.sin(t*7+i));
          group(ctx,{x:6-i*13,y:dir*5,angle:yaw,sx:Math.cos(flap),sy:dir},()=>{
            ctx.drawImage(wings[Number(dark)][i],0,-22,113,44);
          });
        }
        ellipse(ctx,0,0,15,8.5);
        ctx.fillStyle=dark?"#041928":gradient(ctx.createLinearGradient(-7,-8,2,9),"#051f2b","#53d5d9","#042435","#38828e");ctx.fill();
        for(const s of [-1,1]){
          dot(ctx,17,5*s,6.6,dark?"#041928":"#16768d","#0c2835",1.2);
          if(!dark)dot(ctx,19,5*s-2.2,2.4,"#9dfff7");
        }
      });
    }
  };
}
