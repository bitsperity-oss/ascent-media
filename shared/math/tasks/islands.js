import { el,button } from "../stage/dom.js";
import { archipelago,islandStep } from "../models/archipelago.js";
import { polynomial } from "../core/expression.js";
import { ease } from "../core/numbers.js";
import { islandLake,distanceText } from "../scenes/islands.js";
import { picture } from "../view/picture.js";
import "./islands.css";

export function islandBoard({initial=archipelago(),key="islands"}={}){
  const lake=islandLake();
  return ({container,record,update,ui})=>{
    const read=()=>record.values[key]??initial;
    const input=el("input",{type:"text",maxlength:32,value:"1/2","aria-label":"Bruchteil"});
    const range=el("input",{type:"range",min:0,max:1,step:.001,value:0,"aria-label":"Zoom"});
    const notice=el("div",{role:"alert",class:"isle-alert"});
    const canvas=el("canvas",{"aria-hidden":"true"});
    const surface=el("button",{type:"button",class:"isle-lake",onclick:step},canvas);
    const add=button("Insel setzen",step,"plus","primary"),undo=button("Letzte Insel entfernen",back,"undo","round");
    container.append(surface,el("div",{class:"isle-pad"},
      el("label",{},"Bruchteil",input),add,undo,
      el("label",{class:"isle-lens"},"Übersicht",range,"Nähe"),notice));
    let start=-Infinity;
    const view=picture(canvas,t=>{
      const reduced=ui.calm.matches,arrival=reduced?1:ease((t-start)/570);
      return {playing:!reduced,reduced,paint:({ctx})=>lake(ctx,read(),{zoom:+range.value,arrival,time:reduced?0:t/1000})};
    });
    function sync(){
      const seq=read(),full=seq.length>=34;
      add.disabled=surface.disabled=full;
      undo.disabled=seq.length<=initial.length;
      notice.textContent=full?"Alle 34 Inseln gesetzt. Du kannst die letzte entfernen.":"";
      surface.setAttribute("aria-label","Auf den See tippen und nächste Insel setzen. "+seq.length+" Lichter, letzter Abstand "+distanceText(seq.at(-1).gap)+".");
      range.setAttribute("aria-valuetext",Math.round(range.value*100)+" Prozent Vergrößerungsweg");
      view.request();
    }
    function step(){
      if(add.disabled)return;
      let next;
      try{next=islandStep(read(),polynomial(input.value)[0]);}
      catch(e){notice.textContent=e.message;input.setAttribute("aria-invalid","true");return;}
      input.removeAttribute("aria-invalid");start=performance.now();
      update(key,next);sync();
    }
    function back(){
      start=-Infinity;input.removeAttribute("aria-invalid");
      update(key,read().slice(0,-1));sync();
    }
    input.onkeydown=e=>{if(e.key==="Enter")step();};
    range.oninput=()=>{start=-Infinity;update(key+"Zoom",+range.value);sync();};
    ui.calm.addEventListener("change",sync);sync();
    return {request:sync,destroy(){view.destroy();ui.calm.removeEventListener("change",sync);}};
  };
}
