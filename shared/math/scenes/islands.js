import { landscape } from "../material/valley.js";
import { spruce } from "../material/spruce.js";
import { pebble } from "../material/stone.js";
import { mirrorWater } from "../material/mirror.js";
import { glow } from "../material/fireflies.js";
import { gradient } from "../view/surface.js";
import { line,group,label,box } from "../view/draw.js";
import { islandCamera } from "../models/archipelago.js";
import { clamp } from "../core/numbers.js";

export function distanceText(q){
  if(String(q).length<10)return String(q)+" m";
  const x=q.number();
  if(x>=.001)return "≈ "+Number(x.toPrecision(5)).toString().replace(".",",")+" m";
  const [a,e]=x.toExponential(3).split("e");
  const exponent=[...e].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[c]??"⁻").join("");
  return "≈ "+String(+a).replace(".",",")+" · 10"+exponent+" m";
}

export function islandLake(){
  const sky=landscape(),fir=spruce(),mirror=mirrorWater({bank:246});
  return (ctx,sequence,{zoom=0,arrival=1,time=0}={})=>{
    const lens=islandCamera(sequence,zoom,arrival),xs=sequence.map(lens.project);
    const latest=xs.length-1,ink="#fff8d2";
    mirror(ctx,g=>{
      sky(g,760,354,"night",41);
      g.fillStyle=gradient(g.createLinearGradient(0,104,0,246),"#adccc900","#f3dfb452","#a4d1cc9a");
      g.fillRect(0,104,760,142);
      xs.forEach((x,i)=>{
        if(x< -90||x>850)return;
        const space=Math.min(x-(xs[i-1]??-300),(xs[i+1]??1100)-x);
        const s=clamp(space/146),active=i===latest;
        group(g,{x,y:242,opacity:active?arrival:1},()=>{
          if(s>.03)group(g,{sx:s},()=>{
            group(g,{sy:.48,sx:1},()=>{
              pebble(g,6,-18,8,52);pebble(g,5,21,6,43);
              pebble(g,i%2?7:2,-2,-6,32);
            });
            fir(g,-24,-10,78+37*(1+Math.sin(31*i)));
            fir(g,24,-7,54+23*(1+Math.cos(18*i)));
            fir(g,40,-3,44);
          });
          line(g,[[0,0],[0,-39]],"#503a2e",2.4);
          glow(g,0,-40,Math.max(4,Math.min(43,space*.43))+(active?4:0),
            i>=latest-1?"#ffbb4a":"#d6f4ce",.92+.08*Math.sin(2*time+i));
        });
      });
    },{time});
    const a=xs.at(-2),b=xs.at(-1),d=b-a;
    if(arrival<1)return;
    for(const x of [a,b])line(ctx,[[x,253],[x,308]],ink,2,[3,5]);
    line(ctx,[[a,299],[b,299]],ink,2.4);
    const center=clamp((a+b)/2,185,575);
    box(ctx,center-168,322,336,55,"#081e2fdb",27);
    label(ctx,d<22?"Näher heranzoomen":distanceText(sequence.at(-1).gap),center,349,{color:ink,size:30,max:310});
  };
}
