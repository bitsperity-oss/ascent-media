import { figurePoint } from "./stroke.js";
import { mount } from "./mount.js";
import { el,button } from "./dom.js";
import { picture } from "../view/picture.js";
import "./sketchpad.css";

// A free sketch precedes instruction. Keep all geometry in model
// coordinates so any transformation or recolouring is reversible.
export function sketchpad({lead,initial,tools,paint,describe,within,width=760,height=600,
  label,unit=10,position=[0,0],paper="night"}){
  const ui=mount({lead,layout:"sketchpad",decoration:false});
  let strokes=initial(),mode=new Set(tools.filter(t=>t.active).map(t=>t.id)),lastPoint=[...position];
  const canvas=el("canvas",{role:"img",tabindex:0,"aria-label":label,"aria-describedby":"pad-controls"});
  canvas.style.aspectRatio=String(width/height);
  const panel=el("div",{class:"pad-controls",id:"pad-controls"});
  const info=el("output",{class:"pad-reading"});
  let draft=null,held=null,key=false;
  const future=[];
  const view=picture(canvas,()=>({paint,width,height,paper,model:{strokes,mode,draft,cursor:key?lastPoint:null}}));
  const switches=tools.map(({id,name})=>{
    const control=button(name,()=>{
      if(mode.has(id))mode.delete(id);else mode.add(id);
      sync();
    });
    panel.append(control);
    return ()=>control.setAttribute("aria-pressed",String(mode.has(id)));
  });
  const undo=button("Rückgängig",()=>{
    if(draft)draft=null;else if(strokes.length)future.push(strokes.pop());
    sync();
  },"undo");
  const redo=button("Wiederherstellen",()=>{
    if(future.length)strokes.push(future.pop());sync();
  },"redo","round");
  function reset(next){
    strokes=next;draft=null;held=null;lastPoint=[...position];future.length=0;sync();
  }
  panel.append(info,el("p",{},"Tastatur im Bild · Mit Pfeiltasten bewegen, mit Leertaste ansetzen und abheben. Escape verwirft den offenen Strich."));
  ui.content.append(canvas,panel);
  ui.tools.append(undo,redo,button("Leeren",()=>reset([])),button("Zurücksetzen",()=>{
    mode=new Set(tools.filter(t=>t.active).map(t=>t.id));reset(initial());
  },"reset","round"));
  function sync(){
    switches.forEach(s=>s());
    undo.disabled=!draft&&!strokes.length;
    redo.disabled=!!draft||!future.length;
    info.textContent=describe({mode,strokes,lastPoint,key,draft});
    view.request();
  }
  function finish(){
    if(draft){
      strokes.push(draft);
      draft=null;future.length=0;
    }
    held=null;sync();
  }
  function append(pt){
    const old=draft?.at(-1);
    if(!old||Math.hypot(pt[0]-old[0],pt[1]-old[1])>=2){
      lastPoint=pt;draft?.push(pt);view.request();
    }
  }
  function pointer(e){
    const pos=figurePoint(canvas.getBoundingClientRect(),e,width,height);
    if(pos)return [pos[0]-width/2,height/2-pos[1]];
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||held!=null)return;
    const pt=pointer(e);
    if(!pt||!within(pt))return;
    if(draft)finish();
    held=e.pointerId;canvas.setPointerCapture(held);
    key=false;draft=[];append(pt);sync();
  };
  canvas.onpointermove=e=>{
    if(held!==e.pointerId||!draft)return;
    const pt=pointer(e);
    if(pt&&within(pt))append(pt);
  };
  canvas.onpointerup=e=>{
    if(held!==e.pointerId)return;
    const pt=pointer(e);
    if(pt&&within(pt))append(pt);
    finish();
  };
  canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(held===e.pointerId)finish();
  };
  canvas.onkeydown=e=>{
    if(held!=null)return;
    const move={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
    if(!move&&![" ","Enter","Escape"].includes(e.key))return;
    e.preventDefault();key=true;
    if(move){
      const pt=lastPoint.map((v,i)=>Math.round(v)+move[i]*unit*(e.shiftKey?3:1));
      if(within(pt))append(pt);
    }else if(e.key==="Escape")draft=null;
    else if(!e.repeat){
      if(draft)finish();else draft=[lastPoint];
    }
    sync();
  };
  sync();return ui;
}
