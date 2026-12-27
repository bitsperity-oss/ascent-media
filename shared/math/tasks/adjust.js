import { picture } from "../view/picture.js";
import { el,button } from "../stage/dom.js";
import { decimal } from "../view/plot.js";
import "./adjust.css";

// Independent signed controls. Keep the integer slider position and its displayed
// unit separate so fractional steps are stable under key repeat.
export function adjust({controls,paint,paper,alt,describe,width,height}){
  return ({container,record,update})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt});
    container.append(canvas);
    const positions={};
    const view=picture(canvas,()=>({paint,paper,width,height,model:{...record,positions}}));
    const sync=()=>{
      if(describe)canvas.setAttribute("aria-label",alt+" "+describe(positions));
      view.request();
    };
    for(const {key,label,min,max,start=0,format=decimal} of controls){
      if(![min,max,start].every(Number.isSafeInteger)||start<min||start>max||min>=max)
        throw new Error("Ungültige Skalenwerte");
      positions[key]=record.values[key]??start;
      const readout=el("output",{});
      const down=button(label+" verringern",()=>set(positions[key]-1),"minus","round");
      const up=button(label+" erhöhen",()=>set(positions[key]+1),"plus","round");
      const input=el("input",{type:"range","aria-label":label,min,max,step:1,oninput:()=>set(Number(input.value))});
      function mark(){
        const v=positions[key];
        down.disabled=v===min;
        up.disabled=v===max;
        input.value=v;
        input.setAttribute("aria-valuetext",String(format(v)));
        readout.textContent=format(v);
      }
      function set(v){
        if(!Number.isSafeInteger(v)||v<min||v>max)return;
        positions[key]=v;
        mark();
        update(key,v);
        sync();
      }
      container.append(el("div",{class:"adjust-row"},
        el("div",{},el("span",{},label),readout),down,input,up));
      mark();
    }
    sync();
    return view;
  };
}
