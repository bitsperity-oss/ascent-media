import { mount } from "./mount.js";
import { el,button,icon } from "./dom.js";
import { picture } from "../view/picture.js";
import "./live.css";
import "./instrument.css";

// An experimental instrument owns its model, including its recorded
// history. Gestures change the model in logical coordinates, while the
// clock stops for fine placement. Every gesture needs a key equivalent.
export function instrument({lead,initial,advance,draw,commands,touch,keys,describe,
  width=920,height=460,step=.25,keyHelp,stepName="Schritt",
  finished=()=>false,restart=()=>initial(),sampleKey}){
  const ui=mount({lead,layout:"live instrument",decoration:false});
  const {content,tools,calm}=ui;
  const canvas=el("canvas",{role:"img",tabindex:0,"aria-describedby":"keys"});
  canvas.style.aspectRatio=String(width/height);
  const menu=el("div",{class:"actuators"});
  const info=el("output",{class:"readings"});
  const help=el("p",{id:"keys",class:"keys"},keyHelp);
  let state=initial(),on=!calm.matches,last,held,reading;
  const frame=picture(canvas,t=>{
    if(on&&held==null&&last!=null)advance(state,Math.max(0,Math.min(.1,(t-last)/1000)));
    last=t;
    if(on&&finished(state)){on=false;sync();}
    else if(sampleKey&&sampleKey(state)!==reading)read();
    return {paint:draw,model:state,playing:on&&held==null,reduced:calm.matches,width,height};
  });
  const commandsUI=commands.map(({label,act,value})=>{
    const out=el("span",{});
    const control=button("",()=>{
      act(state);sync();
    });
    control.append(el("strong",{},label),out);
    menu.append(control);
    return ()=>{out.textContent=value(state);};
  });
  content.append(canvas,menu,info,help);
  const play=button("",()=>{
    if(finished(state))state=restart(state);
    on=!on;sync();
  });
  tools.append(play,button(stepName,()=>{
    if(finished(state))state=restart(state);
    on=false;advance(state,step);sync();
  },"next"),
    button("Zurücksetzen",()=>{state=initial();on=!calm.matches;sync();},"reset","round"));
  function read(){
    reading=sampleKey?.(state);
    info.textContent=describe(state);
    canvas.setAttribute("aria-label",info.textContent);
  }
  function sync(){
    last=undefined;
    if(finished(state))on=false;
    play.replaceChildren(icon(on?"pause":"play"),on?"Pause":finished(state)?"Neuer Lauf":"Bewegen");
    commandsUI.forEach(f=>f());
    read();
    frame.request();
  }
  function point(e){
    const r=canvas.getBoundingClientRect();
    const scale=Math.min(r.width/width,r.height/height);
    return [width/2+(e.clientX-r.left-r.width/2)/scale,height/2+(e.clientY-r.top-r.height/2)/scale];
  }
  canvas.addEventListener("pointerdown",e=>{
    if(held!=null||!e.isPrimary||e.button!==0||!touch(state,point(e),true))return;
    held=e.pointerId;
    canvas.setPointerCapture(held);
    // At the end of a scrolled page a shorter reading would otherwise
    // shift the instrument relative to the finger during a stroke.
    for(const node of [info,menu])node.style.minHeight=node.getBoundingClientRect().height+"px";
    sync();
  });
  function move(e){
    if(held===e.pointerId&&touch(state,point(e),false))sync();
  }
  function release(e){
    if(held!==e.pointerId)return;
    for(const node of [info,menu])node.style.minHeight="";
    held=undefined;sync();
  }
  canvas.addEventListener("pointermove",move);
  canvas.addEventListener("pointerup",e=>{
    // A quick stroke may arrive without a final move event.
    move(e);release(e);
  });
  canvas.addEventListener("pointercancel",release);
  canvas.addEventListener("lostpointercapture",release);
  canvas.addEventListener("keydown",e=>{
    if(keys(state,e.key)){
      e.preventDefault();sync();
    }
  });
  document.addEventListener("visibilitychange",()=>{last=undefined;});
  calm.addEventListener("change",()=>{on=!calm.matches;sync();});
  sync();
  return ui;
}
