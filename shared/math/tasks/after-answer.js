import { motion } from "../core/motion.js";

// For an on-demand instrument, animate the consequence of a confirmed answer.
// Editing any control cancels the animation. No prediction is graded by timing.
export function afterAnswer(make,{duration=3,...config}){
  return args=>{
    const {ui,record}=args;
    let start,view;
    function paint(frame){
      if(!record.done)start=undefined;
      const now=performance.now(),calm=ui.calm.matches;
      const t=record.done?(calm?duration:Math.min(duration,(now-(start??=now))/1000)):0;
      config.paint({...frame,m:motion(t,calm)});
      if(record.done&&t<duration)view.request();
    }
    view=make({...config,paint})(args);
    ui.calm.addEventListener("change",view.request);
    return {request:view.request,destroy(){
      ui.calm.removeEventListener("change",view.request);
      view.destroy();
    }};
  };
}
