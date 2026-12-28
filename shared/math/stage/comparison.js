import { mount } from "./mount.js";
import { captureDrag } from "./stroke.js";
import { button,el } from "./dom.js";
import { picture } from "../view/picture.js";
import { clamp,ease,mix } from "../core/numbers.js";
import "./comparison.css";

// Freely reversible arrangements of the same object. Choosing a stop
// or tracing it slowly with a finger follows exactly the same path.
// A change of specimen is separate and always returns to its first view.
export function comparison({states,paint,make,read,aria,variants=1,change="Anderes Beispiel",
  width=900,height=500,travel=760,hit}){
  const {content,tools,sound,calm}=mount({layout:"comparison",decoration:false});
  const canvas=el("canvas",{role:"img"});
  canvas.style.aspectRatio=width+" / "+height;
  const panel=el("div",{class:"compare-frame"},canvas);
  const title=el("strong"),value=el("span"),text=el("p");
  const live=el("div",{class:"compare-reading",role:"status","aria-atomic":"true"},title,value,text);
  const modes=el("div",{class:"compare-modes",role:"group","aria-label":aria});
  const last=states.length-1;
  let index=0,model=make(index),mode=0,ever=false,position=0,animation=null;
  const options=states.map((caption,i)=>{
    const choice=button(caption,()=>go(i));
    modes.append(choice);
    return choice;
  });
  const reset=button("Ausgangslage",()=>replace(0),"reset","round");
  if(variants>1)tools.append(button(change,()=>replace((index+1)%variants),"redo"));
  tools.append(reset);
  content.append(panel,modes,live);

  function show(){
    const report=read(model,mode,ever);
    title.textContent=report.title;
    value.textContent=report.value??"";
    value.hidden=!report.value;
    text.textContent=report.text;
    canvas.setAttribute("aria-label",report.description);
    for(const [i,b] of options.entries())b.setAttribute("aria-pressed",String(i===mode));
  }
  function advance(time){
    if(!animation)return;
    const {from,start,duration}=animation;
    const p=calm.matches?1:clamp((time-start)/duration);
    position=mix(from,mode,ease(p));
    if(p===1){position=mode;animation=null;}
  }
  const screen=picture(canvas,time=>{
    advance(time);
    return {width,height,model,paint,t:position,playing:!!animation};
  });
  function go(target){
    const now=performance.now();
    advance(now);
    const duration=calm.matches?0:Math.abs(target-position)*travel;
    if(target!==mode||Math.abs(position-target)>.01){
      sound.stop("hand");sound.enable();
      if(hit)hit(sound,mode,target,duration/1000);
      else sound.cue("paper",{level:.65,speed:target>mode?1.06:.93});
    }
    mode=target;
    ever||=mode>0;
    animation=duration>0?{from:position,start:now,duration}:null;
    if(!animation)position=mode;
    show();screen.request();
  }
  function replace(next){
    index=next;model=make(index);
    animation=null;position=mode=0;ever=false;
    sound.stop("hand");sound.enable();sound.cue("turn",{level:.6});
    show();screen.request();
  }
  captureDrag(canvas,event=>{
    const rect=canvas.getBoundingClientRect();
    const origin=event.clientX,from=position,example=model;
    let drag=false;
    return {
      write(e){
        if(example!==model)return;
        const dx=e.clientX-origin;
        if(!drag&&Math.abs(dx)<6)return;
        drag=true;animation=null;
        position=clamp(from+dx*last/rect.width,0,last);
        screen.request();
      },
      end(){if(drag&&example===model)go(Math.round(position));}
    };
  });
  modes.addEventListener("keydown",event=>{
    const step={ArrowLeft:mode-1,ArrowRight:mode+1,Home:0,End:last}[event.key];
    if(!Number.isInteger(step))return;
    event.preventDefault();
    const i=clamp(step,0,last);
    options[i].focus();go(i);
  });
  show();
}
