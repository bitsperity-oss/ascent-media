import { line,group,dot } from "./draw.js";
import { gradient } from "./surface.js";

export function pulley(ctx,x,y,r,angle){
  const turn=-angle;
  group(ctx,{x,y},()=>{
    dot(ctx,0,0,r,gradient(ctx.createLinearGradient(-r,0,r,0),
      "#533418","#a55522","#e4a857","#a0592d","#61301e"),"#351b10",4);
    for(const size of [.87,.75,.41,.35])dot(ctx,0,0,size*r,null,"#401f18",1.3);
    group(ctx,{angle:turn},()=>{
      for(let j=0;j<20;j++){
        const a=j*Math.PI/10;
        const along=q=>[r*q*Math.cos(a),r*q*Math.sin(a)];
        line(ctx,[along(j%5?.73:.45),along(.9)],j%5?"#4a261c":"#ffe6a3",j%5?1.5:3.4);
      }
    });
    dot(ctx,0,0,.29*r,"#4f2f28","#edb563",2);
    dot(ctx,0,0,.15*r,"#d1a063","#502d22",2.5);
  });
}
export function beltLayer(belt){
  const {length,point}=belt;
  const path=Array.from({length:481},(_,i)=>point(length*i/480));
  return (ctx,travel)=>{
    line(ctx,path,"#281611",9);
    line(ctx,path,"#a36b3f",5);
    for(let i=0;i<32;i++){
      const s=travel+i*length/32;
      line(ctx,[point(s-3),point(s+3)],i===0?"#fff0a0":"#e6b778",i===0?5:2.4);
    }
  };
}
