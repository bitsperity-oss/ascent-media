import { picture } from "../view/picture.js";
import { el,button } from "../stage/dom.js";
import { clamp } from "../core/numbers.js";
import "./pointer.css";

// A scale maps integers to exact model positions. Labels can carry fractions or units.
// The pointer and the keyboard use the same domain and validation path.
export function pointer({key="position",label,min=0,max,start=min,describe=String,paint,paper,alt,
  left=60,right=700,width=760,height=400,pick=true,vertical=false}){
  if(![min,start,max].every(Number.isSafeInteger)||start<min||start>max||min>=max||right<=left)
    throw new RangeError("Skala prüfen");
  return ({container,record,update})=>{
    const value=()=>record.values[key]??start;
    const canvas=el("canvas",{role:"img",class:pick?(vertical?"scale-height":"scale-art"):""});
    const lower=button("Einen Schritt zurück",()=>set(value()-1),"minus","round");
    const higher=button("Einen Schritt vor",()=>set(value()+1),"plus","round");
    const track=el("input",{type:"range","aria-label":label,min,max,step:1,value:value(),
      oninput:()=>set(Number(track.value))});
    const caption=el("output",{class:"readout"});
    container.append(canvas,el("div",{class:"pointer"},lower,track,higher),caption);
    const view=picture(canvas,()=>({paint,paper,width,height,
      model:{...record,pos:value(),at:n=>left+(right-left)*(n-min)/(max-min)}}));
    function reflect(){
      const n=value();
      const text=describe(n);
      canvas.setAttribute("aria-label",alt+" "+text);
      track.value=n;
      track.setAttribute("aria-valuetext",text);
      caption.textContent=text;
      lower.disabled=n===min;
      higher.disabled=n===max;
      view.request();
    }
    function set(n){
      const choice=clamp(Math.round(n),min,max);
      if(choice===record.values[key]) return;
      update(key,choice);
      reflect();
    }
    function move(e){
      const b=canvas.getBoundingClientRect();
      const scale=Math.min(b.width/width,b.height/height);
      const x=width/2+(e.clientX-b.left-b.width/2)/scale;
      const y=height/2+(e.clientY-b.top-b.height/2)/scale;
      const chosen=typeof pick==="function"?pick(x,y):min+(x-left)/(right-left)*(max-min);
      if(Number.isFinite(chosen)) set(chosen);
    }
    canvas.onpointerdown=e=>{
      if(!pick||!e.isPrimary||e.button!==0) return;
      canvas.setPointerCapture(e.pointerId);
      move(e);
    };
    canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))move(e);};
    reflect();
    return view;
  };
}
