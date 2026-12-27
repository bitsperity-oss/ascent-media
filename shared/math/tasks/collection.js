import { spotMap } from "./spot-map.js";
import { el,button } from "../stage/dom.js";

// An unordered selection of illustrated objects. Model IDs remain
// stable even if the image has no meaningful text label.
export function collection({items,key="picked",label,paint,name,position,width=760,height=400,paper,summary}){
  if(new Set(items).size!==items.length)throw Error("Eindeutige Objekte verwenden");
  return ({container,record,update})=>{
    const read=()=>record.values[key]??[];
    const cells=items.map((item,i)=>({...position(item,i),name:()=>name(item,i),pressed:()=>read().includes(item)}));
    const message=el("output",{});
    const sync=()=>{message.textContent=summary?.(read())??"Markiert   "+read().length;};
    const clear=button("Auswahl leeren",()=>{update(key,[]);sync();view.request();},"reset");
    const panel=el("div",{},message,clear);
    panel.style.cssText="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:10px 12px;font-size:16px";
    const view=spotMap(container,{label,spots:cells,width,height,
      select:i=>{
        const item=items[i],list=read();
        update(key,list.includes(item)?list.filter(t=>t!==item):[...list,item]);
        sync();view.request();
      },
      frame:()=>({paper,paint,model:{...record,selected:read(),cells}})});
    container.append(panel);sync();
    return {request(){view.request();sync();},destroy:view.destroy};
  };
}
