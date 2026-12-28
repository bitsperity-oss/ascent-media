import {spotMap} from "./spot-map.js";
import {el} from "../stage/dom.js";

import "./pins.css";
// The most recent pair defines a line. Choosing another pin replaces the
// oldest one, so one can change either end with fingers or keyboard.
export function togglePin(list,id,limit){
  return list.includes(id)?list.filter(x=>x!==id):[...list,id].slice(-limit);
}

export function pins({spots,paint,alt,key="pins",limit=spots.length,width=760,height=400,describe}){
  if(!Number.isInteger(limit)||limit<1||limit>spots.length||
    new Set(spots.map(s=>s.id)).size!==spots.length)throw Error("Markierungen prüfen");
  return ({container,record,update,ui})=>{
    const selected=()=>record.values[key]??[];
    const status=el("output",{class:"pin-note","aria-live":"polite"});
    const view=spotMap(container,{
      width,height,label:alt,
      spots:spots.map(({id,point:[x,y],size=109,name})=>({
        x,y,w:size,h:size,name:id+" · "+name,pressed:()=>selected().includes(id)
      })),
      frame:()=>({paint,model:{...record,show:false}}),
      select(i){
        const {id,point}=spots[i];
        const stamp=selected().includes(id);
        ui.sound.tap(stamp?1.15:.94,0,point[0]/width-.5);
        update(key,togglePin(selected(),id,limit));
      }
    });
    function request(){
      const text=describe?.(selected())??(selected().length?"Markiert · "+selected().join(", "):"Noch kein Punkt markiert");
      if(status.textContent!==text)status.textContent=text;
      view.request();
    }
    container.append(status);
    request();
    return {request,destroy:view.destroy};
  };
}
