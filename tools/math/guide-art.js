import { surface } from "../../shared/math/view/surface.js";
import { mapWindow } from "../../shared/math/models/map-window.js";
import { mapFlight } from "../../shared/math/models/map-flight.js";
import { showMap } from "../../shared/math/view/map-layers.js";

import { firstGrade,views } from "./guide-index.js";

export const mapSize=[2.25,1.25];
export const windowAt=mapWindow(mapSize);
export function landscape(canvas,grade,script="/guide-map.js"){
  const width=Math.ceil(canvas.getBoundingClientRect().width*(window.devicePixelRatio||1)/9)*9;
  const options={last:views.length-1,margin:1.16,size:mapSize,resolution:Math.max(900,Math.min(1620,width*2))};
  const travel=mapFlight(grade-firstGrade,options),tiles=new Map();
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  let worker,paint,disposed=false,loading=false,clock,target=grade-firstGrade;
  const frame=canvas.parentElement;
  frame.setAttribute("aria-busy","true");

  const view=surface(canvas,(ctx,w,h,time)=>{
    if(disposed)return false;
    const dt=clock===undefined?16:Math.min(50,time-clock);
    const {level,need,ready}=travel.step(dt,key=>tiles.has(key));
    clock=need.length?undefined:time;
    const drawn=showMap(ctx,w,h,windowAt(level),key=>tiles.get(key),options);
    if(drawn)frame.classList.add("painted");
    frame.setAttribute("aria-busy",String(!ready));
    if(ready)canvas.dataset.level=String(level);
    return !ready&&!need.length;
  });

  function receive({image,key}){
    if(disposed){image.close?.();return;}
    tiles.set(key,image);
    loading=false;
    if(frame.getAttribute("aria-busy")==="true")view.request();
    queue();
  }
  async function fallback(key){
    // Keep a working map on browsers without transferable canvases.
    if(!paint){
      const renderer=await import(script);
      if(disposed)return;
      paint=renderer.renderMap(options);
    }
    setTimeout(()=>{if(!disposed)receive({key,image:paint(key)});},30);
  }
  function queue(){
    if(loading||disposed)return;
    const key=travel.order().find(key=>!tiles.has(key));
    if(key===undefined){worker?.terminate();worker=paint=undefined;return;}
    loading=true;
    if(worker)worker.postMessage({...options,key});
    else fallback(key);
  }
  function go(grade){
    target=grade-firstGrade;
    frame.setAttribute("aria-busy","true");
    travel.go(target,motion.matches);
    clock=undefined;
    queue();view.request();
  }
  function motionChanged(){go(target+firstGrade);}
  motion.addEventListener("change",motionChanged);
  if(typeof Worker==="function"&&typeof OffscreenCanvas==="function"){
    try{
      worker=new Worker(script,{type:"module"});
      worker.onmessage=event=>receive(event.data);
      worker.onerror=event=>{
        event.preventDefault();
        worker?.terminate();worker=undefined;loading=false;queue();
      };
    }catch{worker=undefined;}
  }
  queue();
  return {go,destroy(){
    disposed=true;
    view.destroy();worker?.terminate();
    motion.removeEventListener("change",motionChanged);
    for(const image of tiles.values())image.close?.();
    tiles.clear();paint=undefined;
  }};
}
