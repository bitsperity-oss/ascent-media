import { box,line } from "../view/draw.js";
import { waterCase } from "./water-case.js";
import { waterBench } from "./water-bench.js";
import { eventLevel } from "../models/daily-rain.js";
import { decimal } from "../view/plot.js";
import { waterJet } from "../material/water-jet.js";
import { supplyPipe } from "../material/oak-tank.js";
import { staff } from "../material/staff.js";
import { rings } from "../material/ripple.js";
import { reveal } from "../tasks/reveal.js";

export function waterLog(seed=286){
  const {stage,word,ink,mint,cream,gold}=waterBench("dawn",seed);
  const text=q=>decimal(q.number(),3)+" l";
  function note(ctx,t){
    box(ctx,37,335,686,54,ink,11,cream);
    word(ctx,t,380,363,gold,32,656);
  }
  function board({names,rows,alt,explain,before,after,focus}){
    const first=names.length===2?399:342,dx=names.length===2?211:154;
    return reveal({duration:5.7,alt,explain,paper:"night",requireAnswer:true,
      paint({ctx,m,model}){
        stage(ctx);
        box(ctx,35,18,690,296,"#0b3836e8",15,cream);
        line(ctx,[[60,78],[700,78]],cream,2.2);
        if(focus!=null)box(ctx,first+focus*dx-69,27,138,275,"#edcb5530",7,gold);
        for(const [i,name] of names.entries())word(ctx,name,first+i*dx,51,i===focus?gold:cream,32,dx-23);
        const dy=212/rows.length;
        for(const [i,[what,values,open=[]]] of rows.entries()){
          const y=87+dy*(i+.5);
          word(ctx,what,158,y,mint,30,208);
          for(const [j,value] of values.entries()){
            const t=model.show?m.range(.48+i*.85,1.14+i*.85):0;
            const hidden=open.includes(j);
            const s=typeof value==="string"?value:text(value);
            word(ctx,hidden&&t<1?"?":s,first+j*dx,y,hidden?gold:cream,32,dx-23);
          }
        }
        note(ctx,model.show&&m.t>=4?after:before);
      }});
  }
  function tank(run,day,{title,events,before,after,alt,explain}){
    const d=run.days[day],limit=run.capacity.number();
    if(!Number.isInteger(limit)||limit<2||limit>10)throw RangeError("Skala für zwei bis zehn ganze Liter");
    const ticks=Array.from({length:limit+1},(_,i)=>[200*i/limit,i%2===0||i===limit?i:null]);
    return reveal({duration:7.8,alt,explain,requireAnswer:true,paper:"night",
      paint({ctx,m,model}){
        stage(ctx);
        const k=Number(m.t>=3.06),step=d.events[k],rain=step.type==="rain";
        const t=model.show?m.range(.3+3*k,2.77+3*k):0;
        const {litres,missing,overflow}=eventLevel(step,run.capacity,t);
        const level=290-200*litres/limit;
        const moving=t>0&&t<1&&step.request.n>0n;
        const clock=m.reduced?0:m.t;
        waterCase(ctx,{width:9,depth:5,height:10,wall:.14},{x:189,y:190,
          unit:20,pitch:0,yaw:0,fraction:litres/limit,ripple:clock});
        supplyPipe(ctx,[[0,31],[128,31],[154,53],[154,66]]);
        if(moving&&rain){
          waterJet(ctx,[154,67],[154,level],clock,15);
          rings(ctx,154,level,36,clock%1.35,{duration:1});
        }
        supplyPipe(ctx,[[100,283],[62,283],[43,299],[43,312]]);
        if(moving&&!rain&&litres>0)waterJet(ctx,[43,312],[43,403],clock,14);
        line(ctx,[[280,93],[312,93]],ink,8);
        line(ctx,[[280,91],[312,91]],gold,3.8);
        if(moving&&overflow>0){
          line(ctx,[[262,87],[311,87]],mint,7);
          waterJet(ctx,[311,87],[343,335],clock,12);
        }
        staff(ctx,{x:234,y:290,height:200,w:76,ticks,size:26});
        word(ctx,title,533,43,gold,36,365);
        word(ctx,"Start   "+text(d.enter),536,103,cream,33,358);
        for(const [j,s] of events.entries()){
          const active=moving&&j===k;
          box(ctx,360,138+j*59,363,52,active?ink:"#1534318a",9,active?gold:cream);
          word(ctx,s,542,164+j*59,active?gold:cream,32,341);
        }
        word(ctx,model.show&&m.t>=5.76?"Ende   "+text(d.end):"Ende   ?",536,296,mint,36,321);
        note(ctx,m.t>=5.87?after:overflow>0?"Die Tonne läuft über.":missing>0?"Die Tonne ist leer.":before);
      }});
  }
  return {board,tank};
}
