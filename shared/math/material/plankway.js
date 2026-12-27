import { random } from "../core/numbers.js";
import { wood } from "./wood.js";
import { streamBank } from "./stream-bank.js";
import { gradient,layer } from "../view/surface.js";
import { box,dot,group,line } from "../view/draw.js";

// A static timber deck laid across moving water. Cache the grain in
// board coordinates. The mathematical ruler is added by the caller.
export function plankway(seed=563){
  const water=streamBank(seed);
  const deck=layer(820,536,ctx=>{
    const rng=random(seed),face=layer(220,740,g=>wood(g,220,740,seed+29),1.85);
    for(const y of [216,325]){
      group(ctx,{},()=>{
        ctx.shadowOffsetY=19;ctx.shadowColor="#05191ed0";ctx.shadowBlur=22;
        box(ctx,-4,y-15,828,38,"#362419",7);
        box(ctx,0,y-18,820,34,"#7e4922",5);
      });
    }
    for(let i=0;i<24;i++){
      const x=410+(i-11.5)*32,w=31-rng()*1.7,h=169+rng()*15;
      group(ctx,{x,y:270+(rng()-.5)*5,angle:(rng()-.5)*.021},()=>{
        box(ctx,-w/2,-h/2+6,w,h,"#492210",2);
        group(ctx,{},()=>{
          box(ctx,-w/2,-h/2,w,h,"#d49859",3);ctx.clip();
          ctx.rotate(Math.PI/2);
          ctx.drawImage(face,8,Math.floor(rng()*1240),361,60,-h/2,-w/2,h,w);
          box(ctx,-h/2,-w/2,h,w,gradient(ctx.createLinearGradient(0,-w/2,0,w/2),
            "#55290a9e","#4f230c37","#f3ab4712","#ffdc899b"),2);
          box(ctx,-h/2,-w/2,h,w,gradient(ctx.createLinearGradient(-h/2,0,h/2,0),
            "#ffeeb856","#ffeab514","#a651130c","#40201e70"),2);
        });
        for(const y of [-61,61]){
          const u=(rng()-.5)*5,v=y+(rng()-.5)*6;
          dot(ctx,u+1,v+2,5.6,"#4e220aaa");
          dot(ctx,u,v,4.2,gradient(ctx.createLinearGradient(u-4,v-5,u+3,v+4),"#ffe2a1","#9e7853","#372b22"),"#674123",1.3);
          line(ctx,[[u-2,v+1],[u+2,v-1]],"#412304",.9);
        }
      });
    }
    for(const y of [177,362]){
      line(ctx,[[0,y+3],[820,y+3]],"#180e0c77",8);
      line(ctx,[[0,y],[820,y]],"#835127",8);
      line(ctx,[[0,y-1],[820,y-1]],"#e1ae6d",5);
      for(let x=0;x<820;x+=6)line(ctx,[[x,y-3],[x+2.5,y+2]],"#42230e88",1.3);
      for(const x of [26,410,794]){
        dot(ctx,x+3,y+6,21,"#140e0b80");
        dot(ctx,x,y,18,gradient(ctx.createLinearGradient(x-14,y-14,x+17,y+17),"#ffeede","#cd9656","#784623"),"#4c2b17",3);
        for(let r=3;r<16;r+=3)dot(ctx,x-.7,y-.9,r,null,"#6b301f8a",1);
        for(let j=0;j<4;j++)line(ctx,[[x-13+3*j,y+11-4*j],[x+10+3*j,y+6-4*j]],j%2?"#93613b":"#ffe6b4",3);
      }
    }
  },1.65);
  return (ctx,time=0)=>{
    water(ctx,time);
    ctx.drawImage(deck,0,0,820,536);
  };
}
