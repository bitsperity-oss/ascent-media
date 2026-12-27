import { adjust } from "./adjust.js";
import { el,button } from "../stage/dom.js";
import { motion } from "../core/motion.js";
import "./step-log.css";

// Rules can change at every step. Recorded states keep their incoming
// rule. Undo restores the previous state. Pinned comparisons survive
// branching and refer to specific states, not to an ambiguous step index.
export function stepLog({controls,initial,advance,paint,alt,summary,next="Weiterrechnen",
  pin="Festhalten",paper="night",limit=40,depth=3,duration=3}){
  if(!(duration>0&&[depth,limit].every(x=>Number.isSafeInteger(x)&&x>0)))throw RangeError("Lauf und Speicher prüfen");
  return args=>{
    const {ui,update,container,record}=args;
    const settings=Object.fromEntries(controls.map(c=>[c.key,record.values[c.key]??c.start??0]));
    let {steps=[initial],kept=[]}=record.values.log??{},origin;
    const current=()=>steps.at(-1);
    const trial=adjust({controls,alt,paper,paint(frame){
      const age=ui.calm.matches||origin==null?duration:Math.min(duration,(performance.now()-origin)/1000);
      paint({...frame,m:motion(age,ui.calm.matches),state:current(),settings,steps,kept,duration});
      if(age<duration)trial.request();
    }})({...args,update:(key,value)=>{settings[key]=value;update(key,value);sync();}});
    const run=button(next,()=>{
      if(steps.length>limit)return;
      const state=advance(current(),{...settings},steps.length);
      steps=[...steps,state];origin=performance.now();sync();
    },"next","primary");
    const save=button(pin,()=>{
      if(kept.includes(current()))return;
      kept=[...kept,current()].slice(-depth);origin=null;sync();
    },"plus");
    const undo=button("Rückgängig",()=>{
      if(steps.length>1)steps=steps.slice(0,-1);
      origin=null;sync();
    },"undo");
    const list=el("ol",{class:"log-pins","aria-label":"Festgehaltene Zustände"});
    container.append(el("div",{class:"log-actions"},run,save,undo),list);
    const canvas=container.querySelector("canvas");
    function sync(){
      const state=current();
      canvas.setAttribute("aria-label",alt+" "+summary(state));
      run.disabled=steps.length>limit;save.disabled=kept.includes(state);undo.disabled=steps.length===1;
      list.hidden=!kept.length;
      list.replaceChildren(...kept.map((s,i)=>{
        const item=el("li",{},summary(s));
        item.append(button("Eintrag "+(i+1)+" entfernen",()=>{
          kept=kept.filter((_,j)=>j!==i);sync();
          (list.querySelector("button")??save).focus();
        },"close","round"));
        return item;
      }));
      update("log",{steps,kept});trial.request();
    }
    const calm=()=>{origin=null;trial.request();};
    ui.calm.addEventListener("change",calm);
    sync();
    return {request:trial.request,destroy(){ui.calm.removeEventListener("change",calm);trial.destroy();}};
  };
}
