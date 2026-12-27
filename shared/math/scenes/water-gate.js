import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line,polygon,box } from "../view/draw.js";
import { blade } from "../material/leaf.js";
import { wood } from "../material/wood.js";
import { frond } from "../material/botany.js";
import { pebble } from "../material/stone.js";
import { lilyPond } from "../material/jetty.js";
import { sluice } from "../models/sluice.js";
import { random } from "../core/numbers.js";

// The banks and streamlines use the same cross-sections. A change
// of sign reverses displacement, there is no reset of particles.
export function waterGate({seed=2401}={}){
  const sections=[[0,89],[225,89],[343,56],[410,56],[584,200],[760,228]];
  const gate=sluice(sections),rand=random(seed),pond=lilyPond(seed),leaf=blade(seed);
  const x0=gate.swept(88),scale=gate.swept(535)-x0;
  const shore=side=>sections.map(([x,r])=>[x,200+side*r]);
  const bank=layer(760,400,ctx=>{
    for(const side of [-1,1]){
      const y=200+side*200;
      polygon(ctx,[[0,y],...shore(side),[760,y]],gradient(ctx.createLinearGradient(0,y,0,200),"#1c4132","#a89b53","#6d5627"));
      group(ctx,{},()=>{
        ctx.clip();
        for(let i=0;i<2300;i++){
          const x=rand()*600,v=y-200*side*rand();
          line(ctx,[[x,v],[x+5,v-6*rand()]],i%3?"#eed57744":"#262e38aa",1.3);
        }
      });
      for(let j=0;j<68;j++){
        const d=rand()*gate.swept(586),[u,v]=gate.at(d,side);
        pebble(ctx,j+seed,u,v+200+side*14,10+rand()*19);
      }
      const top=side<0?0:256;
      box(ctx,336,top,91,154,"#281f16ab",6);
      group(ctx,{x:420,y:top,angle:Math.PI/2},()=>{
        wood(ctx,144,84,seed+(side+1));
        for(const v of [4,38,77])line(ctx,[[0,v],[144,v]],"#3e2412af",3);
        for(const u of [25,118]){
          box(ctx,u-9,0,18,84,"#33423c",2,"#22211c");
          for(const v of [12,69])dot(ctx,u,v,5,"#daa354","#130f0a",1.6);
        }
      });
      for(let j=0;j<9;j++){
        const x=rand()*330;
        frond(ctx,x,y,55+rand()*108,side<0?1.15:-1.35,j+seed);
      }
    }
  },1.65);
  const drops=Array.from({length:143},()=>[rand()*gate.area,rand()*1.94-.97,490+rand()*3400,rand()]);
  const position=(progress,lane=0)=>{
    const [x,y]=gate.at(x0+scale*progress,lane);
    return [x,200+y];
  };
  function draw(ctx,time,progress,{withLeaf=true}={}){
    pond(ctx,time);
    const shift=scale*progress;
    for(const [initial,lane,length,shine] of drops){
      const amount=(initial+shift%gate.area+gate.area)%gate.area;
      const path=Array.from({length:5},(_,i)=>{
        const [u,v]=gate.at(amount+(i-2)*length/4,lane);
        return [u,200+v+1.6*Math.sin(i+time+lane)];
      });
      line(ctx,path,shine>.8?"#faf3b6a8":"#ccfff74f",.7+shine*1.6);
    }
    const sun=gradient(ctx.createRadialGradient(550,191,8,563,178,225),"#fff0ae87","#ffee9a3a","#e6bf5600");
    box(ctx,0,0,760,400,sun);
    for(let i=0;i<71;i++){
      const u=522+99*Math.sin(127*i)+41*Math.cos(31*i),y=197+176*Math.sin(i*.65);
      const flash=.5+.5*Math.sin(i*9+time*2.7);
      ellipse(ctx,u,y,1+flash**4*(6+i%10),.7+flash**4*1.7,-.11);
      ctx.fillStyle=flash>.9?"#fffad1e8":"#ffe6c34c";ctx.fill();
    }
    ctx.drawImage(bank,0,0,760,400);
    line(ctx,[[378,142],[378,258]],"#fffcda",2.4,[7,7]);
    if(withLeaf){
      const [x,y]=position(progress,.15),angle=.25*Math.sin(x/65)-.08;
      group(ctx,{x,y,angle},()=>{
        ellipse(ctx,1,6,47,19);ctx.fillStyle="#08211e70";ctx.fill();
        leaf(ctx,{x:-42,area:.044,edge:"#ffe697"});
      });
    }
  }
  return {draw,position};
}
