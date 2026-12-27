import { tap } from "./tap.js";
import { beaker } from "./amount.js";
import { supply } from "../models/flow.js";
import { label } from "./draw.js";
import { decimal } from "./plot.js";

// One call creates one consistent set of streams, current fill level and readout.
// A shared pipe can cap the aggregate rate (with symmetric outlets).
export function tank(ctx,p,{x=380,y=340,w=500,h=170,count,capacity,rate,cap=Infinity,
  time=0,t=0,markers=[0,capacity],parts=1,show=true,open=true}){
  if(!(cap>=0&&rate>=0&&capacity>0))throw Error("Zulauf und Gefäß prüfen");
  const effective=count?Math.min(rate,cap/count):0;
  const data=supply(count,effective,capacity),v=data.volume(time);
  const surface=beaker(ctx,p,{x,y,w,unit:h/capacity,capacity,parts,volume:v,markers,size:24});
  const scale=Math.min(1.12,w/(Math.max(1,count)*123));
  for(let i=0;i<count;i++){
    const u=x-w/2+w/count*(i+.5)+39*scale;
    tap(ctx,u,y-h-23,{scale,t,rate:v<capacity&&open?effective:0,level:surface(v)});
  }
  if(show)label(ctx,decimal(v,1)+" l",x,y+29,{size:31,color:p.ink});
  return data;
}
