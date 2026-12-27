import { adjust } from "./adjust.js";
import { button,el } from "../stage/dom.js";
import { motion } from "../core/motion.js";

// Regenerate a stable prefix when the count increases. A change to n
// or p starts a fresh prefix, so results from two laws are never pooled.
// Only counts and settings enter the answer record, never canvas data.
export function batches({controls=[],generate,actions,initial=1,limit=500,duration=1.5,
  key="count",restart=1,paint,alt,paper,describe}){
  if(![initial,limit,restart,...actions.map(a=>a.amount)].every(n=>Number.isSafeInteger(n)&&n>=0)||
    initial>limit||restart>limit||!(duration>0))throw RangeError("Umfang der Serien prüfen");
  return args=>{
    const {ui,update,record,container}=args;
    const state=Object.fromEntries(controls.map(c=>[c.key,record.values[c.key]??c.start??0]));
    let count=record.values[key]??initial,from=count,start=null,data=generate(state,count);
    function draw(frame){
      const perf=performance.now();
      const t=ui.calm.matches||start===null?duration:Math.min(duration,(perf-start)/1000);
      paint({...frame,m:motion(t,ui.calm.matches),data,count,from});
      if(t<duration)view.request();
      else start=null;
    }
    const view=adjust({controls,paint:draw,alt,paper})({...args,update:(id,v)=>{
      state[id]=v;update(id,v);
      run(restart,true);
    }});
    const canvas=container.querySelector("canvas");
    const strip=el("div",{style:"display:flex;flex-wrap:wrap;gap:7px;align-items:center;padding:9px 13px"});
    const buttons=actions.map(({label,amount})=>button(label,()=>run(count+amount,false),"plus"));
    strip.append(...buttons);container.append(strip);
    function sync(){
      canvas.setAttribute("aria-label",alt+" "+describe(data,count));
      buttons.forEach((b,i)=>b.disabled=count+actions[i].amount>limit);
      view.request();
    }
    function run(next,reset){
      if(next>limit)return;
      from=reset?0:count;count=next;
      data=generate(state,count);start=performance.now();
      update(key,count);sync();
    }
    if(record.values[key]===undefined)update(key,count);
    sync();
    ui.calm.addEventListener("change",view.request);
    return {request:view.request,destroy(){
      ui.calm.removeEventListener("change",view.request);view.destroy();
    }};
  };
}
