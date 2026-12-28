import { group,line,dot } from "../../shared/math/view/draw.js";
import { ellipse,gradient } from "../../shared/math/view/surface.js";

// Seen from above, head up. The length of the body is one unit of size.
// open runs from folded wings to wings spread for the song.
export function cicada(ctx,x,y,size,{angle=0,open=0,light=1}={}){
  group(ctx,{x,y,angle,sx:size/100,opacity:light},()=>{
    for(const side of [-1,1])for(const j of [-1,0,1])
      line(ctx,[[side*13,-14+15*j],[side*31,-20+20*j],[side*37,-9+25*j]],"#2c160d",4);
    for(const side of [-1,1])group(ctx,{x:side*9,y:-16,angle:side*(-.16-.72*open),sx:side,sy:1},()=>{
      ctx.beginPath();ctx.moveTo(0,0);
      ctx.bezierCurveTo(30,8,37,60,22,104);ctx.bezierCurveTo(8,101,-3,52,0,0);
      ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,24,104),"#ffb95ae0","#ffe3a69c","#fff5d470");ctx.fill();
      ctx.strokeStyle="#d9782e";ctx.lineWidth=2.6;ctx.stroke();
      for(const k of [.3,.55,.8])line(ctx,[[2,8],[9+20*k,40+16*k],[7+21*k,96-24*k]],"#b85c22aa",1.4);
      line(ctx,[[4,45],[17,40],[29,52]],"#b85c22aa",1.4);
    });
    ellipse(ctx,0,16,15,38);
    ctx.fillStyle=gradient(ctx.createLinearGradient(-15,0,15,0),"#120d10","#3c2c2d","#120d10");ctx.fill();
    for(let i=0;i<5;i++)line(ctx,[[-11+i,8+9*i],[0,11+9*i],[11-i,8+9*i]],"#c96f2f",1.8);
    ellipse(ctx,0,-21,19,17);ctx.fillStyle="#1b1417";ctx.fill();
    ellipse(ctx,0,-37,17,9);ctx.fillStyle="#2a1f20";ctx.fill();
    for(const side of [-1,1]){
      dot(ctx,side*16,-38,6.6,"#d23a22");dot(ctx,side*15,-40,2,"#ffd9b0");
    }
  });
}

// The young animal from the side, curled over the root it drinks from.
export function nymph(ctx,x,y,size,breath=0){
  group(ctx,{x,y,sx:size/100,sy:size/100*(1+.02*breath)},()=>{
    for(const [a,b] of [[-24,-34],[-8,-12],[8,10]])line(ctx,[[a,18],[b-7,34],[b-1,45]],"#7e3f1a",6);
    ellipse(ctx,16,0,46,29);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-29,0,30),"#ffdf9d","#e39a45","#8a451d");ctx.fill();
    for(let i=0;i<5;i++)line(ctx,[[10+10*i,-25+2.2*i*i*.6],[15+10*i,-2],[9+10*i,24-2*i]],"#8a451d99",2.6);
    ellipse(ctx,-6,-7,20,13,.5);ctx.fillStyle="#f7c675";ctx.fill();ctx.strokeStyle="#9c5524";ctx.lineWidth=2;ctx.stroke();
    ellipse(ctx,-32,2,19,20);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-18,0,22),"#ffe3a6","#c97732");ctx.fill();
    line(ctx,[[-36,16],[-53,20],[-59,35],[-50,41]],"#7e3f1a",9);
    line(ctx,[[-44,12],[-49,29]],"#7e3f1a",4);
    dot(ctx,-41,-3,5,"#7a1d12");dot(ctx,-42.5,-5,1.7,"#fff0cf");
  });
}

// A hunter is only a pair of eyes. It never has to be a real species.
export function eyes(ctx,x,y,r,light=1,look=0){
  if(light<=0)return;
  for(const side of [-1,1]){
    group(ctx,{x:x+side*r*1.25,y,opacity:light},()=>{
      dot(ctx,0,0,r*1.9,gradient(ctx.createRadialGradient(0,0,0,0,0,r*1.9),"#ffb63a77","#ffb63a00"));
      ellipse(ctx,0,0,r,r*.86);
      ctx.fillStyle=gradient(ctx.createRadialGradient(0,0,0,0,0,r),"#fff2a8","#ffc23e","#e07a1c");ctx.fill();
      ellipse(ctx,look*r*.3,r*.05,r*.25,r*.62);ctx.fillStyle="#1a0f10";ctx.fill();
    });
  }
}
