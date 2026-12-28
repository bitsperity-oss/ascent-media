import { mount } from "./mount.js";
import { el,button,icon } from "./dom.js";
import { picture } from "../view/picture.js";
import "./live.css";

// A continuous system reacts to controls without resetting its clock. An explicit
// pause freezes the flow while keeping measurements and controls live.
export function live({lead,state,controls,paint,describe,paper,width=880,height=440}){
  const ui=mount({lead,layout:"live",decoration:false});
  const {content,tools,calm}=ui;
  const canvas=el("canvas",{role:"img"});
  const data=el("output",{class:"readings"});
  const menu=el("div",{class:"actuators"});
  let values={...state},time=0,last=null,running=!calm.matches;
  const draw=picture(canvas,t=>{
    if(running&&last!==null)time+=Math.max(0,Math.min(.1,(t-last)/1000));
    last=t;
    return {t:time,reduced:calm.matches,paint,paper,width,height,model:values,playing:running};
  });
  const commands=controls.map(({name,change,label})=>{
    const control=button("",()=>{
      ui.sound.act("tap",{level:.57});
      values=change(values);
      update();
    });
    const text=el("strong",{}),status=el("span",{});
    control.append(text,status);
    menu.append(control);
    text.textContent=name;
    return ()=>{status.textContent=label(values);};
  });
  content.append(canvas,menu,data);
  const pause=button("Pause",()=>{running=!running;last=null;update();},"pause");
  tools.append(pause,button("Zurücksetzen",()=>{
    values={...state};time=0;last=null;running=!calm.matches;update();
  },"reset"));
  function update(){
    commands.forEach(f=>f());
    data.textContent=describe(values);
    canvas.setAttribute("aria-label",data.textContent);
    pause.replaceChildren(icon(running?"pause":"play"),running?"Pause":"Bewegen");
    draw.request();
  }
  document.addEventListener("visibilitychange",()=>{last=null;});
  calm.addEventListener("change",()=>{running=!calm.matches;last=null;update();});
  update();
  return ui;
}
