import {forestTable} from "./bark.js";
import {group,line,dot,box,label,polygon} from "../view/draw.js";
import {layer,gradient} from "../view/surface.js";
import {grain} from "./fibre.js";
import {random} from "../core/numbers.js";

export const ink="#183d37",rust="#87341c",paper="#fff7df";
export const print=(ctx,s,x,y,color=ink,size=34,max=580)=>
  label(ctx,s,x,y,{face:"Fraunces",size,weight:580,color,max});

function leaf(ctx,x,y,angle,size){
  group(ctx,{x,y,angle,sx:size},()=>{
    ctx.beginPath();
    ctx.moveTo(-14,0);ctx.quadraticCurveTo(-3,-17,14,0);
    ctx.quadraticCurveTo(-4,14,-14,0);ctx.fillStyle=ink;ctx.fill();
    line(ctx,[[-15,0],[6,0]],"#dfcd95",1.3);
  });
}

// The plate and the deckled stock contain no text. Type is live and
// can be reused for a preview, a correction and the final printing.
export function schoolPress(seed=218){
  const desk=forestTable(),rng=random(seed);
  const stock=layer(682,376,g=>{
    const corners=[[9,7],[669,7],[669,368],[9,368]];
    const edge=[];
    for(const [i,[x,y]] of corners.entries()){
      const [u,v]=corners[(i+1)%4],n=Math.ceil(Math.hypot(u-x,v-y)/4);
      for(let j=0;j<n;j++)
        edge.push([x+(u-x)*j/n+rng()*2,y+(v-y)*j/n+rng()*2]);
    }
    const tone=gradient(g.createLinearGradient(46,8,583,300),"#e4d3a9","#fbf1d0","#fff9e0","#f1dfae","#fff6d5");
    polygon(g,edge,tone,"#8a693b",1);
    line(g,[[37,31],[642,31]],ink,2.4);
    for(const y of [100,106,291])line(g,[[37,y],[642,y]],ink,y===100?4:1.75);
    for(const x of [115,558]){
      for(const d of [-1,1])leaf(g,x+14*d,64,d*.4,d*1.12);
      dot(g,x,73,4,rust);
    }
    for(let i=0;i<515;i++){
      const x=rng()*648+13,y=rng()*349+13;
      line(g,[[x,y],[x+5*rng(),y+rng()]],"#97552514",.9);
    }
    grain(g,8,seed+7,.48);
  },1.83);
  return (ctx,draw,{name="Das Hofblatt",angle=-.018}={})=>{
    desk(ctx);
    group(ctx,{x:380,y:200,angle:angle+.08},()=>{
      box(ctx,-319,-161,640,334,"#3d1c0b80",7);
      box(ctx,-322,-167,638,333,"#dcb576",6,ink);
    });
    group(ctx,{x:380,y:200,angle},()=>{
      box(ctx,-323,-172,665,361,"#24140569",5);
      ctx.drawImage(stock,-341,-188,682,376);
      print(ctx,name,0,-122,ink,47,334);
      group(ctx,{x:-380,y:-200},draw);
    });
  };
}
