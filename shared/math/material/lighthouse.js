import { gradient } from "../view/surface.js";
import { group,dot,box,polygon,line } from "../view/draw.js";
import { landscape } from "./valley.js";
import { glow } from "./fireflies.js";
import { mirrorWater } from "./mirror.js";
import { pebble } from "./stone.js";

// Constant luminance. Encode durations in lengths or a clock outside this
// scene so an arbitrarily short interval never results in a rapid flash.
export function lighthouse(){
  const sky=landscape(),water=mirrorWater({bank:246});
  return (ctx,t=0)=>water(ctx,g=>{
    sky(g,760,366,"night",523);
    group(g,{x:172,y:246},()=>{
      polygon(g,[[-158,0],[-114,-16],[-68,-24],[-14,-35],[50,-22],[96,-19],[146,0]],"#172736");
      for(let j=0;j<14;j++){
        const a=j-6.5;
        group(g,{x:a*19,y:Math.abs(a)*4-22,sy:.58,sx:1},()=>pebble(g,j%2?6:2,0,9,20+j%4*4));
      }
      const colors=[["#747273","#d5d4ce","#fff8d2"],["#632727","#ae4835","#ffb368"]];
      for(let i=0;i<5;i++){
        const y=-24-28*i,r=36-3*i;
        const shade=gradient(g.createLinearGradient(-r,0,r,0),...colors[i%2]);
        polygon(g,[[-r,y],[r,y],[r-3,y-28],[3-r,y-28]],shade,"#24313d",1.3);
        if(i%2===0)box(g,-5,y-23,9,16,"#202532",4,"#fbd596");
      }
      box(g,-34,-174,68,11,"#27323b",3,"#a5a08a");
      box(g,-18,-207,36,33,"#ffdf84",2,"#351e1c");
      for(const x of [-30,-21,-8,8,21,30])line(g,[[x,-174],[x,Math.abs(x)>19?-189:-208]],"#162233",3);
      line(g,[[-32,-188],[32,-188]],"#283743",2.4);
      polygon(g,[[-26,-206],[0,-226],[26,-206]],"#a44332","#272130",2);
      dot(g,0,-227,4,"#ffe3b3");
      const beam=gradient(g.createLinearGradient(0,0,582,0),"#fff5b4aa","#ffe9a46c","#fbe99415");
      polygon(g,[[0,-191],[590,-218],[590,-29]],beam);
      glow(g,0,-191,47,"#ffcc6f");
    });
  },{time:t,tint:"#0c2d41"});
}
