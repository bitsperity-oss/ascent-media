import { bench } from "../material/bench.js";
import { box,label } from "../view/draw.js";
import { gradient } from "../view/surface.js";

export function waterBench(mode="lake",seed=185){
  const desk=bench(mode,seed,{foreground:false});
  const ink="#103937",cream="#fff7d4",mint="#aaf3e4",gold="#ffcb64";
  function stage(ctx){
    desk(ctx,()=>box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),
      "#072f358a","#12423783","#30181672")));
  }
  function word(ctx,s,x,y,color=cream,size=34,max=690){
    label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:7});
  }
  return {stage,word,ink,cream,mint,gold};
}
