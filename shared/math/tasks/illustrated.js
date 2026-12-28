import { illustration } from "../stage/illustration.js";
import { solutionClip,stillDrawing } from "../models/solution-clip.js";

// A construction, proof or other input can have a separate explanatory
// image. Share its evidence and release both views when changing steps.
export function illustrated(step,spec){
  const clip=spec.duration===undefined?stillDrawing(spec):solutionClip(spec);
  function widget(args){
    const figure=illustration(clip,args);
    const body=step.widget(args);
    return {
      request(){figure.request();body?.request?.();},
      destroy(){figure.destroy();body?.destroy?.();}
    };
  }
  widget.clip=clip;
  return {...step,widget};
}
