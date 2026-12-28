import { mount } from "./mount.js";
import { el,button } from "./dom.js";
import { picture } from "../view/picture.js";
import "./rounds.css";

// A tap commits a whole next state. There is no score. The model
// owns the rule, the view owns the time between the last two states.
// Options affect future turns. Undo restores the previous state even if
// a student has since changed the rule. Returning null stops the run.
export function rounds({lead,initial,advance,options,describe,paint,action="Nächster Schritt",
  duration=2,width=760,height=400,paper="linen"}){
  const ui=mount({lead,layout:"rounds",decoration:false});
  const {content,tools,calm}=ui;
  const canvas=el("canvas",{"aria-hidden":true});
  canvas.style.aspectRatio=String(width/height);
  const scene=el("button",{type:"button",class:"still","aria-label":action+" im Bild"},canvas);
  const menu=el("div",{class:"variants"});
  const info=el("output",{class:"story","aria-live":"polite"});
  const next=button(action,go,"plus","primary");
  const back=button("Rückgängig",()=>{
    if(states.length>1){states.pop();origin=null;sync();}
  },"undo");
  const defaults=()=>Object.fromEntries(options.map(({id,start=0})=>[id,start]));
  let settings=defaults(),states=[initial],origin=null;
  const view=picture(canvas,t=>{
    const time=origin===null||calm.matches?duration:Math.min(duration,Math.max(0,(t-origin)/1000));
    if(time>=duration)origin=null;
    return {t:time,reduced:calm.matches,paint,width,height,paper,playing:time<duration,
      model:{settings,states,last:states.at(-2)??initial,current:states.at(-1)}};
  });
  const commands=options.map(({id,label,choices})=>{
    const readout=el("span",{});
    const control=el("button",{type:"button",onclick:()=>{
      settings={...settings,[id]:(settings[id]+1)%choices.length};
      sync();
    }},el("strong",{},label),readout);
    menu.append(control);
    return ()=>{readout.textContent=choices[settings[id]];};
  });
  function go(){
    const target=advance(states.at(-1),settings);
    if(target==null)return;
    ui.sound.act("tap",{level:.6});
    states.push(target);
    origin=performance.now();sync();
  }
  function sync(){
    commands.forEach(f=>f());
    const limit=advance(states.at(-1),settings)==null;
    next.disabled=scene.disabled=limit;
    back.disabled=states.length===1;
    info.textContent=describe(states,settings,limit);
    view.request();
  }
  scene.addEventListener("click",go);
  calm.addEventListener("change",view.request);
  content.append(scene,menu,info);
  tools.append(next,back,button("Zurücksetzen",()=>{
    states=[initial];settings=defaults();origin=null;sync();
  },"reset","round"));
  sync();
  return ui;
}
