import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const board=ground(W,H);
const tone=k=>`hsl(${42+k*17} 78% ${72-Math.min(k,6)*1.5}%)`;
// √(2 + √(2 + …)). Level k starts inside the bar of level k − 1.
export const level=(x,y,w,h,k)=>{for(let i=0;i<k;i++){const s=h*.72;x+=s*1.72;w-=s*1.72+h*.05;y+=h*.17;h*=.79;}return [x,y,w,h];};
export function radical(ctx,x,y,w,h,color,opacity=1){
  const t=Math.max(1,h*.035);
  group(ctx,{opacity},()=>{line(ctx,[[x,y+h*.62],[x+h*.07,y+h*.56],[x+h*.19,y+h*.97],[x+h*.36,y],[x+w,y]],color,t*1.35);line(ctx,[[x+h*.07,y+h*.56],[x+h*.19,y+h*.97]],color,t*2.3);});
}
export function tower(ctx,[x,y,w,h],{levels=1,first=0}={}){
  for(let k=first;k<Math.ceil(levels);k++){
    const [a,b,c,d]=level(x,y,w,h,k);if(d<9)break;
    const o=Math.min(1,levels-k),color=tone(k);
    if(c<d*1.45){label(ctx,"…",a+c*.5,b+d*.58,{face:"Fraunces",size:d*.6,color:"#fff3cf"});break;}radical(ctx,a,b,c,d,color,o);
    group(ctx,{opacity:o},()=>{
      label(ctx,"2",a+d*.64,b+d*.58,{face:"Fraunces",size:d*.68,color:"#fff3cf"});
      if(levels>k+1)group(ctx,{opacity:Math.min(1,levels-k-1)},()=>label(ctx,"+",a+d*1.03,b+d*.58,{face:"Fraunces",size:d*.5,color:"#fff3cf"}));
    });
  }
}
export { group,line,polygon,dot,box,label,glow };
