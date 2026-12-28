import { group,line,dot } from "../../shared/math/view/draw.js";
import { gradient,ellipse,layer } from "../../shared/math/view/surface.js";
import { random } from "../../shared/math/core/numbers.js";
import { grain } from "../../shared/math/material/fibre.js";

// A tied bag. It is never opened, and nothing in the drawing hints at a number.
const cloth=layer(300,340,g=>{
  g.translate(150,190);
  g.beginPath();g.moveTo(-30,-92);
  g.bezierCurveTo(-52,-52,-118,-30,-122,48);
  g.bezierCurveTo(-124,112,-70,128,0,128);
  g.bezierCurveTo(70,128,124,112,122,48);
  g.bezierCurveTo(118,-30,52,-52,30,-92);
  g.closePath();
  g.fillStyle=gradient(g.createRadialGradient(-34,-6,8,0,40,150),"#fbe3b4","#d9aa68","#93612f","#4a2b1b");g.fill();
  g.save();g.clip();
  const rand=random(44);
  for(let i=0;i<70;i++)line(g,[[-130,-90+i*3.4],[-40,-84+i*3.4],[60,-85+i*3.4],[130,-91+i*3.4]],i%2?"#fff0c41f":"#3a1f121f",1.2);
  for(let i=0;i<11;i++){
    const u=(i-5)/5,b=rand()*16-8;
    g.beginPath();g.moveTo(24*u,-92);g.bezierCurveTo(46*u,-46,96*u+b,-10,100*u+b,36+rand()*46);
    g.lineWidth=2+rand()*5;g.strokeStyle=i%2?"#3d20124d":"#fff0c638";g.stroke();
  }
  g.fillStyle=gradient(g.createLinearGradient(0,40,0,130),"#2a140d00","#2a140da6");g.fillRect(-130,30,260,110);
  g.restore();
  // The gathered mouth stands above the cord.
  g.beginPath();g.moveTo(-26,-94);
  g.bezierCurveTo(-34,-118,-64,-126,-70,-146);
  g.bezierCurveTo(-44,-136,-34,-156,-14,-144);g.bezierCurveTo(4,-160,18,-138,36,-150);
  g.bezierCurveTo(48,-136,62,-146,70,-140);g.bezierCurveTo(58,-122,34,-116,26,-94);g.closePath();
  g.fillStyle=gradient(g.createLinearGradient(-60,-150,60,-94),"#e9c58a","#b98246","#6b4022");g.fill();
  for(const u of [-.7,-.3,.1,.45,.8])line(g,[[24*u,-95],[34*u,-116],[62*u,-140]],"#3d201266",2.4);
  for(const [y,c] of [[-90,"#7c341d"],[-95,"#f3bd5c"]])line(g,[[-31,y],[-12,y+5],[12,y+5],[31,y]],c,6);
  line(g,[[20,-90],[40,-72],[36,-50]],"#f3bd5c",4);line(g,[[20,-90],[52,-82],[60,-62]],"#f3bd5c",4);
  dot(g,36,-48,5,"#ffd98d");dot(g,60,-60,5,"#ffd98d");
  grain(g,9,23);
},2);
export function sack(ctx,x,y,w,{light=0,opacity=1}={}){
  group(ctx,{x,y,sx:w/244,opacity},()=>{
    ellipse(ctx,8,124,132,24);ctx.fillStyle="#03040a8c";ctx.fill();
    ctx.drawImage(cloth,-150,-190,300,340);
    if(light)dot(ctx,0,46,96,gradient(ctx.createRadialGradient(0,46,4,0,46,96),"#fff1b8"+Math.round(110*light).toString(16).padStart(2,"0"),"#ffd98d00"));
  });
}
