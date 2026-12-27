import { stones, move } from "../models/bowls.js";
import { board } from "../view/bowl-board.js";
import { historyOf } from "../core/history.js";
import { el, button, icon, announce } from "./dom.js";
import { contacts } from "./sound.js";

export function trayGame({content, tools, calm}, counts) {
  const timeline = historyOf(stones(counts));
  const taps = contacts();
  const names = ["Erste", "Zweite", "Dritte"];
  const canvas = el("canvas", {"aria-hidden":"true"});
  const live = el("div", {class:"sr", role:"status", "aria-live":"polite"});
  const shell = el("div",{class:"tray"},canvas);
  const formula = el("output",{class:"counts","aria-live":"off"});
  const selected = el("span",{class:"selected"});
  const less = button("Einen weniger",()=>change(-1),"minus","round");
  const more = button("Einen mehr",()=>change(1),"plus","round");
  const cancel = button("Auswahl aufheben",()=>clear(),"close","round");
  const choices = el("div",{class:"picker"},less,selected,more,cancel);
  const help = el("p",{class:"tray-help",id:"move-help"});
  const strip = el("div",{class:"strip"},formula,choices,help);
  const undo = button("Rückgängig",()=>restore("undo"),"undo","round");
  const redo = button("Wiederholen",()=>restore("redo"),"redo","round");
  const reset = button("Ausgangslage",()=>restore("reset"),"reset","round");
  const audio = button("Holzklang",()=>{
    taps.toggle();
    audio.setAttribute("aria-pressed",String(taps.enabled));
    audio.replaceChildren(icon(taps.enabled ? "sound":"mute"));
    taps.tap();
  },"sound","round");
  audio.setAttribute("aria-pressed","true");
  tools.append(undo,redo,reset,audio);
  content.append(shell,strip,live);
  let source=-1, order=[], size=0, pointer=null, drag=null, hover=-1;
  const read=()=>({value:timeline.value,source,picked:order.slice(0,size),drag,hover});
  const view=board(canvas,read,calm);
  const targets=names.map((name,i)=>{
    const b=el("button",{type:"button",class:"bowl","aria-describedby":"move-help"});
    // Mouse and finger gestures are handled by pointer events. Keyboard and AT activate click.
    b.addEventListener("click", e=>{if(e.detail===0) activate(i);});
    b.addEventListener("keydown", e=>{
      if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) {
        e.preventDefault();
        targets[(i+(/Right|Down/.test(e.key)?1:2))%3].focus();
      }
    });
    shell.append(b);
    return b;
  });
  function paint() {
    const amounts=timeline.value.map(group=>group.length);
    formula.textContent=amounts.join("  +  ")+"  =  "+amounts.reduce((a,b)=>a+b,0);
    help.textContent=source===-1 ? "Kiesel ziehen oder zwei Mulden wählen." : "Wähle die Zielmulde.";
    targets.forEach((btn,i)=>{
      btn.setAttribute("aria-label",names[i]+" Mulde, "+amounts[i]+" Kiesel");
      btn.setAttribute("aria-pressed",String(i===source));
    });
    selected.textContent=size+" Kiesel";
    less.disabled=size<=1;
    more.disabled=size>=order.length;
    choices.hidden=source===-1;
    formula.hidden=source!==-1;
    undo.disabled=!timeline.canUndo;
    redo.disabled=!timeline.canRedo;
    reset.disabled=timeline.value.flat().every((id,i)=>id===i) && timeline.value.every((g,i)=>g.length===counts[i]);
    view.request();
  }
  function clear() {
    pointer=null;
    drag=null;
    source=-1;
    order=[];
    size=0;
    hover=-1;
    paint();
  }
  function change(delta) {
    size=Math.max(1,Math.min(order.length,size+delta));
    paint();
    announce(live,selected.textContent+" gewählt.");
  }
  function restore(action) {
    timeline[action]();
    clear();
    announce(live,formula.textContent);
  }
  function select(index,point) {
    const ids=timeline.value[index];
    if(!ids.length) return;
    source=index;
    order=point ? view.nearest(ids,point) : ids.slice();
    size=1;
    paint();
    announce(live,"Ein Kiesel gewählt. Mit Plus kannst du weitere mitnehmen.");
  }
  function activate(i,p) {
    if(i===source) return clear();
    taps.enable();
    if(source===-1) return select(i,p);
    timeline.set(move(timeline.value,source,i,read().picked));
    for(let n=0;n<Math.min(7,size);n++) taps.tap(1+n*0.14,calm.matches ? 0.015*n : 0.21+0.03*n);
    clear();
    announce(live,formula.textContent);
  }
  shell.addEventListener("pointerdown",e=>{
    if(pointer || !e.isPrimary || e.button!==0) return;
    const p=view.point(e);
    const hit=targets.indexOf(e.target), i=hit===-1 ? view.over(p) : hit;
    taps.enable();
    if(i<0) {
      if(source===-1) timeline.value.forEach((g,j)=>{
        if(g.length) taps.tap(0.8+0.12*g.length,0.07*j);
      });
      return;
    }
    shell.setPointerCapture(e.pointerId);
    pointer={id:e.pointerId,i,p,wasSelected:source!==-1};
    if(source===-1) select(i,p);
  });
  shell.addEventListener("pointermove",e=>{
    if(e.pointerId!==pointer?.id || source!==pointer.i) return;
    const p=view.point(e);
    if(!drag && Math.hypot(p.x-pointer.p.x,p.y-pointer.p.y)<6) return;
    drag=p;
    hover=view.over(p);
    view.request();
  });
  shell.addEventListener("pointerup",e=>{
    if(e.pointerId!==pointer?.id) return;
    const {i,wasSelected}=pointer;
    pointer=null;
    const target=view.over(view.point(e));
    if(drag){
      drag=null;
      hover=-1;
      if(target!==-1 && target!==source) {
        view.drop(read().picked,view.point(e));
        activate(target);
      }
      else if(!wasSelected) clear();
      else paint();
    } else if (wasSelected) activate(i);
  });
  shell.addEventListener("lostpointercapture",e=>{ if(pointer?.id===e.pointerId) clear(); });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape") clear();
    if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==="z") {
      e.preventDefault();
      restore(e.shiftKey ? "redo":"undo");
    }
  });
  paint();
}
