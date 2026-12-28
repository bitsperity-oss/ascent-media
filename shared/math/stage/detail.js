import { installFormulaReader } from "./formula-reader.js";
import { captureDrag } from "./stroke.js";
import { el,button } from "./dom.js";
import { detailLevels,detailFit,detailWindow } from "../models/detail-window.js";
import { picture } from "../view/picture.js";
import { readingFor } from "../view/reading.js";
import { clamp } from "../core/numbers.js";

export function pointInShot(canvas,shot,event){
  const rect=canvas.getBoundingClientRect(),box=[rect.width,rect.height];
  const size=detailFit([shot.width??760,shot.height??400],box).size(1);
  return detailWindow(size,box).at([event.clientX-rect.left,event.clientY-rect.top]);
}

export function detailButton(click,label="Bildlupe öffnen"){
  const control=button("Lupe",click,"loupe","still-open");
  control.setAttribute("aria-label",label);
  control.setAttribute("aria-haspopup","dialog");
  return control;
}

// No second clock or host connection. The drawing is rendered anew at
// the requested resolution. Only the overview is a copy. Reading is the
// default. A task may supply its own controls and keep a local draft.
export function openDetail(shot,{stamp="",caption="",math="",alt=caption,point,instrument}={}){
  const scene=[shot.width??760,shot.height??400];
  const canvas=el("canvas",{role:"img","aria-label":alt});
  const port=el("div",{class:"detail-port",tabindex:0,role:"region",
    "aria-label":instrument?.label??"Bildausschnitt","aria-describedby":"detail-help"},canvas);
  const well=el("div",{class:"detail-well"},port);
  const header=el("div",{class:"detail-title"},el("h2",{},"Bildlupe"),stamp?el("span",{},stamp):"");
  const less=button("Verkleinern",()=>step(-1),"minus","round");
  const more=button("Vergrößern",()=>step(1),"plus","round");
  const factor=el("output",{"aria-label":"Vergrößerung gegenüber dem ganzen Bild"});
  const whole=button("Ganzes Bild",()=>setLevel(1),null,"detail-fit");
  const leave=button("Lupe schließen",()=>dialog.close(),"close","round detail-leave");
  const controls=el("div",{class:"detail-tools"},header,whole,
    el("div",{class:"detail-level"},less,factor,more),leave);
  const thumb=el("canvas",{"aria-hidden":"true",width:304,height:Math.round(304*scene[1]/scene[0])});
  const mark=el("span",{"aria-hidden":"true"});
  const map=el("button",{type:"button",class:"detail-mini",
    "aria-label":"Stelle wählen oder mit Eingabe zentrieren"},thumb,mark);
  map.style.setProperty("--mini-width",Math.round(46*scene[0]/scene[1])+"px");
  const help=el("span",{id:"detail-help"},instrument?.guide??"Stelle im kleinen Bild wählen. Zum Verschieben ziehen oder Pfeiltasten nutzen.");
  const notes=el("div",{class:"detail-notes"},
    el("div",{class:"detail-reference"},map,help),
    instrument?.controls??el("div",{class:"detail-copy"},math?el("strong",{},math):"",el("p",{},caption)));
  const dialog=el("dialog",{class:"detail","aria-label":"Bildlupe"},controls,well,notes);
  let fit,level,center=point??[.5,.5],movable,reading,aligned;
  const size=()=>[canvas.offsetWidth,canvas.offsetHeight];
  const windowAt=()=>detailWindow(size(),[port.clientWidth,port.clientHeight],[port.scrollLeft,port.scrollTop]);

  function sync(){
    if(!dialog.open||!port.clientWidth||!port.clientHeight)return;
    const frame=windowAt(),[x,y,w,h]=frame.box;
    center=frame.at();
    if(reading){
      const target=frame.read(reading,scene);
      aligned=center.every((value,i)=>Math.abs(value-target[i])*size()[i]<=1);
    }
    mark.style.left=x*100+"%";mark.style.top=y*100+"%";
    mark.style.width=w*100+"%";mark.style.height=h*100+"%";
    movable=w<1||h<1;
    port.classList.toggle("movable",movable);
  }
  function move(target,anchor){
    const [left,top]=windowAt().scroll(target,anchor);
    port.scrollTo(left,top);
    sync();
  }
  function setLevel(value,anchor){
    const target=anchor?windowAt().at(anchor):center;
    // Stay on the beginning of a long line until the reader pans away.
    const start=aligned&&value>1&&!anchor;
    level=value;
    const [w,h]=fit.size(level);
    canvas.style.width=w+"px";canvas.style.height=h+"px";
    factor.textContent=String(level).replace(".",",")+" ×";
    const previous=document.activeElement;
    more.disabled=level===detailLevels.at(-1);
    less.disabled=whole.disabled=level===1;
    if(previous?.disabled)port.focus({preventScroll:true});
    move(start?windowAt().read(reading,scene):target,anchor);
  }
  function step(direction,anchor){
    const i=clamp(detailLevels.indexOf(level)+direction,0,detailLevels.length-1);
    setLevel(detailLevels[i],anchor);
  }
  function resize(){
    if(!dialog.open||!well.clientWidth||!well.clientHeight)return;
    fit=detailFit(scene,[well.clientWidth,well.clientHeight]);
    setLevel(level??(point?Math.max(fit.start,2):fit.start));
  }
  function focus(target){
    if(!movable)setLevel(Math.max(fit.start,2));
    move(target);
  }
  function choose(event){
    const rect=map.getBoundingClientRect();
    focus([clamp((event.clientX-rect.left)/rect.width),clamp((event.clientY-rect.top)/rect.height)]);
  }
  const stopChoosing=captureDrag(map,()=>({write:choose}));
  map.addEventListener("click",event=>{if(!event.detail)focus([.5,.5]);});

  // Native scrolling retains touch inertia and trackpad gestures. Mouse
  // dragging works even when the pointer leaves the crop.
  port.addEventListener("scroll",sync);
  const stopPanning=captureDrag(port,start=>{
    if(start.pointerType==="touch"||!movable)return;
    const x=start.clientX+port.scrollLeft,y=start.clientY+port.scrollTop;
    port.classList.add("held");
    return {
      write(event){port.scrollTo(x-event.clientX,y-event.clientY);},
      end(){port.classList.remove("held");}
    };
  });
  port.addEventListener("dblclick",event=>{
    if(instrument)return;
    const rect=port.getBoundingClientRect();
    const anchor=[event.clientX-rect.left,event.clientY-rect.top];
    if(level===detailLevels.at(-1))setLevel(1);
    else step(1,anchor);
  });
  dialog.addEventListener("keydown",event=>{
    if(event.altKey||event.metaKey||event.ctrlKey)return;
    const key=event.key;
    if(key==="+"||key==="="||key==="-")step(key==="-"?-1:1);
    else if(key==="0")setLevel(1);
    else if(key==="Home")move([.5,.5]);
    else if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(key)){
      const amount=event.shiftKey ? .75 : .18;
      port.scrollBy((Number(key==="ArrowRight")-Number(key==="ArrowLeft"))*port.clientWidth*amount,
        (Number(key==="ArrowDown")-Number(key==="ArrowUp"))*port.clientHeight*amount);
    }else return;
    event.preventDefault();
  });

  document.body.append(dialog);
  dialog.showModal();
  resize();
  let first=true,closeReader;
  function paint(view){
    if(!first)return shot.paint(view);
    first=false;
    const draw=()=>shot.paint(view);
    const inspect=()=>{
      if(point)draw();
      else reading=readingFor(view.ctx,draw);
    };
    if(instrument||!installFormulaReader)inspect();
    else closeReader=installFormulaReader(view.ctx,inspect,shot,{controls,whole,point,alt});
    if(reading&&dialog.open){
      const initial=fit.forRegion(reading);
      if(initial!==level){aligned=true;setLevel(initial);}
      else move(windowAt().read(reading,scene));
    }
  }
  const sceneView=picture(canvas,()=>({...shot,paint,playing:false}));
  const observer=new ResizeObserver(resize);
  observer.observe(well);
  let stampFrame=requestAnimationFrame(stampOverview);
  function stampOverview(){
    if(!dialog.open)return;
    const ctx=thumb.getContext("2d");
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(canvas,0,0,thumb.width,thumb.height);
  }
  function redraw(at){
    if(!dialog.open)return;
    if(at){
      const [x,y,w,h]=windowAt().box;
      const [u,v]=at;
      if(u<x+.08*w||u>x+.92*w||v<y+.08*h||v>y+.92*h)move(at);
    }
    sceneView.request();
    cancelAnimationFrame(stampFrame);
    stampFrame=requestAnimationFrame(stampOverview);
  }
  const unplug=instrument?.connect({dialog,port,canvas,redraw});
  port.focus({preventScroll:true});
  dialog.addEventListener("close",()=>{
    closeReader?.();
    unplug?.();
    stopChoosing();stopPanning();
    observer.disconnect();sceneView.destroy();
    cancelAnimationFrame(stampFrame);
    canvas.width=thumb.width=0;
    dialog.remove();
  },{once:true});
  return dialog;
}
