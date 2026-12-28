import {solutionClip} from "../models/solution-clip.js";
import {illustration} from "../stage/illustration.js";
import {el} from "../stage/dom.js";
import "./worked-picture.css";

// Keep the learner's own construction in place. Its explanation belongs by
// the feedback, including on a phone where the original is above the fold.
// It only exists while this step is solved. Editing removes it immediately.
export function workedPicture(instrument,spec){
  const clip=solutionClip({...spec,requireAnswer:true});
  function widget(context){
    const {ui,record}=context;
    const original=instrument(context);
    const result=ui.content.querySelector(".workpad:not([hidden]) .result");
    let display,box,resize;
    function clear(){
      cancelAnimationFrame(resize);
      display?.destroy();display=undefined;
      box?.remove();box=undefined;
    }
    function sync(first){
      if(!record.done){if(display)clear();return;}
      if(display){display.request();return;}
      box=el("div",{class:"worked-picture"});
      result.querySelector("strong").after(box);
      display=illustration(clip,{...context,container:box});
      if(!first)resize=requestAnimationFrame(()=>{
        if(document.activeElement!==result||!box?.isConnected)return;
        const bounds=result.getBoundingClientRect();
        if(bounds.top<0||bounds.bottom>innerHeight)result.scrollIntoView({block:"start"});
      });
    }
    sync(true);
    return {request(){original.request();sync(false);},destroy(){clear();original.destroy();}};
  }
  widget.clip=clip;
  return widget;
}
