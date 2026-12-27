import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import "./spot-map.css";

// Native buttons sit over scene coordinates. The artwork and target
// geometry are authored together. Pointer, touch and keyboard have the
// same effect and the same accessible name. No drag precision is needed.
export function spotMap(container,{width=760,height=400,frame,spots,label,select}){
  const area=el("div",{class:"spot-map",role:"group","aria-label":label});
  area.style.aspectRatio=String(width/height);
  const canvas=el("canvas",{"aria-hidden":"true"});
  area.append(canvas);
  const read=(f,i)=>typeof f==="function"?f(i):f;
  const targets=spots.map(({x,y,w=100,h=w},i)=>{
    if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)throw RangeError("Zielposition prüfen");
    const b=button("",()=>select(i));
    Object.assign(b.style,{left:(x/width)*100+"%",top:(y/height)*100+"%",width:(w/width)*100+"%",height:(h/height)*100+"%"});
    area.append(b);
    return b;
  });
  container.append(area);
  const view=picture(canvas,t=>({...frame(t),width,height}));
  function request(){
    for(const [i,b] of targets.entries()){
      const spot=spots[i];
      b.setAttribute("aria-label",read(spot.name,i));
      if(spot.pressed!==undefined)b.setAttribute("aria-pressed",String(read(spot.pressed,i)));
      if(spot.disabled!==undefined)b.disabled=read(spot.disabled,i);
    }
    view.request();
  }
  request();
  return {request,destroy:view.destroy};
}
