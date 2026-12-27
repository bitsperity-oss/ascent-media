import { group,box,line,dot,polygon } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { interpolate } from "../models/plane.js";
import { random } from "../core/numbers.js";
import { grain } from "./fibre.js";
import { sprout } from "../view/garden.js";
import { landscape } from "./valley.js";
import { staff } from "./staff.js";
import { frond } from "./botany.js";
import { rings } from "./ripple.js";

const ridge=[141,65],corner=[270,147],back=[406,111];
export function greenhouse(){
  const sky=landscape(),r=random(717);
  const scene=layer(760,400,ctx=>{
    sky(ctx,760,400,"dawn",171);
    polygon(ctx,[[0,237],[428,201],[760,255],[760,400],[0,400]],"#799360");
    for(let i=0;i<220;i++)sprout(ctx,r()*760,239+r()*197,3+r()*12,i*3);
    polygon(ctx,[[12,318],[273,337],[424,280],[382,243],[58,264]],"#1a3b2fb0");
    const wall=[[22,303],[22,147],ridge,corner,[270,308]];
    polygon(ctx,wall,"#325c4a");
    polygon(ctx,[corner,back,[406,257],[270,308]],"#274839");
    for(let i=0;i<60;i++){
      const x=35+r()*353,y=146+r()*96;
      const end=x<270?299:251;
      line(ctx,[[x,end],[x+8,y]],"#b6c778",2);
      for(let j=0;j<4;j++)sprout(ctx,x+6,y+(end-y)*j*.25,10+r()*15,333+i*3+j);
      if(i%3===0)dot(ctx,x+3,y+28,7,"#da6231");
    }
    const frame="#173f39";
    polygon(ctx,wall,gradient(ctx.createLinearGradient(142,94,153,291),"#fff5b4ac","#b4e0c569","#7bb6b471"),frame,7);
    polygon(ctx,[corner,back,[406,257],[270,308]],"#8acac269",frame,7);
    polygon(ctx,[ridge,[279,32],back,corner],gradient(ctx.createLinearGradient(264,39,291,139),"#ebf3cf","#7cb7b6"),frame,7);
    for(let i=1;i<6;i++){
      const u=i/6;
      line(ctx,[interpolate(ridge,[279,32],u),interpolate(corner,back,u),interpolate([270,308],[406,257],u)],frame,4);
      line(ctx,[[22+248*u,148],[22+248*u,305]],frame,4);
    }
    for(const k of [.52,.79]){
      line(ctx,[interpolate(ridge,corner,k),interpolate([279,32],back,k)],"#fbffdcaf",3);
    }
    line(ctx,[[20,147],corner,back],frame,7);
    line(ctx,[[22,220],[271,220],[406,180]],frame,5);
    line(ctx,[[101,301],[101,147],[188,147],[188,307]],"#264c43",8);
    box(ctx,155,227,20,6,"#d9b469",2);
    for(const edge of [8,4]){
      line(ctx,[[15,148],corner,back,[432,113],[432,156],[460,156],[460,176]],edge===8?"#5b402c":"#bf8b56",edge);
    }
    for(const [x,y,a,l] of [[-13,399,-.77,141],[746,396,-1.47,133],[791,361,-2.36,131]]){
      frond(ctx,x,y,l,a,l);
    }
    grain(ctx,9,38);
  },1.65);
  return ctx=>ctx.drawImage(scene,0,0,760,400);
}
export function rainfallOverRoof(ctx,t,intensity){
  if(intensity<=0)return;
  const r=random(129);
  group(ctx,{opacity:intensity},()=>{
    for(let i=0;i<256;i++){
      const x=r()*760;
      const hit=x<21||x>407?306:x<140?137-(x-21)*.66:x<279?55-(x-140)*.22:26+(x-279)*.6;
      const y=(r()*410+382*t)%410-16;
      if(y<hit)line(ctx,[[x,y],[x,y+11]],"#f0fffcd9",1.65);
    }
    for(let i=0;i<24;i++){
      const u=r(),k=(r()+t*.88)%1;
      const a=interpolate(ridge,[279,32],u),b=interpolate(corner,back,u);
      line(ctx,[interpolate(a,b,k*k),interpolate(a,b,Math.min(1,k*k+.09))],"#ffffffc9",2.4);
    }
  });
}
export function cask(ctx,{x=480,y=341,fill=0,t=0,stream=0}={}){
  group(ctx,{x,y},()=>{
    ellipse(ctx,0,4,110,24);ctx.fillStyle="#132f2577";ctx.fill();
    const drum=gradient(ctx.createLinearGradient(-86,0,86,0),"#663419","#be7140","#e5a056","#7f4629","#5b3827");
    ellipse(ctx,0,0,81,18);ctx.fillStyle=drum;ctx.fill();
    box(ctx,-81,-124,162,124,drum,5);
    for(let i=-3;i<=3;i++)line(ctx,[[23*i,-124],[23*i,11-Math.abs(i)*2]],"#5b3727aa",2.6);
    for(const y of [-96,-24])box(ctx,-84,y,168,11,"#334c42",4,"#9f9565");
    ellipse(ctx,0,-124,81,18);ctx.fillStyle="#332820";ctx.fill();ctx.strokeStyle="#ddad6f";ctx.lineWidth=5;ctx.stroke();
    box(ctx,-43,-107,50,109,"#102d2e",6,"#f0dbab");
    box(ctx,-40,-101*fill,44,101*fill,"#52b9bc",2);
    line(ctx,[[-40,-101*fill],[4,-101*fill]],"#b6e0d9",3);
    staff(ctx,{x:26,y:0,height:100,w:28,ticks:Array.from({length:11},(_,i)=>[i*10,null])});
    group(ctx,{opacity:stream},()=>{
      line(ctx,[[-20,-165],[-20,-124]],"#337f8a",10);
      line(ctx,[[-23,-165],[-23,-124]],"#93e6da",3);
      rings(ctx,-20,-124,42,t%2.1,{aspect:.21,duration:1});
    });
  });
}
