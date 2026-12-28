import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,ROAD=396;
export const board=ground(W,H);
export const street=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,ROAD),"#0f1936","#273a63","#6d6283");g.fillRect(0,0,W,H);
  const r=random(12);for(let i=0;i<70;i++)dot(g,r()*W,r()*210,.5+r()*1.1,"#fff6d88c");
  for(const [base,color,lit] of [[300,"#26365a",0],[334,"#1a2846",.32]]){let x=-20;while(x<W){const w=62+r()*66,h=58+r()*86;box(g,x,base-h,w,ROAD-base+h,color);polygon(g,[[x-5,base-h],[x+w/2,base-h-20-r()*16],[x+w+5,base-h]],color);if(lit)for(let a=x+12;a<x+w-18;a+=24)for(let b=base-h+14;b<ROAD-46;b+=32)if(r()<lit)box(g,a,b,11,15,"#ffd98aa8",2);x+=w+4+r()*12;}}
  box(g,0,ROAD-14,W,18,"#414d66");box(g,0,ROAD+4,W,H-ROAD,"#1b2334");for(let i=0;i<9;i++)box(g,i*108+22,ROAD+36,54,4,"#8f97a655",2);
  grain(g,5,8);
},1.5);
const coats=["#c9604a","#4a8f8a","#d8a24a","#6a78b8","#a8658a","#6d9a5a"],skins=["#e8b48c","#b97c55","#f0c9a4","#8a5a3c"],hairs=["#3a2a24","#7a4a2a","#d8b070","#20202a"];
export function person(ctx,x,y,k=0,s=1){
  group(ctx,{x,y,sx:s},()=>{
    line(ctx,[[-6,-30],[-7,0]],"#2a3146",8);line(ctx,[[6,-30],[7,0]],"#2a3146",8);
    polygon(ctx,[[-13,-74],[13,-74],[18,-24],[-18,-24]],coats[k%6]);line(ctx,[[-14,-70],[-18,-42]],coats[k%6],8);line(ctx,[[14,-70],[18,-42]],coats[k%6],8);
    dot(ctx,0,-90,12.5,skins[k%4]);ctx.beginPath();ctx.arc(0,-92,13.5,Math.PI*.98,Math.PI*2.02);ctx.fillStyle=hairs[(k+1)%4];ctx.fill();
  });
}
// Buses keep to the right, so at the far kerb they head left.
export function bus(ctx,x,y,{s=1,riders=0,color="#d9694a"}={}){
  group(ctx,{x,y,sx:-s,sy:s},()=>{
    box(ctx,-150,-112,300,96,color,16);box(ctx,-150,-42,300,12,"#fff1d6c0");
    for(let i=0;i<9;i++){
      const a=-138+i*30.8;box(ctx,a,-100,28,48,"#ffeec0",5);
      ctx.save();ctx.beginPath();ctx.roundRect(a,-100,28,48,5);ctx.clip();
      const seats=[...(i<riders?[7.5]:[]),...(i+9<riders?[20.5]:[])];
      for(const q of seats){const k=i*3+(q>10?1:0);box(ctx,a+q-7,-66,14,20,coats[k%6],5);dot(ctx,a+q,-74,6.6,skins[k%4]);ctx.beginPath();ctx.arc(a+q,-75,7,Math.PI,0);ctx.fillStyle=hairs[(k+1)%4];ctx.fill();}
      ctx.restore();
    }
    for(const w of [-94,94]){dot(ctx,w,-14,20,"#161c2a");dot(ctx,w,-14,9,"#8d96a8");}
    dot(ctx,147,-28,6,"#fff6cf");glow(ctx,152,-28,40,.9);
  });
}
export function stop(ctx,x,y){
  line(ctx,[[x,y],[x,y-150]],"#aab4c6",6);dot(ctx,x,y-162,24,"#ffd36b","#2f5f58",6);label(ctx,"H",x,y-161,{size:27,weight:700,color:"#2f5f58"});
  line(ctx,[[x+122,y],[x+122,y-196],[x+96,y-206]],"#6d7890",6);glow(ctx,x+92,y-198,150,.8);dot(ctx,x+92,y-200,9,"#fff3c4");
}
export { group,line,polygon,dot,box,label,glow };
