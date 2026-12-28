import { group,line,polygon,dot,box } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { mountainAir } from "../../shared/math/material/valley.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";

export const W=880,H=463;
const clip=(g,draw)=>{g.save();g.beginPath();g.rect(0,0,W,H);g.clip();draw();g.restore();};
// One standing person, one unit high, feet at the origin.
function figure(ctx,color,wave){
  ellipse(ctx,0,-.93,.058,.07);ctx.fillStyle=color;ctx.fill();
  ctx.beginPath();ctx.moveTo(-.03,-.88);ctx.lineTo(.03,-.88);ctx.quadraticCurveTo(.04,-.845,.115,-.825);ctx.quadraticCurveTo(.14,-.8,.125,-.74);
  ctx.quadraticCurveTo(.085,-.62,.1,-.47);ctx.quadraticCurveTo(.095,-.26,.075,-.03);ctx.lineTo(.115,-.012);ctx.lineTo(.115,0);ctx.lineTo(.022,0);
  ctx.quadraticCurveTo(.028,-.22,0,-.43);ctx.quadraticCurveTo(-.028,-.22,-.022,0);ctx.lineTo(-.115,0);ctx.lineTo(-.115,-.012);ctx.lineTo(-.075,-.03);
  ctx.quadraticCurveTo(-.095,-.26,-.1,-.47);ctx.quadraticCurveTo(-.085,-.62,-.125,-.74);ctx.quadraticCurveTo(-.14,-.8,-.115,-.825);ctx.quadraticCurveTo(-.04,-.845,-.03,-.88);ctx.closePath();ctx.fill();
  line(ctx,[[-.112,-.795],[-.158,-.63],[-.15,-.47]],color,.042);
  line(ctx,wave?[[.112,-.795],[.205,-.86],[.22-.035*Math.sin(wave),-1.03]]:[[.112,-.795],[.158,-.63],[.15,-.47]],color,.042);
}
export function person(ctx,x,y,h,color,{wave=0}={}){group(ctx,{x,y,sx:h},()=>figure(ctx,color,wave));}
// The shadow is one even shape, so it is drawn apart and laid over the fog as a whole.
const veil=layer(260,480,()=>{});
export function shade(ctx,x,y,h,opacity,wave){
  const g=veil.getContext("2d"),k=veil.width/260;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,veil.width,veil.height);g.setTransform(k,0,0,k,0,0);
  person(g,110,470,h,"#40596a",{wave});
  g.globalCompositeOperation="destination-in";g.fillStyle=gradient(g.createLinearGradient(0,60,0,475),"#000","#000000d9","#00000059");g.fillRect(0,0,260,480);g.globalCompositeOperation="source-over";
  group(ctx,{opacity},()=>ctx.drawImage(veil,x-110,y-470,260,480));
}
export const fog=layer(W,H,g=>clip(g,()=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#7fa3bd","#d8d9cf","#f3dcb8","#c7cfc9");g.fillRect(0,0,W,H);
  const r=random(12);
  for(let i=0;i<70;i++){const x=r()*W,y=150+r()*300,w=90+r()*200;group(g,{x,y,sx:1,sy:.24},()=>dot(g,0,0,w,gradient(g.createRadialGradient(0,0,4,0,0,w),"#fffaf02e","#fffaf000")));}
}),1.4);
export function ridge(ctx){
  polygon(ctx,[[-5,H],[-5,352],[40,360],[96,378],[150,404],[212,424],[250,H]],gradient(ctx.createLinearGradient(0,350,0,H),"#3f5a52","#16302f"));
  line(ctx,[[-5,352],[40,360],[96,378],[150,404],[212,424]],"#f3dcb8a6",3);
}
export function drift(ctx,t,calm){
  for(let i=0;i<7;i++){const x=(i*157+(calm?0:t*(7+i)))%1080-100,y=250+(i*67)%190,w=190;
    group(ctx,{x,y,sy:.22},()=>dot(ctx,0,0,w,gradient(ctx.createRadialGradient(0,0,4,0,0,w),"#fffaf066","#fffaf000")));}
}
export const valley=layer(W,H,g=>clip(g,()=>{mountainAir(g,1240,H,"dawn",34);g.fillStyle="#fff3d61f";g.fillRect(0,0,W,H);
  g.beginPath();g.moveTo(-5,412);g.quadraticCurveTo(440,398,885,412);g.lineTo(885,H);g.lineTo(-5,H);g.closePath();g.fillStyle=gradient(g.createLinearGradient(0,400,0,H),"#2f5c4a","#163a33");g.fill();}),1.5);
export const slate=layer(W,H,g=>{g.fillStyle=gradient(g.createRadialGradient(430,190,40,440,231,600),"#24434d","#142d38","#0b1c25");g.fillRect(0,0,W,H);grain(g,7,55);},1.4);
// A block of little cubes seen from the front left.
export function block(ctx,x,y,n,a,color,shown=1){
  const d=a*.42,many=Math.ceil(n*shown);
  const face=(p,c)=>polygon(ctx,p,c);
  const h=many;
  face([[x,y],[x+n*a,y],[x+n*a,y-h*a],[x,y-h*a]],color[0]);
  face([[x+n*a,y],[x+n*a+n*d,y-n*d],[x+n*a+n*d,y-n*d-h*a],[x+n*a,y-h*a]],color[1]);
  face([[x,y-h*a],[x+n*a,y-h*a],[x+n*a+n*d,y-h*a-n*d],[x+n*d,y-h*a-n*d]],color[2]);
  for(let i=0;i<=n;i++){
    line(ctx,[[x+i*a,y],[x+i*a,y-h*a],[x+i*a+n*d,y-h*a-n*d]],"#0f2a3399",1.5);
    line(ctx,[[x+n*a+i*d,y-i*d],[x+n*a+i*d,y-i*d-h*a],[x+i*d,y-h*a-i*d]],"#0f2a3399",1.5);
  }
  for(let j=0;j<=h;j++)line(ctx,[[x,y-j*a],[x+n*a,y-j*a],[x+n*a+n*d,y-j*a-n*d]],"#0f2a3399",1.5);
}
// A bone cut across: a firm ring around a spongy core.
const cut=layer(300,300,g=>{
  g.translate(150,150);dot(g,0,0,148,"#fff6dc","#6b4d2a",3);dot(g,0,0,104,gradient(g.createRadialGradient(0,0,10,0,0,104),"#c98f5c","#e3bd86"),"#b98a55",3);
  const r=random(5);for(let i=0;i<260;i++){const a=r()*7,d=Math.sqrt(r())*97;ellipse(g,d*Math.cos(a),d*Math.sin(a),2+r()*5,1.5+r()*3,a);g.fillStyle=i%3?"#8a55307a":"#fff0cb8c";g.fill();}
},2);
export function bone(ctx,x,y,r,cells=0){
  group(ctx,{x,y,sx:r/150},()=>ctx.drawImage(cut,-150,-150,300,300));
  if(cells>0){ctx.save();ctx.beginPath();ctx.arc(x,y,r-1,0,7);ctx.clip();ctx.globalAlpha=cells;for(let i=-6;i<=6;i++){const u=i*r/5.64;line(ctx,[[x+u,y-r],[x+u,y+r]],"#2f6f7ab3",2);line(ctx,[[x-r,y+u],[x+r,y+u]],"#2f6f7ab3",2);}ctx.restore();}
}
export function deer(ctx,x,y,s,color){
  group(ctx,{x,y,sx:s},()=>{
    for(const [a,b,c] of [[-30,-33,-31],[-22,-19,-22],[27,30,28],[34,38,36]]){line(ctx,[[a,-52],[b,-28],[c,0]],color,4.6);}
    ctx.beginPath();ctx.moveTo(-40,-74);ctx.quadraticCurveTo(-6,-84,34,-74);ctx.quadraticCurveTo(46,-62,38,-48);ctx.quadraticCurveTo(4,-40,-34,-46);ctx.quadraticCurveTo(-48,-58,-40,-74);ctx.fillStyle=color;ctx.fill();
    polygon(ctx,[[26,-70],[48,-110],[58,-106],[44,-56]],color);
    polygon(ctx,[[44,-116],[60,-118],[78,-104],[74,-99],[52,-101]],color);polygon(ctx,[[46,-113],[34,-120],[45,-106]],color);
    for(const u of [0,7])line(ctx,[[50+u,-115],[46+u,-134],[52+u,-150]],color,2.8);line(ctx,[[47,-134],[37,-143]],color,2.6);line(ctx,[[55,-132],[66,-143]],color,2.6);
  });
}
export function elephant(ctx,x,y,s,color,ear){
  group(ctx,{x,y,sx:s},()=>{
    for(const [a,w] of [[-66,27],[-36,25],[20,25],[50,28]])box(ctx,a-w/2,-72,w,72,color,5);
    ctx.beginPath();ctx.moveTo(-86,-104);ctx.quadraticCurveTo(-70,-158,-6,-156);ctx.quadraticCurveTo(56,-160,72,-122);ctx.lineTo(68,-60);ctx.quadraticCurveTo(-6,-44,-80,-62);ctx.closePath();ctx.fillStyle=color;ctx.fill();
    ellipse(ctx,88,-124,35,36);ctx.fillStyle=color;ctx.fill();
    line(ctx,[[112,-110],[122,-78],[121,-44],[130,-24]],color,15);line(ctx,[[130,-24],[138,-22]],color,9);
    line(ctx,[[106,-96],[124,-92],[136,-98]],"#fff3d6",5);
    ellipse(ctx,68,-122,22,31,.15);ctx.fillStyle=ear;ctx.fill();dot(ctx,102,-132,2.6,"#fff3d6");
    line(ctx,[[-85,-104],[-96,-70]],color,4);
  });
}
export const deep=layer(W,H,g=>clip(g,()=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#7fd0cf","#2c8a9c","#134d6b","#0a2540");g.fillRect(0,0,W,H);
  g.globalCompositeOperation="lighter";
  for(let i=0;i<7;i++){const x=90+i*120;polygon(g,[[x,0],[x+34,0],[x-60+i*8,H],[x-190+i*8,H]],gradient(g.createLinearGradient(0,0,0,H*.9),"#bff5e61c","#bff5e600"));}
  g.globalCompositeOperation="source-over";
}),1.4);
export function whale(ctx,x,y,s,swing=0){
  group(ctx,{x,y,sx:s,angle:.03*swing},()=>{
    group(ctx,{x:-212,y:-8,angle:.16*swing},()=>{ctx.beginPath();ctx.moveTo(26,-10);ctx.quadraticCurveTo(-18,-16,-54,-50);ctx.quadraticCurveTo(-46,-14,-32,0);ctx.quadraticCurveTo(-48,14,-58,36);ctx.quadraticCurveTo(-16,20,26,12);ctx.closePath();ctx.fillStyle="#1f4763";ctx.fill();});
    ctx.beginPath();ctx.moveTo(-196,-18);ctx.bezierCurveTo(-110,-58,30,-86,142,-58);ctx.bezierCurveTo(206,-42,226,-14,214,6);ctx.bezierCurveTo(190,46,60,62,-20,42);ctx.bezierCurveTo(-90,26,-150,6,-196,4);ctx.closePath();
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-76,0,56),"#4f86a3","#275672","#17394f");ctx.fill();
    ctx.save();ctx.clip();ctx.beginPath();ctx.moveTo(218,8);ctx.bezierCurveTo(150,18,60,22,-30,14);ctx.lineTo(-30,70);ctx.lineTo(230,70);ctx.closePath();ctx.fillStyle="#d5e6e0c7";ctx.fill();
    for(let i=0;i<8;i++)line(ctx,[[212-i*4,14+i*5],[120,20+i*5],[-20,20+i*4]],"#27567273",1.8);ctx.restore();
    group(ctx,{x:74,y:34,angle:.5+.12*swing},()=>{ctx.beginPath();ctx.moveTo(-14,0);ctx.quadraticCurveTo(-22,52,-52,92);ctx.quadraticCurveTo(0,72,18,4);ctx.closePath();ctx.fillStyle="#1f4763";ctx.fill();});
    dot(ctx,158,-6,4.4,"#0a1d2b");dot(ctx,159.4,-7.4,1.3,"#ffffff");
    polygon(ctx,[[-92,-46],[-112,-62],[-118,-40]],"#275672");
  });
}

