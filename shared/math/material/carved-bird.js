import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line,label,polygon } from "../view/draw.js";
import { wood } from "./wood.js";
import { grain } from "./fibre.js";
import { random } from "../core/numbers.js";

const colours=[["#e45526","#9e2d1f"],["#348da0","#243f68"],["#afbe41","#40703b"],["#ffbd38","#a35020"],["#9a74b2","#4a3667"]];
const carved=new Map();
export function bird(ctx,x,y,r,id,{letter="ABCDE"[id],lift=0}={}){
  if(!colours[id])throw Error("Vogelfarbe fehlt");
  if(!carved.has(id))carved.set(id,layer(180,160,c=>{
    const [light,dark]=colours[id];
    wood(c,180,160,id+34);
    c.globalCompositeOperation="destination-in";
    c.beginPath();c.moveTo(6,57);c.lineTo(66,72);
    c.bezierCurveTo(95,65,84,17,125,18);c.bezierCurveTo(165,21,153,75,147,94);
    c.bezierCurveTo(129,149,62,132,49,94);c.lineTo(6,78);c.closePath();
    c.fillStyle="black";c.fill();
    c.globalCompositeOperation="source-atop";
    ellipse(c,131,95,58,66);
    c.fillStyle=gradient(c.createLinearGradient(36,26,106,120),light+"e1",dark+"db");c.fill();
    ellipse(c,147,74,38,33);c.fillStyle="#fff3cfe0";c.fill();
    c.beginPath();c.moveTo(42,57);c.bezierCurveTo(73,119,120,105,112,84);
    c.bezierCurveTo(103,62,77,74,42,57);
    c.fillStyle=gradient(c.createLinearGradient(80,57,81,98),light,dark);
    c.fill();c.strokeStyle="#4b231582";c.lineWidth=2;c.stroke();
    for(let i=0;i<5;i++)line(c,[[55+7*i,68+4*i],[72+5*i,77+4*i]],"#ffda837d",1.6);
    dot(c,129,42,10,"#fff4d0");dot(c,130,42,7,"#1b2620");dot(c,132,39,2.1,"#fffafa");
    line(c,[[7,67],[47,78]],"#60341881",2.4);
    grain(c,15,id+11,1);
  },1.8));
  group(ctx,{x,y,sx:r/78},()=>{
    ellipse(ctx,0,1,55,7);ctx.fillStyle="#25150754";ctx.fill();
    group(ctx,{y:-lift},()=>{
      for(const d of [-11,12])line(ctx,[[d,0],[d,-31]],"#633918",5);
      polygon(ctx,[[54,-106],[84,-97],[56,-88]],"#e79330","#8c4a0f",1.9);
      ctx.drawImage(carved.get(id),-96,-147,180,160);
      if(letter){
        dot(ctx,-7,-57,20,"#fff7dd","#603015",1.6);
        label(ctx,letter,-7,-56,{size:31,color:"#452414",face:"Fraunces"});
      }
    });
  });
}
export function perch(seed=135){
  const twig=layer(760,74,g=>{
    g.beginPath();g.moveTo(-2,17);g.bezierCurveTo(315,21,600,14,761,19);
    g.lineTo(762,48);g.bezierCurveTo(536,41,293,61,-2,67);g.closePath();g.clip();
    wood(g,760,76,seed);
    const rand=random(seed);
    for(let i=0;i<70;i++){
      const x=rand()*760,y=rand()*70;
      line(g,[[x,y],[x+50,y-3],[x+90,y+rand()*2]],i%2?"#35180874":"#f2d19164",rand()*3);
    }
    g.fillStyle=gradient(g.createLinearGradient(0,12,0,59),"#d5833d11","#5e2c1580","#230f09c7");
    g.fillRect(0,0,760,80);
  },1.7);
  return (ctx,y)=>ctx.drawImage(twig,0,y-18,760,74);
}
