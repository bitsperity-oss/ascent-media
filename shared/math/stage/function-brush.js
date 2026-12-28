import { figurePoint } from "./stroke.js";
import "./function-brush.css";
import { mount } from "./mount.js";
import { button,el,icon } from "./dom.js";
import { picture } from "../view/picture.js";
import { clamp } from "../core/numbers.js";
import { sampledTrace,paintSamples } from "../models/strips.js";

// One height for each abscissa. A stroke interpolates missing samples
// even when touch events arrive sparsely. A whole stroke is undoable.
export function functionBrush({lead,width=760,height=400,grid,initial,quantum,describe,
  setting,derive,explain,label,paint,duration=6,start="Abspielen",paper="linen"}){
  const ui=mount({lead,layout:"function-brush",decoration:false});
  const instructions="Im Bild mit ← und → die Stelle wählen, mit ↑ und ↓ die Höhe ändern. Umschalt vergrößert den Schritt.";
  const canvas=el("canvas",{role:"img",tabindex:0,"aria-label":label,"aria-describedby":"brush-help"});
  canvas.style.aspectRatio=String(width/height);
  const position=el("div",{role:"status",class:"brush-pos"});
  const result=el("output",{class:"brush-report"});
  const reading=el("strong",{});
  const input=el("input",{type:"range","aria-label":setting.name,
    min:setting.min,max:setting.max,step:setting.step??"any",value:setting.initial});
  const run=button("",()=>{
    if(playing)playing=false;
    else if(ui.calm.matches){age=duration;playing=false;}
    else{if(age>=duration)age=0;playing=true;}
    last=null;controls();view.request();
  },null,"primary");
  const history=[],future=[];
  let values=initial.slice(),state,age=0,last=null,playing=false,held,prev,cursor=null;
  const n=initial.length-1,strip=()=>input.valueAsNumber;
  const view=picture(canvas,t=>{
    if(playing){
      if(last!==null)age=Math.min(duration,age+Math.min(.1,(t-last)/1000));
      last=t;
      if(age>=duration){playing=false;controls();}
    }
    return {width,height,paper,paint,t:age,reduced:ui.calm.matches,playing,model:{...state,cursor,progress:age/duration}};
  });
  const undo=button("Letzte Änderung zurück",()=>{
    if(held!=null||!history.length)return;
    future.push(values);values=history.pop();refresh();
  },"undo","round");
  const redo=button("Änderung wiederholen",()=>{
    if(held!=null||!future.length)return;
    history.push(values);values=future.pop();refresh();
  },"redo","round");
  const save=()=>{
    history.push(values);future.length=0;
    if(history.length>80)history.shift();
  };
  function reset(next){
    if(held!=null)return;
    save();cursor=null;values=next;refresh();
  }
  ui.content.append(canvas,
    el("div",{class:"brush-panel"},
      el("label",{},el("span",{},setting.name,reading),input),run),
    result,position,el("p",{id:"brush-help"},instructions));
  ui.tools.append(undo,redo,button("Leeren",()=>reset(values.map(()=>grid.y0))),
    button("Zurücksetzen",()=>{input.value=String(setting.initial);reset(initial.slice());},"reset","round"));
  function controls(){
    undo.disabled=held!=null||!history.length;
    redo.disabled=held!=null||!future.length;
    run.replaceChildren(icon(playing?"pause":"play"),playing?"Pause":age>=duration?"Wiederholen":age>0?"Fortsetzen":start);
  }
  function pointer(e,inside=false){
    const pos=figurePoint(canvas.getBoundingClientRect(),e,width,height);
    if(!pos)return null;
    const [x,y]=grid.model(...pos);
    if(inside&&(x<grid.x0||x>grid.x1||y<grid.y0||y>grid.y1))return null;
    return [Math.round(n*clamp((x-grid.x0)/(grid.x1-grid.x0))),limit(y)];
  }
  function limit(y){return clamp(Number((quantum*Math.round(y/quantum)).toPrecision(12)),grid.y0,grid.y1);}
  function refresh(){
    playing=false;last=null;age=0;
    const trace=sampledTrace(values,grid.x0,grid.x1);
    state={trace,...derive(trace,strip())};
    reading.textContent=setting.format(strip());
    input.setAttribute("aria-valuetext",reading.textContent);
    result.textContent=explain(state,strip());
    canvas.setAttribute("aria-label",label+" "+result.textContent);
    controls();showPosition();
  }
  function showPosition(){
    position.textContent=cursor==null?"":describe(...state.trace.knots[cursor]);
    view.request();
  }
  function stroke(pt){
    if(!pt)return;
    values=paintSamples(values,prev??pt,pt);
    prev=pt;cursor=pt[0];refresh();
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||held!=null)return;
    const pt=pointer(e,true);if(!pt)return;
    save();held=e.pointerId;canvas.setPointerCapture(held);
    stroke(pt);
  };
  canvas.onpointermove=e=>{if(held===e.pointerId)stroke(pointer(e));};
  function finish(e){
    if(held!==e.pointerId)return;
    if(e.type==="pointerup")stroke(pointer(e));
    held=null;prev=null;controls();
  }
  canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=finish;
  canvas.onkeydown=e=>{
    if(held!=null||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
    e.preventDefault();
    cursor??=0;
    const k=e.shiftKey?4:1;
    if(["ArrowLeft","ArrowRight"].includes(e.key)){
      cursor=clamp(cursor+(e.key==="ArrowLeft"?-k:k),0,n);showPosition();return;
    }
    save();
    const y=limit(values[cursor]+(e.key==="ArrowUp"?k:-k)*quantum);
    values=paintSamples(values,[cursor,values[cursor]],[cursor,y]);refresh();
  };
  input.oninput=()=>{cursor=null;refresh();};
  ui.calm.addEventListener("change",()=>{
    if(ui.calm.matches&&playing){playing=false;age=duration;controls();view.request();}
  });
  document.addEventListener("visibilitychange",()=>{last=null;});
  refresh();
}
