import { gradient,ellipse,layer } from "../view/surface.js";
import { group,box,line,dot } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { grain } from "./fibre.js";
import { wood } from "./wood.js";
import { pebble } from "./stone.js";
import { frond } from "./botany.js";

function dome(ctx){
  ctx.beginPath();
  ctx.moveTo(94,343);
  ctx.lineTo(94,158);
  ctx.bezierCurveTo(94,6,283,31,380,25);
  ctx.bezierCurveTo(493,29,666,6,666,158);
  ctx.lineTo(666,343);
  ctx.closePath();
}
const draw=(ctx,bitmap)=>ctx.drawImage(bitmap,0,0,760,400);
export function terrarium(seed=800){
  const rand=random(seed);
  const woods=layer(760,400,ctx=>{
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(360,0,346,322),"#152f34","#3d5541","#122826","#122523"));
    for(let i=0;i<130;i++){
      const x=rand()*760,y=rand()*351,r=rand()**3*37+3;
      dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x,y,0,x,y,r),i%3?"#efe57417":"#80b57b36","#e9fc5700"));
    }
    for(let i=0;i<12;i++){
      const x=rand()*760;
      line(ctx,[[x,-15],[x+rand()*74-30,367]],"#071f2433",rand()*29);
    }
    for(const [x,y,a,l,s] of [[-60,311,-.97,262,53],[-8,-18,1.1,216,8],[775,72,2.1,256,241],[795,346,-1.84,290,21]])
      frond(ctx,x,y,l,a,s);
    box(ctx,0,0,760,340,"#1020216a");
    group(ctx,{y:334},()=>wood(ctx,760,69,137));
    box(ctx,0,334,760,70,"#28180fa0");
    ellipse(ctx,380,363,359,32);
    ctx.fillStyle="#130c0b94";ctx.fill();
    dome(ctx);
    ctx.fillStyle=gradient(ctx.createLinearGradient(96,0,666,0),"#abf7d869","#4fa7b51a","#22554724","#7deabe2e","#abf8d67b");
    ctx.fill();
    grain(ctx,16,seed);
  },1.65);
  const base=layer(760,400,ctx=>{
    const gold=gradient(ctx.createLinearGradient(73,341,691,346),"#5c3223","#eeb35b","#814324","#c9863d","#ffda82","#7c4227","#dcaf63","#502f21");
    for(let i=0;i<4500;i++){
      const x=107+546*rand(),t=(x-380)/278;
      const y=334+rand()*20-24*(1-t*t)-Math.sin(.034*x)*3;
      const r=rand()**2*5+.6;
      dot(ctx,x,y,r,["#1b281b","#43542b","#627633","#97aa41","#cab248"][Math.floor(rand()*5)]);
    }
    for(let i=0;i<22;i++)pebble(ctx,i%5,119+i*24+rand()*6,335+rand()*5,9+rand()*12);
    box(ctx,79,337,602,35,"#241916",14);
    box(ctx,75,336,610,26,gold,11,"#422712");
    box(ctx,78,342,602,6,"#733d21a6",5);
    line(ctx,[[86,339],[674,339]],"#f9d99d",2.5);
    line(ctx,[[95,359],[665,359]],"#331d16",2.4);
    box(ctx,93,364,574,8,gold,4);
    box(ctx,350,13,60,15,gold,6);
    box(ctx,362,7,36,13,gold,5);
    grain(ctx,8,seed+7);
  },1.7);
  const vapor=layer(760,400,ctx=>{
    dome(ctx);ctx.clip();
    box(ctx,90,20,582,323,gradient(ctx.createLinearGradient(96,0,666,0),
      "#faffeee0","#daf6d440","#c8ffe000","#b9edda00","#fff2df00","#bef3dc33","#d5fff3d4"));
    for(let i=0;i<1200;i++){
      const d=rand()<.5?-1:1;
      const x=380+d*(282-rand()**2*121),y=50+rand()*280;
      const r=.4+rand()**4*3.1;
      ellipse(ctx,x,y,r,r*1.17);
      ctx.fillStyle=gradient(ctx.createLinearGradient(x,y-r,x,y+r),"#0d312b73","#d1ffe72a","#f2ffd797");ctx.fill();
      dot(ctx,x-.32*r,y-.38*r,.38*r,"#ffffd99e");
    }
  },1.9);
  return (ctx,{light=0,mist=.5},scene)=>{
    draw(ctx,woods);
    const x=[257,528,387][light];
    const glow=gradient(ctx.createRadialGradient(x,58,4,x,80,312),
      ...(light===2?["#d7e8f08c","#8aaccb4d","#04233c00"]:["#ffdfa598","#ffd86d40","#ffce5400"]));
    box(ctx,0,0,760,351,glow);
    group(ctx,{},()=>{
      dome(ctx);ctx.clip();scene();
    });
    group(ctx,{opacity:mist},()=>draw(ctx,vapor));
    dome(ctx);ctx.strokeStyle="#cffde195";ctx.lineWidth=3.6;ctx.stroke();
    ctx.beginPath();ctx.moveTo(117,238);ctx.bezierCurveTo(114,104,108,66,259,47);
    ctx.strokeStyle="#f5ffdd58";ctx.lineWidth=11;ctx.stroke();
    ctx.beginPath();ctx.moveTo(644,220);ctx.bezierCurveTo(647,110,643,71,564,54);
    ctx.strokeStyle="#fffddcbc";ctx.lineWidth=2;ctx.stroke();
    draw(ctx,base);
  };
}
