import { picture } from "../view/picture.js";
import { el } from "../stage/dom.js";

// A construction, proof or other input can have a separate explanatory
// image. Share its evidence and release both views when changing steps.
export function illustrated(step,{paint,alt,paper="linen",height=400,width=760}){
  return {...step,widget(args){
    const {container,record}=args;
    const canvas=el("canvas",{role:"img","aria-label":alt});
    canvas.style.aspectRatio=String(width/height);
    container.append(canvas);
    const figure=picture(canvas,()=>({paint,paper,width,height,model:record}));
    const body=step.widget(args);
    return {
      request(){figure.request();body?.request?.();},
      destroy(){figure.destroy();body?.destroy?.();}
    };
  }};
}
