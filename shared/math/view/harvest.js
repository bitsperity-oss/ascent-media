import { bench,shadow } from "../material/bench.js";
import { turnedFruit } from "../material/turned-fruit.js";
import { gradient,layer,ellipse } from "./surface.js";
import { wood } from "../material/wood.js";
import { label,box,line,polygon,dot } from "./draw.js";
import { distribution } from "../models/distribution.js";
import { decimal } from "./plot.js";
import { toss } from "../core/motion.js";

// Positions are evenly spaced. Each row on a plate is centered so
// that the horizontal center of mass always lies over that label.
export const balanceX=x=>134+x*246;
export function stackPositions(index,count){
  if(!Number.isSafeInteger(count)||count<0||count>10)throw RangeError("Höchstens zehn Früchte");
  const points=[];
  for(let row=0;points.length<count;row++){
    const n=Math.min(4-row,count-points.length);
    for(let i=0;i<n;i++)points.push([balanceX(index)+(i-(n-1)/2)*41,179-row*42]);
  }
  return points;
}
export function balanceValue(counts){
  return counts.some(v=>v>0)?distribution([0,1,2],counts,{counts:true}).mean.number():null;
}
export function harvest(mode="autumn"){
  const where=bench(mode,382),fruit=turnedFruit();
  const bar=layer(664,44,g=>wood(g,664,44,297),1.6);
  return (ctx,counts,{variant=0,center=balanceValue(counts),flight,progress=1,
    read=true,show=true,caption}={})=>{
    const support=balanceX(center??1);
    where(ctx,()=>{
      shadow(ctx,381,344,330,21);
      const brass=gradient(ctx.createLinearGradient(0,212,0,331),"#613319","#f5bc63","#fbdc79","#b26828","#54311c");
      if(show&&center!=null){
        shadow(ctx,support,338,95,13);
        polygon(ctx,[[support-52,331],[support,265],[support+52,331]],brass,"#3e2c1c",3);
        box(ctx,support-61,322,122,16,"#583623",6,"#392017");
        dot(ctx,support,308,7,"#ffcd68","#453421",2);
      }
      ctx.drawImage(bar,48,222,664,44);
      box(ctx,48,222,664,44,"#47281754",3,"#492314");
      line(ctx,[[50,224],[710,224]],"#ffc786",3);
      for(let i=0;i<=20;i++){
        const x=balanceX(i/10);
        line(ctx,[[x,264],[x,i%5?258:247]],"#532d1b",2.4);
      }
      if(show&&center!=null){
        line(ctx,[[support,268],[support,241]],"#fff2a5",4.4);
        polygon(ctx,[[support-7,248],[support,237],[support+7,248]],"#fffad2");
      }
      for(const [i,n] of counts.entries()){
        const x=balanceX(i);
        box(ctx,x-14,206,28,17,brass,2,"#5c2c14");
        polygon(ctx,[[x-95,195],[x+95,195],[x+69,214],[x-69,214]],brass,"#542416",2);
        ellipse(ctx,x,194,95,9);
        ctx.fillStyle="#63351d";ctx.fill();
        for(const [j,q] of stackPositions(i,n).entries()){
          if(flight?.to===i&&j===n-1&&progress<1)continue;
          fruit(ctx,variant,...q,20.5);
        }
        line(ctx,[[x-92,196],[x-59,202],[x+58,202],[x+92,196]],"#fbd175",5);
        box(ctx,x-36,224,72,29,"#492e23",6);
        label(ctx,i,x,238,{color:"#fff3ba",size:25,weight:600});
      }
      if(flight&&progress<1){
        const {from,to,origin}=flight;
        const end=to===null?[balanceX(from),-24]:stackPositions(to,counts[to]).at(-1);
        const point=toss(origin,end,Math.min(89,(origin[1]+end[1])/3),progress);
        fruit(ctx,variant,...point,20.5);
      }
      if(caption||read){
        const text=caption??(center==null?"Waage leer":"Mitte   "+decimal(center,3));
        box(ctx,222,341,316,52,"#143834ed",16);
        label(ctx,text,380,367,{size:29,color:"#fff0c1",max:299});
      }
    });
  };
}
