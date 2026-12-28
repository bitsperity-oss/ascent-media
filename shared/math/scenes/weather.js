import { recordsOf } from "../models/contingency.js";
import { weatherLeaves } from "../material/weather-leaf.js";
import { landscape } from "../material/valley.js";
import { group,dot,line,box } from "../view/draw.js";
import { layer } from "../view/surface.js";

const rain=[1,4,7,10,14,16,19,23],wind=[1,2,7,9,10,12,13,16,17,19,21,23];
export const calendar=Array.from({length:24},(_,i)=>({id:i+1,rain:rain.includes(i+1),wind:wind.includes(i+1)}));
export const weather=recordsOf(calendar,e=>e.rain,e=>e.wind);

const sag=x=>12*(1-((x-380)/380)**2);
export function dayPosition(event){
  const x=80+120*((event.id-1)%6);
  const y=65+Math.floor((event.id-1)/6)*85+sag(x);
  return [x,y];
}
export function weatherScreen(){
  const view=landscape(),leaf=weatherLeaves();
  const back=layer(760,400,ctx=>{
    view(ctx,760,400,"lake",541);
    box(ctx,0,0,760,400,"#17333680");
    for(let j=0;j<4;j++){
      const cord=Array.from({length:51},(_,i)=>{
        const x=760*i/50;return [x,65+j*85+sag(x)];
      });
      line(ctx,cord,"#362519",4.5);
      line(ctx,cord,"#eab779",1.65,[3,3]);
      for(let k=0;k<6;k++){
        const [x,y]=dayPosition(calendar[6*j+k]);
        dot(ctx,x,y,6,"#efb861","#533623",2.3);
      }
    }
  },1.65);
  return (ctx,time,{turn=()=>0,shine=()=>0,opacity=1,leaves=true}={})=>{
    group(ctx,{opacity},()=>{
      ctx.drawImage(back,0,0,760,400);
      if(!leaves)return;
      for(const item of calendar){
        const [x,y]=dayPosition(item);
        const rock=Math.sin(x/93+time*2.7+y/94);
        leaf(ctx,item,x,y,{angle:-.12+.053*rock,turn:turn(item)+.16*rock*Math.cos(turn(item)),shine:shine(item)});
      }
    });
  };
}
