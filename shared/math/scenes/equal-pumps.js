import { oakTank,supplyPipe } from "../material/oak-tank.js";
import { landscape } from "../material/valley.js";
import { supply } from "../models/flow.js";
import { waterJet } from "../material/water-jet.js";
import { linear } from "../core/motion.js";
import { box,line,label } from "../view/draw.js";
import { decimal } from "../view/plot.js";

const cream="#fff3ca",ink="#123b36";
export function pumpComparison(){
  const sky=landscape(),r=117,h=180,y=300;
  const tank=oakTank(r,h,362),ticks=Array.from({length:5},(_,i)=>[i*h/4,6*i]);
  return ({initial=0,minutes=8,second=3,alt,explain})=>{
    if(!(initial>=0&&initial<24&&minutes>0&&second>0))throw RangeError("Fass und Zufluss prüfen");
    const cases=[supply(1,3,24-initial),supply(2,second,24-initial)];
    return {duration:6.4,requireAnswer:true,alt,explain,paint({ctx,m,model}){
      const t=model.show?minutes*m.range(.26,5.06,linear):0;
      sky(ctx,760,400,"lake",663);
      for(const [i,flow] of cases.entries()){
        const x=i?568:192,time=Math.min(t,flow.time);
        const running=t>0&&time<flow.time&&time<minutes;
        const stock=initial+flow.volume(time);
        tank(ctx,{x,y,ticks,staffWidth:68,fill:stock/24});
        if(initial>0){
          const level=y-h*initial/24;
          line(ctx,[[x-r+6,level],[x+5,level]],ink,6);
          line(ctx,[[x-r+6,level],[x+5,level]],"#ffce5f",3,[6,4]);
        }
        for(const shift of i?[-77,-11]:[-33]){
          const u=x+shift;
          const sign=shift===-11?1:-1;
          supplyPipe(ctx,[[u+sign*54,68],[u+sign*9,68],[u,77],[u,85]]);
          if(running)waterJet(ctx,[u,86],[u+sign*5,121],m.t,11*Math.sqrt((i?second:3)/3),{bend:.52});
        }
        box(ctx,x-112,6,224,45,ink,8);
        label(ctx,i?"2 Pumpen":"1 Pumpe",x,29,{color:cream,size:31});
        box(ctx,x-154,336,308,54,ink,8);
        const text=running?decimal(flow.total)+" l je Minute":decimal(time)+" min · "+decimal(stock)+" l";
        label(ctx,text,x,364,{color:cream,size:31,max:283});
      }
    }};
  };
}
