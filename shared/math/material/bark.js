import { gradient,layer,ellipse } from "../view/surface.js";
import { group,box,line,dot } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { grain } from "./fibre.js";
import { wood } from "./wood.js";
import { frond } from "./botany.js";

// Birch strips and dark ridges are fixed in the panel's own coordinates.
export function bark(kind,seed=955){
  const rng=random(seed),roof=kind==="roof",gable=kind==="gable";
  return layer(400,340,g=>{
    g.fillStyle=gradient(g.createLinearGradient(0,0,370,193),...(roof?
      ["#834425","#79351d","#ad5527","#723018"]:["#eab368","#fff3bb","#edba75","#c27b3e"]));
    g.fillRect(0,0,400,340);
    for(let i=0;i<580;i++){
      const x=rng()*400,y=rng()*340,l=(.07+rng()**4)*187;
      const pts=Array.from({length:15},(_,j)=>{
        const u=(j/14-.5)*l,d=3.5*Math.sin(.049*(x+u)+.082*y)+rng()*2;
        return roof?[x+d*2,y+u]:[x+u,y+d];
      });
      line(g,pts,i%3?"#471e1044":"#ffe9b349",.6+rng()**3*5);
    }
    for(let i=0;i<14;i++){
      group(g,{x:rng()*400,y:rng()*340,angle:roof?Math.PI/2:-.05,sy:.3},()=>{
        for(let j=3;j>0;j--){
          ellipse(g,0,0,j*7,j*5);
          g.fillStyle=["#411e10","#5b2918c9","#95441b75"][j-1];g.fill();
        }
      });
    }
    if(kind==="wall"||gable){
      const windows=gable?[200]:[102,288];
      for(const x of windows){
        const y=gable?221:151;
        const glow=gradient(g.createRadialGradient(x,y,16,x,y,93),"#ffda56b5","#ffa23700");
        dot(g,x,y,94,glow);
        box(g,x-36,y-52,72,104,"#512b1a",7);
        box(g,x-29,y-44,58,87,"#ffdd72",2);
        box(g,x-22,y-38,44,75,"#fff4ad",2);
        line(g,[[x,y-49],[x,y+47]],"#613317",6);
        line(g,[[x-31,y],[x+31,y]],"#613317",6);
        box(g,x-43,y+44,86,10,"#6b361b",3);
      }
    }
    grain(g,20,seed,2);
  },1.35);
}
export function forestTable(){
  const paint=layer(760,400,g=>{
    wood(g,760,400,317);
    box(g,0,0,760,400,"#542d1ba3");
    for(let i=0;i<7;i++){
      const start=i*185-200;
      group(g,{x:start,angle:-.55},()=>{
        const beam=gradient(g.createLinearGradient(0,0,130,0),"#ffdf8200","#ffce677a","#ffda9600");
        box(g,-10,-110,130,770,beam);
      });
    }
    for(const [x,y,a,l] of [[-60,379,-1.2,316],[723,-22,2.38,234],[774,51,2.06,234],[18,445,-.82,253]])frond(g,x,y,l,a,l);
  },1.6);
  return ctx=>ctx.drawImage(paint,0,0,760,400);
}
