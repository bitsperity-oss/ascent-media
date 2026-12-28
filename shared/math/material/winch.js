import {group,line,dot,box,polygon} from "../view/draw.js";
import {gradient,layer} from "../view/surface.js";
import {quartz} from "./quartz.js";
import {nightGrass} from "./fireflies.js";
import {spruce} from "./spruce.js";
import {alpineLake} from "./alpine-lake.js";
import {grain} from "./fibre.js";
import {random} from "../core/numbers.js";

const iron="#2c1e19",amber="#f2bc62";
function wood(ctx,x,w){
  box(ctx,x,0,w,400,gradient(ctx.createLinearGradient(x,0,x+w,0),"#2b2421","#614327","#895d38","#47331e"));
  const r=random(892);
  for(let i=0;i<73;i++){
    const u=x+w*r(),y=r()*400;
    line(ctx,[[u,y],[u-1,y+r()*26],[u+2,y+64]],i%2?"#3016095a":"#d99f6933",r()*2.5);
  }
  box(ctx,x-4,193,w+8,14,"#d39440",2,"#493210");
  box(ctx,x-4,197,w+8,5,"#ffd78a",1);
}
function grove(){
  const grass=nightGrass(918),pine=spruce(56);
  const surface=layer(760,400,ctx=>{
    grass(ctx,0);
    for(const [x,h] of [[45,326],[132,254],[223,386],[353,264],[454,420],[53,488],[321,560]]){
      pine(ctx,x,453,h);
    }
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),"#08232990","#05251e33","#15393062"));
    wood(ctx,15,51);grain(ctx,9,928,.84);
  },1.42);
  return ctx=>ctx.drawImage(surface,0,0,760,400);
}
export function lampSite(kind){
  if(kind===0)return quartz(175);
  if(kind===1)return grove();
  const lake=alpineLake({horizon:280});
  return (ctx,t)=>{
    lake(ctx,t,{shade:.56});
    // The distant shore is not the local water level. The mast meets
    // the water a full 3 m (162 drawing units) below the brass ring.
    group(ctx,{},()=>{
      ctx.beginPath();ctx.rect(0,0,760,362);ctx.clip();
      wood(ctx,20,26);
    });
    for(const [dy,w] of [[0,31],[5,26],[14,45],[25,32]])line(ctx,[[33-w,362+dy],[33+w,362+dy]],"#fce5b294",2);
  };
}
export function brassLamp(ctx,x,y,t){
  const light=gradient(ctx.createRadialGradient(x,y,5,x,y,145),"#fff5b4ee","#ffbd5477","#ffb33f33","#ffba3800");
  dot(ctx,x,y,145,light);
  line(ctx,[[x,-10],[x,y-31]],iron,5.5);
  line(ctx,[[x-1,-10],[x-1,y-31]],"#ffe1a0",1.7);
  group(ctx,{x,y},()=>{
    const brass=gradient(ctx.createLinearGradient(-22,0,22,0),"#643216",amber,"#fff0aa","#d18124","#793b19");
    const glass=gradient(ctx.createLinearGradient(-16,0,14,0),"#eca545","#fff7ab","#fffde5","#ffed9f","#e78a13");
    dot(ctx,0,-29,6,null,iron,4.7);dot(ctx,0,-29,6,null,amber,2.4);
    box(ctx,-18,-21,36,43,glass,11,iron);
    dot(ctx,0,1,13+.5*Math.sin(t*5),"#fffce2");
    for(const k of [-1,1]){
      line(ctx,[[k*17,-20],[k*21,1],[k*17,20]],iron,4.7);
      line(ctx,[[k*16,-20],[k*19,1],[k*16,20]],amber,2);
    }
    polygon(ctx,[[-24,-16],[-16,-25],[16,-25],[24,-16]],brass,iron,2);
    box(ctx,-22,17,44,10,brass,4,iron);
    line(ctx,[[-10,-10],[-12,8]],"#fffeeb",2.4);
    for(const dx of [-13,-7,7,13])dot(ctx,dx,22,1.3,iron);
    // The white pin, rather than the handle, gives the reading.
    line(ctx,[[17,0],[42,0]],"#0d262c",7);line(ctx,[[17,0],[42,0]],"#fff2a1",3);
    dot(ctx,42,0,4.6,"#fff9b4","#482711",2);
  });
}
